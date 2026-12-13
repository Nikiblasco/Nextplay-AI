import type { Point, ReplayClip, ReplayAnnotation, TrackedEntity } from '@/types/domain';

/** A waypoint in a hand-authored demo movement: time in seconds, position in metres. */
export type Waypoint = [t: number, x: number, y: number];

const ease = (t: number) => t * t * (3 - 2 * t);

/** Samples smooth paths from sparse waypoints. Used only to author DEMO replays. */
export function samplePath(waypoints: Waypoint[], durationSec: number, fps: number): Point[] {
  const frames = Math.round(durationSec * fps) + 1;
  const out: Point[] = [];
  for (let f = 0; f < frames; f++) {
    const t = f / fps;
    let i = 0;
    while (i < waypoints.length - 2 && t > waypoints[i + 1][0]) i++;
    const [t0, x0, y0] = waypoints[i];
    const [t1, x1, y1] = waypoints[Math.min(i + 1, waypoints.length - 1)];
    const span = t1 - t0 || 1;
    const k = ease(Math.min(1, Math.max(0, (t - t0) / span)));
    out.push({ x: x0 + (x1 - x0) * k, y: y0 + (y1 - y0) * k });
  }
  return out;
}

interface EntitySpec { id: string; team: TrackedEntity['team']; number: number; w: Waypoint[] }

export function buildClip(opts: {
  id: string;
  title: string;
  durationSec: number;
  entities: EntitySpec[];
  ball: Waypoint[];
  annotations: ReplayAnnotation[];
  fps?: number;
}): ReplayClip {
  const fps = opts.fps ?? 20;
  return {
    id: opts.id,
    title: opts.title,
    durationSec: opts.durationSec,
    fps,
    entities: opts.entities.map((e) => ({ id: e.id, team: e.team, number: e.number, path: samplePath(e.w, opts.durationSec, fps) })),
    ball: samplePath(opts.ball, opts.durationSec, fps),
    annotations: opts.annotations,
  };
}

/** Linear interpolation between sampled frames, so playback is smooth at any frame rate. */
export function pointAt(path: Point[], fps: number, t: number): Point {
  const f = Math.max(0, Math.min(path.length - 1, t * fps));
  const i = Math.floor(f);
  const j = Math.min(path.length - 1, i + 1);
  const k = f - i;
  return { x: path[i].x + (path[j].x - path[i].x) * k, y: path[i].y + (path[j].y - path[i].y) * k };
}
