import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import type { ReplayClip, TrackedEntity } from '@/types/domain';
import { pointAt } from '@/data/replayBuilder';
import { PitchSvg } from './Pitch';
import { Button } from '@/components/ui/Button';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import './pitch.css';

const TEAM_FILL: Record<TrackedEntity['team'], string> = { player: '#c8f53c', teammate: '#e9eef0', opponent: '#ff6a55' };
const TEAM_TEXT: Record<TrackedEntity['team'], string> = { player: '#0a0d05', teammate: '#0a0d05', opponent: '#1a0805' };
const TONE: Record<string, string> = { coral: 'var(--coral)', volt: 'var(--volt)', sky: 'var(--sky)', amber: 'var(--amber)' };

/** Playback clock shared by one or more pitches (so "You" and "Pro" stay in sync). */
export function useReplayClock(duration: number) {
  const reduced = useReducedMotion();
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [speed, setSpeed] = useState(1);
  const raf = useRef(0);
  const last = useRef<number | null>(null);

  const hold = useRef<number | null>(null);
  useEffect(() => {
    if (!playing) { last.current = null; return; }
    const tick = (now: number) => {
      if (hold.current != null) {
        if (now >= hold.current) { hold.current = null; setT(0); }
      } else if (last.current != null) {
        const dt = ((now - last.current) / 1000) * speed;
        setT((prev) => {
          const n = prev + dt;
          if (n >= duration) { hold.current = now + 900; return duration; }
          return n;
        });
      }
      last.current = now;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [playing, speed, duration]);

  return { t, setT, playing, setPlaying, speed, setSpeed, duration };
}

export type ReplayClock = ReturnType<typeof useReplayClock>;

export function ReplayPitch({ clip, t, showTrails = true, label, highlight = 'me', showAnnotations = true, ghost }: { clip: ReplayClip; t: number; showTrails?: boolean; label?: ReactNode; highlight?: string; showAnnotations?: boolean; ghost?: ReplayClip }) {
  const ball = pointAt(clip.ball, clip.fps, t);
  const ann = clip.annotations.filter((a) => t >= a.at && t < a.until).slice(-1)[0];
  const me = clip.entities.find((e) => e.id === highlight);
  const trailFrames = Math.floor(t * clip.fps);
  const trail = (path: { x: number; y: number }[]) => path.slice(Math.max(0, trailFrames - clip.fps * 3), trailFrames + 1).map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
  const pressing = ann?.target ? clip.entities.find((e) => e.id === ann.target) : undefined;

  return (
    <div className="pitch replay-stage">
      {label && <div className="replay-label">{label}</div>}
      <PitchSvg ariaLabel={`2D replay: ${clip.title}`}>
        {showTrails && me && <path d={trail(me.path)} fill="none" stroke="#c8f53c" strokeOpacity={0.55} strokeWidth={0.45} strokeLinecap="round" strokeDasharray="0.1 0.9" />}
        {showTrails && <path d={trail(clip.ball)} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={0.3} strokeLinecap="round" />}
        {me && (() => {
          const p = pointAt(me.path, clip.fps, t);
          return <circle cx={p.x} cy={p.y} r={4} fill="rgba(200,245,60,0.06)" stroke="rgba(200,245,60,0.3)" strokeWidth={0.15} strokeDasharray="0.6 0.6" />;
        })()}
        {clip.entities.map((e) => {
          const p = pointAt(e.path, clip.fps, t);
          const isMe = e.id === highlight;
          const r = isMe ? 1.55 : 1.2;
          return (
            <g key={e.id} className="np-ent" transform={`translate(${p.x.toFixed(3)} ${p.y.toFixed(3)})`}>
              {(isMe || pressing?.id === e.id) && <circle className="np-ent-ring" r={r + 1} stroke={isMe ? '#c8f53c' : '#ff6a55'} />}
              <circle r={r} fill={TEAM_FILL[e.team]} stroke="rgba(0,0,0,0.55)" strokeWidth={0.22} style={isMe ? { filter: 'drop-shadow(0 0 1.2px rgba(200,245,60,0.8))' } : undefined} />
              <text fill={TEAM_TEXT[e.team]} style={{ fontSize: isMe ? 1.6 : 1.3 }}>{e.number}</text>
            </g>
          );
        })}
        {ghost && (() => {
          const gm = ghost.entities.find((e) => e.id === highlight);
          if (!gm) return null;
          const gp = pointAt(gm.path, ghost.fps, t);
          const gb = pointAt(ghost.ball, ghost.fps, t);
          return (
            <g>
              {showTrails && <path d={trail(gm.path)} fill="none" stroke="#5ac8fa" strokeOpacity={0.7} strokeWidth={0.45} strokeLinecap="round" strokeDasharray="0.1 0.9" />}
              {showTrails && <path d={trail(ghost.ball)} fill="none" stroke="#5ac8fa" strokeOpacity={0.35} strokeWidth={0.3} />}
              <g transform={`translate(${gp.x.toFixed(3)} ${gp.y.toFixed(3)})`}><circle r={1.55} fill="rgba(90,200,250,0.25)" stroke="#5ac8fa" strokeWidth={0.3} strokeDasharray="0.5 0.35" /><text fill="#5ac8fa" style={{ fontSize: 1.3 }}>PRO</text></g>
              <circle cx={gb.x} cy={gb.y} r={0.65} fill="none" stroke="#5ac8fa" strokeWidth={0.25} />
            </g>
          );
        })()}
        <g transform={`translate(${ball.x.toFixed(3)} ${ball.y.toFixed(3)})`}>
          <circle r={0.75} fill="#fff" stroke="#000" strokeWidth={0.15} style={{ filter: 'drop-shadow(0 0 0.8px rgba(255,255,255,0.9))' }} />
        </g>
      </PitchSvg>
      <div className="pitch-vignette" />
      {showAnnotations && ann && (
        <div key={ann.label} className="replay-ann" role="status"><i style={{ background: TONE[ann.tone] }} />{ann.label}</div>
      )}
    </div>
  );
}

export function ReplayControls({ clock, marks = [] }: { clock: ReplayClock; marks?: { at: number; tone: string }[] }) {
  const { t, setT, playing, setPlaying, speed, setSpeed, duration } = clock;
  const bar = useRef<HTMLDivElement>(null);
  const seek = useCallback((clientX: number) => {
    const r = bar.current!.getBoundingClientRect();
    setT(Math.max(0, Math.min(duration, ((clientX - r.left) / r.width) * duration)));
  }, [duration, setT]);
  const k = t / duration;
  return (
    <div className="replay-controls">
      <Button variant="primary" iconOnly icon={playing ? 'pause' : 'play'} aria-label={playing ? 'Pause replay' : 'Play replay'} onClick={() => { if (t >= duration) setT(0); setPlaying(!playing); }} />
      <Button variant="ghost" iconOnly icon="replay" aria-label="Restart replay" onClick={() => { setT(0); setPlaying(true); }} />
      <div ref={bar} className="scrub" role="slider" tabIndex={0} aria-label="Replay position" aria-valuemin={0} aria-valuemax={duration} aria-valuenow={+t.toFixed(1)} aria-valuetext={`${t.toFixed(1)} of ${duration} seconds`}
        onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture(e.pointerId); setPlaying(false); seek(e.clientX); }}
        onPointerMove={(e) => { if (e.buttons) seek(e.clientX); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') setT(Math.min(duration, t + 0.25)); if (e.key === 'ArrowLeft') setT(Math.max(0, t - 0.25)); if (e.key === ' ') { e.preventDefault(); setPlaying(!playing); } }}>
        <div className="scrub-track">
          <div className="scrub-fill" style={{ transform: `scaleX(${k})` }} />
          {marks.map((m, i) => <span key={i} className="scrub-mark" style={{ left: `${(m.at / duration) * 100}%`, background: TONE[m.tone] ?? 'var(--text-3)' }} />)}
          <div className="scrub-thumb" style={{ left: `${k * 100}%` }} />
        </div>
      </div>
      <span className="mono subtle xs tabular" style={{ minWidth: 64, textAlign: 'right' }}>{t.toFixed(1)}s / {duration}s</span>
      <button type="button" className="chip speed" onClick={() => setSpeed(speed === 1 ? 0.5 : speed === 0.5 ? 0.25 : 1)} aria-label={`Playback speed ${speed}x, click to change`}>{speed}×</button>
    </div>
  );
}
