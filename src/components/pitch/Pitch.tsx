import type { ReactNode } from 'react';
import './pitch.css';

/** Pitch in metres (105 x 68). Children are drawn in pitch coordinates. */
export function PitchSvg({ children, pad = 3, half, className, ariaLabel = 'Football pitch' }: { children?: ReactNode; pad?: number; half?: 'left' | 'right'; className?: string; ariaLabel?: string }) {
  const vx = half === 'right' ? 52.5 - pad : -pad;
  const vw = half ? 52.5 + pad * 2 : 105 + pad * 2;
  return (
    <svg viewBox={`${vx} ${-pad} ${vw} ${68 + pad * 2}`} className={className} role="img" aria-label={ariaLabel} preserveAspectRatio="xMidYMid meet">
      <g className="pitch-stripes">
        {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-pad + (i * (105 + pad * 2)) / 14} y={-pad} width={(105 + pad * 2) / 14 + 0.05} height={68 + pad * 2} fill="var(--pitch-1)" />)}
      </g>
      <g className="pitch-lines">
        <rect x={0} y={0} width={105} height={68} />
        <line x1={52.5} y1={0} x2={52.5} y2={68} />
        <circle cx={52.5} cy={34} r={9.15} />
        <circle className="spot" cx={52.5} cy={34} r={0.4} />
        <rect x={0} y={13.85} width={16.5} height={40.3} />
        <rect x={88.5} y={13.85} width={16.5} height={40.3} />
        <rect x={0} y={24.85} width={5.5} height={18.3} />
        <rect x={99.5} y={24.85} width={5.5} height={18.3} />
        <circle className="spot" cx={11} cy={34} r={0.4} />
        <circle className="spot" cx={94} cy={34} r={0.4} />
        <path d="M16.5 26.7 A9.15 9.15 0 0 1 16.5 41.3" />
        <path d="M88.5 26.7 A9.15 9.15 0 0 0 88.5 41.3" />
        <rect x={-1.8} y={30.34} width={1.8} height={7.32} />
        <rect x={105} y={30.34} width={1.8} height={7.32} />
        <path d="M0 1 A1 1 0 0 0 1 0 M104 0 A1 1 0 0 0 105 1 M0 67 A1 1 0 0 1 1 68 M104 68 A1 1 0 0 1 105 67" />
      </g>
      {children}
    </svg>
  );
}

export function Pitch({ children, half, label, overlay, ariaLabel }: { children?: ReactNode; half?: 'left' | 'right'; label?: ReactNode; overlay?: ReactNode; ariaLabel?: string }) {
  return (
    <div className="pitch">
      {label && <div className="replay-label">{label}</div>}
      <PitchSvg half={half} ariaLabel={ariaLabel}>{children}</PitchSvg>
      <div className="pitch-vignette" />
      {overlay}
    </div>
  );
}

/** Soft heat map from points. Uses an SVG blur, no canvas or library. */
export function HeatLayer({ points, color = '#c8f53c', radius = 5, id = 'heat' }: { points: [number, number][]; color?: string; radius?: number; id?: string }) {
  return (
    <g>
      <defs>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2" /></filter>
        <radialGradient id={`${id}-g`}><stop offset="0" stopColor={color} stopOpacity="0.55" /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient>
      </defs>
      <g filter={`url(#${id})`} style={{ mixBlendMode: 'screen' }} className="fade-in">
        {points.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={radius} fill={`url(#${id}-g)`} />)}
      </g>
    </g>
  );
}

export function MarkerLayer({ points, color = 'var(--coral)', onSelect, selected }: { points: [number, number][]; color?: string; onSelect?: (i: number) => void; selected?: number }) {
  return (
    <g>
      {points.map(([x, y], i) => (
        <g key={i} style={{ cursor: onSelect ? 'pointer' : undefined, animation: `np-fade 400ms var(--ease-out) ${i * 50}ms both` }} onClick={() => onSelect?.(i)}>
          {selected === i && <circle cx={x} cy={y} r={2.6} fill="none" stroke={color} strokeWidth={0.3} className="np-ent-ring" />}
          <circle cx={x} cy={y} r={1.1} fill={color} stroke="rgba(0,0,0,0.5)" strokeWidth={0.25} />
          <path d={`M${x - 0.5} ${y - 0.5} L${x + 0.5} ${y + 0.5} M${x + 0.5} ${y - 0.5} L${x - 0.5} ${y + 0.5}`} stroke="#1a0805" strokeWidth={0.3} />
        </g>
      ))}
    </g>
  );
}
