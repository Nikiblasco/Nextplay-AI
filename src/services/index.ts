/**
 * Data access layer. The UI only talks to these functions, never to demo data directly.
 *
 * PHASE 2 INTEGRATION POINTS
 * - matches / stats / moments  -> Supabase tables (populated by the Python GPU worker)
 * - footage upload             -> Cloudflare R2 (signed upload URL issued by a Supabase Edge Function)
 * - pipeline status            -> Supabase realtime channel on the processing job row
 * - training plan              -> Supabase table, generated server-side from the coach drill library
 * - progress metrics           -> Supabase view aggregating per-match metrics
 * - auth                       -> Supabase Auth
 *
 * Today every function returns DEMO data. Nothing is sent anywhere.
 */
import {
  DEMO_DRILLS, DEMO_LOSS_LOCATIONS, DEMO_LOSS_PHASES, DEMO_MATCHES, DEMO_METRICS, DEMO_MOMENTS, DEMO_PIPELINE,
  DEMO_PLAYER, DEMO_PROFILE_RADAR, DEMO_STATS, DEMO_TIMELINES, DEMO_TOUCH_HEAT, DEMO_WEEK,
} from '@/data/demo';
import type { MatchStats } from '@/types/domain';

/** True while the UI runs on demonstration data. Drives the "Demo data" labels everywhere. */
export const IS_DEMO = true;

/** Short artificial delay so loading skeletons can be reviewed. Remove in Phase 2. */
const DEMO_LATENCY_MS = 420;
const demo = <T,>(value: T): Promise<T> => new Promise((r) => setTimeout(() => r(structuredClone(value)), DEMO_LATENCY_MS));

const fallbackStats = (id: string): MatchStats => DEMO_STATS[id] ?? DEMO_STATS['m-0821'];

export const api = {
  // PHASE 2: supabase.auth.getUser() + select from players
  getPlayer: () => demo(DEMO_PLAYER),
  // PHASE 2: select * from matches where player_id = auth.uid() order by date desc
  listMatches: () => demo(DEMO_MATCHES),
  getMatch: (id: string) => demo(DEMO_MATCHES.find((m) => m.id === id) ?? null),
  getMatchStats: (id: string) => demo(fallbackStats(id)),
  getTimeline: (matchId: string) => demo(DEMO_TIMELINES[matchId] ?? []),
  getLossPhases: (matchId: string) => demo(DEMO_LOSS_PHASES[matchId] ?? null),
  getMoments: (matchId: string) => demo(DEMO_MOMENTS.filter((m) => m.matchId === matchId)),
  // Moment ids are scoped to their match (e.g. km-34 exists in two matches).
  getMoment: (matchId: string, momentId: string) => demo(DEMO_MOMENTS.find((m) => m.matchId === matchId && m.id === momentId) ?? null),
  getLossLocations: (_matchId: string) => demo(DEMO_LOSS_LOCATIONS),
  getTouchHeat: (_matchId: string) => demo(DEMO_TOUCH_HEAT),
  // PHASE 2: subscribe to processing_jobs row via Supabase realtime
  getPipeline: (_matchId: string) => demo(DEMO_PIPELINE),
  getTrainingWeek: () => demo(DEMO_WEEK),
  listDrills: () => demo(DEMO_DRILLS),
  getMetrics: () => demo(DEMO_METRICS),
  getProfileRadar: () => demo(DEMO_PROFILE_RADAR),
};

/**
 * PHASE 2: request a signed R2 upload URL, upload with progress, then insert a processing job.
 * Not implemented on purpose. The upload screen shows a placeholder instead of pretending.
 */
export const uploadFootage: null | ((file: File, onProgress: (p: number) => void) => Promise<string>) = null;
