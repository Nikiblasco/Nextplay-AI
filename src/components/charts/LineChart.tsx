import { useId, useState } from 'react';
import type { MetricPoint } from '@/types/domain';
import { useInView } from '@/hooks/useInView';
import './charts.css';

interface Props {
  points: MetricPoint[];
  color?: string;
  height?: number;
  unit?: string;
  showBand?: boolean;
  decimals?: number;
  ariaLabel: string;
}

const W = 640;

/** Line chart with a confidence band. Shows honest uncertainty, as the brief requires for progress. */
export function LineChart({ points, color = 'var(--volt)', height = 220, unit = '', showBand = true, decimals = 0, ariaLabel }: Props) {
  const id = useId().replace(/:/g, '');
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  const [hover, setHover] = useState<number | null>(null);
  const pad = { l: 36, r: 16, t: 16, b: 28 };
  const H = height;
  const lo = Math.min(...points.map((p) => p.low));
  const hi = Math.max(...points.map((p) => p.high));
  const span = hi - lo || 1;
  const min = lo - span * 0.12, max = hi + span * 0.12;
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / Math.max(1, points.length - 1);
  const y = (v: number) => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b);

  // Catmull-Rom to Bezier for a smooth but faithful line
  const smooth = (pts: [number, number][]) => pts.reduce((d, p, i, a) => {
    if (i === 0) return `M${p[0]},${p[1]}`;
    const p0 = a[i - 2] ?? a[i - 1], p1 = a[i - 1], p2 = p, p3 = a[i + 1] ?? p;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    return `${d} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }, '');

  const line = smooth(points.map((p, i) => [x(i), y(p.value)]));
  const upper = smooth(points.map((p, i) => [x(i), y(p.high)]));
  const lower = smooth([...points].reverse().map((p, i) => [x(points.length - 1 - i), y(p.low)]));
  const band = `${upper} L${lower.slice(1)} Z`;
  const area = `${line} L${x(points.length - 1)},${H - pad.b} L${x(0)},${H - pad.b} Z`;
  const ticks = 4;
  const hp = hover != null ? points[hover] : null;

  return (
    <div ref={ref} className={`chart ${inView ? 'is-visible' : ''}`}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} onPointerLeave={() => setHover(null)}>
        <defs>
          <linearGradient id={`a${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.22" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="chart-grid">
          {Array.from({ length: ticks + 1 }).map((_, i) => { const yy = pad.t + (i * (H - pad.t - pad.b)) / ticks; return <line key={i} x1={pad.l} x2={W - pad.r} y1={yy} y2={yy} />; })}
        </g>
        <g className="chart-axis">
          {Array.from({ length: ticks + 1 }).map((_, i) => { const v = max - (i * (max - min)) / ticks; return <text key={i} x={pad.l - 8} y={pad.t + (i * (H - pad.t - pad.b)) / ticks + 3} textAnchor="end">{v.toFixed(decimals)}</text>; })}
          {points.map((p, i) => <text key={p.label} x={x(i)} y={H - 6} textAnchor="middle">{p.label.length > 9 ? p.label.slice(0, 8) + '…' : p.label}</text>)}
        </g>
        {showBand && <path className="chart-band" d={band} fill={color} fillOpacity="0.09" stroke={color} strokeOpacity="0.18" strokeDasharray="3 4" />}
        <path className="chart-band" d={area} fill={`url(#a${id})`} />
        <path className="chart-line" d={line} stroke={color} pathLength={1} style={{ filter: `drop-shadow(0 4px 12px ${color === 'var(--volt)' ? 'rgba(200,245,60,0.35)' : 'rgba(0,0,0,0.3)'})` }} />
        {hover != null && <line className="chart-cursor" x1={x(hover)} x2={x(hover)} y1={pad.t} y2={H - pad.b} />}
        {points.map((p, i) => (
          <circle key={p.label} className={`chart-dot ${hover === i ? 'is-hover' : ''}`} cx={x(i)} cy={y(p.value)} r={4.5} fill="var(--bg)" stroke={color} strokeWidth={2.25} style={{ animationDelay: `${600 + i * 90}ms` }} />
        ))}
        {points.map((p, i) => (
          <rect key={`h${p.label}`} className="chart-hit" x={x(i) - (W / points.length) / 2} y={0} width={W / points.length} height={H}
            onPointerEnter={() => setHover(i)} onPointerDown={() => setHover(i)} />
        ))}
      </svg>
      {hp && hover != null && (
        <div className="tip" style={{ left: `${(x(hover) / W) * 100}%`, top: `${(y(hp.value) / H) * 100}%` }}>
          <div className="subtle xs mono">{hp.label}</div>
          <div style={{ fontWeight: 620, fontSize: 14 }}>{hp.value.toFixed(decimals)}{unit}</div>
          {showBand && <div className="subtle xs">likely range {hp.low.toFixed(decimals)}–{hp.high.toFixed(decimals)}{unit}</div>}
        </div>
      )}
    </div>
  );
}
