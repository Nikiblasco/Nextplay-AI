import { useLayoutEffect, useRef, useState } from 'react';

interface Option<T extends string> { value: T; label: string }

/** Segmented control / tab list with a sliding indicator. Arrow keys move between options. */
export function Segmented<T extends string>({ options, value, onChange, label }: { options: Option<T>[]; value: T; onChange: (v: T) => void; label: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState({ x: 0, w: 0 });

  useLayoutEffect(() => {
    const measure = () => {
      const el = wrap.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
      if (el) setInd({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [value, options.length]);

  const onKey = (e: React.KeyboardEvent) => {
    const i = options.findIndex((o) => o.value === value);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const n = options[(i + (e.key === 'ArrowRight' ? 1 : options.length - 1)) % options.length];
      onChange(n.value);
      requestAnimationFrame(() => wrap.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus());
    }
  };

  return (
    <div ref={wrap} className="segmented" role="tablist" aria-label={label} onKeyDown={onKey}>
      <span className="segmented-indicator" style={{ width: ind.w, transform: `translateX(${ind.x - 4}px)`, left: 4 }} aria-hidden />
      {options.map((o) => (
        <button key={o.value} role="tab" type="button" aria-selected={o.value === value} tabIndex={o.value === value ? 0 : -1} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
