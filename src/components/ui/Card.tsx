import type { HTMLAttributes, PointerEvent, ReactNode } from 'react';

interface Props extends HTMLAttributes<HTMLDivElement> {
  tight?: boolean; flush?: boolean; interactive?: boolean; glow?: boolean; accent?: boolean; as?: 'div' | 'section' | 'article';
}

/** Card with optional pointer-tracking glow (sets --mx/--my, no re-render). */
export function Card({ tight, flush, interactive, glow = interactive, accent, className, as: Tag = 'div', onPointerMove, ...rest }: Props) {
  const c = ['card', tight && 'card-tight', flush && 'card-flush', interactive && 'card-interactive', glow && 'card-glow', accent && 'card-accent', className].filter(Boolean).join(' ');
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (glow) {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
    }
    onPointerMove?.(e);
  };
  return <Tag className={c} onPointerMove={move} {...rest} />;
}

export function CardHead({ title, sub, right, eyebrow }: { title: ReactNode; sub?: ReactNode; right?: ReactNode; eyebrow?: ReactNode }) {
  return (
    <div className="card-head">
      <div className="grow">
        {eyebrow && <div className="eyebrow" style={{ marginBottom: 6 }}>{eyebrow}</div>}
        <h3 className="card-title">{title}</h3>
        {sub && <p className="card-sub">{sub}</p>}
      </div>
      {right && <div className="row gap-2" style={{ flex: 'none' }}>{right}</div>}
    </div>
  );
}
