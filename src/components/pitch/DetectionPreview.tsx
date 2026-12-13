import { useEffect, useState } from 'react';
import { PitchSvg } from './Pitch';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import './pitch.css';

/**
 * Stylised "camera view" showing what tracking output will look like: boxes, IDs, ball.
 * DEMO VISUAL ONLY. It does not run detection. Phase 2: draw real worker output over the actual video.
 */
const BASE: [number, number, 'p' | 't' | 'o', number][] = [
  [50, 36, 'p', 8], [56, 31, 'o', 6], [56, 40, 'o', 10], [31, 46, 't', 5], [30, 22, 't', 4], [46, 24, 't', 6], [64, 14, 't', 7], [70, 54, 't', 11], [78, 26, 'o', 4], [78, 44, 'o', 5], [62, 50, 'o', 8], [42, 34, 'o', 9], [66, 38, 't', 10],
];
const COL = { p: '#c8f53c', t: '#e9eef0', o: '#ff6a55' };

export function DetectionPreview() {
  const reduced = useReducedMotion();
  const [k, setK] = useState(0);
  useEffect(() => {
    if (reduced) return;
    let raf = 0; const s = performance.now();
    const tick = (n: number) => { setK((n - s) / 1000); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);
  return (
    <div className="pitch" style={{ aspectRatio: '16 / 9', background: 'radial-gradient(ellipse at 50% 0%, #142a1c, #07110b 70%)' }}>
      <div className="persp" style={{ position: 'absolute', inset: '6% 2% -30% 2%' }}>
        <div className="persp-plane">
          <PitchSvg ariaLabel="Demo visual of player and ball tracking">
            {BASE.map(([x, y, team, n], i) => {
              const dx = Math.sin(k * 0.8 + i) * 1.4, dy = Math.cos(k * 0.6 + i * 2) * 1.0;
              const px = x + dx, py = y + dy;
              return (
                <g key={i}>
                  <rect className="det-box" x={px - 1.6} y={py - 3.6} width={3.2} height={4.4} rx={0.3} stroke={COL[team]} />
                  <rect x={px - 1.6} y={py - 5.3} width={team === 'p' ? 7.2 : 4.6} height={1.6} rx={0.3} fill={COL[team]} />
                  <text className="det-tag" x={px - 1.2} y={py - 4.15} fill="#0a0d05">{team === 'p' ? `YOU #${n}` : `#${n}`}</text>
                  <ellipse cx={px} cy={py + 0.7} rx={1.4} ry={0.5} fill={COL[team]} opacity={0.35} />
                </g>
              );
            })}
            <circle cx={51.4 + Math.sin(k * 0.8) * 1.4} cy={35.4} r={0.6} fill="#fff" />
            <circle cx={51.4 + Math.sin(k * 0.8) * 1.4} cy={35.4} r={1.4} fill="none" stroke="#fff" strokeWidth={0.15} strokeDasharray="0.4 0.4" />
          </PitchSvg>
        </div>
      </div>
      <div className="scanline" />
      <div className="pitch-vignette" />
    </div>
  );
}
