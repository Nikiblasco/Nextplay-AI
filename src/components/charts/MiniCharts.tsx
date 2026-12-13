import { useEffect, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import './charts.css';

export function Sparkline({ values, color = 'var(--volt)', width = 120, height = 36 }: { values: number[]; color?: string; width?: number; height?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const min = Math.min(...values), max = Math.max(...values);
  const pts = values.map((v, i) => [(i / (values.length - 1)) * width, height - 4 - ((v - min) / (max - min || 1)) * (height - 8)]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  return (
    <div ref={ref} className={`chart ${inView ? 'is-visible' : ''}`} style={{ width }}>
      <svg viewBox={`0 0 ${width} ${height}`} aria-hidden>
        <path className="chart-line" d={d} stroke={color} pathLength={1} strokeWidth={2} />
        <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={3} fill={color} className="chart-dot" style={{ animationDelay: '1100ms' }} />
      </svg>
    </div>
  );
}

export function Ring({ value, size = 120, stroke = 10, color = 'var(--volt)', children, label }: { value: number; size?: number; stroke?: number; color?: string; children?: React.ReactNode; label: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [v, setV] = useState(0);
  useEffect(() => { if (inView) { const t = setTimeout(() => setV(value), 80); return () => clearTimeout(t); } }, [inView, value]);
  const r = (size - stroke) / 2;
  return (
    <div ref={ref} style={{ position: 'relative', width: size, height: size, flex: 'none' }} role="img" aria-label={label}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
        <circle className="ring-track" cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} />
        <circle className="ring-value" cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" pathLength={1} style={{ strokeDashoffset: 1 - v, filter: 'drop-shadow(0 0 8px rgba(200,245,60,0.35))' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center' }}>{children}</div>
    </div>
  );
}

export function BarChart({ data, color = 'var(--volt)', height = 160, highlight, ariaLabel }: { data: { label: string; value: number }[]; color?: string; height?: number; highlight?: number; ariaLabel: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const W = 560, H = height, pb = 24;
  const max = Math.max(...data.map((d) => d.value)) * 1.15 || 1;
  const bw = W / data.length;
  return (
    <div ref={ref} className={`chart ${inView ? 'is-visible' : ''}`}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel}>
        <g className="chart-grid">{[0.25, 0.5, 0.75].map((k) => <line key={k} x1={0} x2={W} y1={(H - pb) * k} y2={(H - pb) * k} />)}</g>
        {data.map((d, i) => {
          const h = ((H - pb) * d.value) / max;
          const hl = highlight === i;
          return (
            <g key={d.label}>
              <rect className="chart-bar" x={i * bw + bw * 0.22} y={H - pb - h} width={bw * 0.56} height={h} rx={6} fill={hl ? color : 'var(--surface-3)'} style={{ animationDelay: `${i * 60}ms` }}>
                <title>{`${d.label}: ${d.value}`}</title>
              </rect>
              <text x={i * bw + bw / 2} y={H - pb - h - 6} textAnchor="middle" fill={hl ? 'var(--text)' : 'var(--text-3)'} fontSize="11" fontFamily="var(--font-mono)">{d.value}</text>
              <text x={i * bw + bw / 2} y={H - 6} textAnchor="middle" fill="var(--text-3)" fontSize="10" fontFamily="var(--font-mono)">{d.label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function Radar({ data, compare, size = 300, ariaLabel }: { data: { axis: string; value: number }[]; compare?: { axis: string; value: number }[]; size?: number; ariaLabel: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const c = size / 2, R = size / 2 - 46;
  const ang = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / data.length;
  const pt = (i: number, v: number) => [c + Math.cos(ang(i)) * R * (v / 100), c + Math.sin(ang(i)) * R * (v / 100)];
  const poly = (d: { value: number }[]) => d.map((p, i) => pt(i, p.value).join(',')).join(' ');
  return (
    <div ref={ref} className={`chart ${inView ? 'is-visible' : ''}`} style={{ maxWidth: size, margin: '0 auto' }}>
      <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={ariaLabel}>
        {[25, 50, 75, 100].map((k) => <polygon key={k} points={poly(data.map(() => ({ value: k })))} fill="none" stroke="var(--line)" />)}
        {data.map((_, i) => { const [x, y] = pt(i, 100); return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="var(--line)" />; })}
        {compare && <polygon className="chart-radar-shape" points={poly(compare)} fill="rgba(90,200,250,0.1)" stroke="var(--sky)" strokeWidth={1.5} strokeDasharray="4 4" />}
        <polygon className="chart-radar-shape" points={poly(data)} fill="rgba(200,245,60,0.16)" stroke="var(--volt)" strokeWidth={2} strokeLinejoin="round" />
        {data.map((d, i) => { const [x, y] = pt(i, 118); return <text key={d.axis} x={x} y={y + 4} textAnchor="middle" fill="var(--text-2)" fontSize="11.5" fontWeight={520}>{d.axis}</text>; })}
      </svg>
    </div>
  );
}
