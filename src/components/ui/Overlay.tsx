import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Button } from './Button';

/** Shared open/close lifecycle so modals and drawers can animate out before unmounting. */
function useClosing(open: boolean, ms = 260) {
  const [mounted, setMounted] = useState(open);
  const [closing, setClosing] = useState(false);
  useEffect(() => {
    if (open) { setMounted(true); setClosing(false); return; }
    if (!mounted) return;
    setClosing(true);
    const t = window.setTimeout(() => { setMounted(false); setClosing(false); }, ms);
    return () => window.clearTimeout(t);
  }, [open, mounted, ms]);
  return { mounted, closing };
}

function useDialogBehaviour(open: boolean, onClose: () => void) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const body = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => panel.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = body; prev?.focus?.(); };
  }, [open, onClose]);
  return panel;
}

interface Props { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; eyebrow?: ReactNode }

export function Modal({ open, onClose, title, children, footer, eyebrow }: Props) {
  const { mounted, closing } = useClosing(open, 220);
  const panel = useDialogBehaviour(open, onClose);
  if (!mounted) return null;
  return createPortal(
    <>
      <div className={`overlay ${closing ? 'is-closing' : ''}`} onClick={onClose} />
      <div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className={`modal ${closing ? 'is-closing' : ''}`}>
        <div className="row between" style={{ alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
          <div>
            {eyebrow && <div style={{ marginBottom: 10 }}>{eyebrow}</div>}
            <h2 className="h3">{title}</h2>
          </div>
          <Button variant="ghost" size="sm" iconOnly icon="x" aria-label="Close" onClick={onClose} />
        </div>
        {children}
        {footer && <div className="row gap-2 wrap" style={{ justifyContent: 'flex-end', marginTop: 28 }}>{footer}</div>}
      </div>
    </>,
    document.body,
  );
}

export function Drawer({ open, onClose, title, children, footer, eyebrow }: Props) {
  const { mounted, closing } = useClosing(open, 300);
  const panel = useDialogBehaviour(open, onClose);
  if (!mounted) return null;
  return createPortal(
    <>
      <div className={`overlay ${closing ? 'is-closing' : ''}`} onClick={onClose} />
      <aside ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className={`drawer ${closing ? 'is-closing' : ''}`}>
        <div className="row between" style={{ alignItems: 'flex-start', gap: 16, marginBottom: 24 }}>
          <div className="grow">
            {eyebrow && <div style={{ marginBottom: 10 }}>{eyebrow}</div>}
            <h2 className="h2">{title}</h2>
          </div>
          <Button variant="ghost" size="sm" iconOnly icon="x" aria-label="Close" onClick={onClose} />
        </div>
        {children}
        {footer && <div className="row gap-2" style={{ marginTop: 32 }}>{footer}</div>}
      </aside>
    </>,
    document.body,
  );
}
