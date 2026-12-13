import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

interface Toast { id: number; title: string; body?: string; icon?: IconName; tone?: 'volt' | 'amber' | 'sky' }
const Ctx = createContext<(t: Omit<Toast, 'id'>) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);
  const push = useCallback((t: Omit<Toast, 'id'>) => {
    const id = Date.now() + Math.random();
    setItems((s) => [...s.slice(-2), { ...t, id }]);
    window.setTimeout(() => setItems((s) => s.filter((x) => x.id !== id)), 4200);
  }, []);
  return (
    <Ctx.Provider value={push}>
      {children}
      <div className="toast-stack" role="status" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className="toast">
            <span style={{ color: `var(--${t.tone ?? 'volt'})`, marginTop: 1 }}><Icon name={t.icon ?? 'check'} size={18} /></span>
            <div className="grow">
              <div style={{ fontWeight: 600 }}>{t.title}</div>
              {t.body && <div className="muted" style={{ marginTop: 2 }}>{t.body}</div>}
            </div>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export const useToast = () => useContext(Ctx);
