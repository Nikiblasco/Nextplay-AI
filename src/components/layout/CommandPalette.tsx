import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { ALL_DESTINATIONS } from './nav';

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('');
  const [i, setI] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const nav = useNavigate();
  const items = useMemo(() => ALL_DESTINATIONS.filter((d) => d.label.toLowerCase().includes(q.toLowerCase())), [q]);

  useEffect(() => { if (open) { setQ(''); setI(0); requestAnimationFrame(() => input.current?.focus()); } }, [open]);
  useEffect(() => { setI(0); }, [q]);
  if (!open) return null;

  const go = (to: string) => { nav(to); onClose(); };
  return createPortal(
    <>
      <div className="overlay" onClick={onClose} />
      <div className="palette" role="dialog" aria-modal="true" aria-label="Jump to"
        onKeyDown={(e) => {
          if (e.key === 'Escape') onClose();
          if (e.key === 'ArrowDown') { e.preventDefault(); setI((v) => Math.min(items.length - 1, v + 1)); }
          if (e.key === 'ArrowUp') { e.preventDefault(); setI((v) => Math.max(0, v - 1)); }
          if (e.key === 'Enter' && items[i]) go(items[i].to);
        }}>
        <div style={{ position: 'relative' }}>
          <Icon name="search" size={18} style={{ position: 'absolute', left: 20, top: 19, color: 'var(--text-3)' }} />
          <input ref={input} autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Jump to a screen…" aria-label="Search screens" role="combobox" aria-expanded="true" aria-controls="palette-list" />
        </div>
        <div className="palette-list" id="palette-list" role="listbox">
          {items.length === 0 && <div className="subtle small" style={{ padding: 16 }}>No screens match “{q}”.</div>}
          {items.map((d, k) => (
            <button key={d.to + d.label} type="button" role="option" aria-selected={k === i} className="palette-item" onMouseEnter={() => setI(k)} onClick={() => go(d.to)}>
              <Icon name={d.icon} size={18} /><span className="grow">{d.label}</span>{k === i && <Icon name="arrowRight" size={16} />}
            </button>
          ))}
        </div>
      </div>
    </>,
    document.body,
  );
}
