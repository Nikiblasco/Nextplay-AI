/**
 * Domain types shared by the UI.
 * Phase 2: these become the contract with Supabase tables and the Python GPU worker output.
 * Keep field names stable so the demo data can be swapped for real data without UI changes.
 */

export type Position = 'GK' | 'CB' | 'FB' | 'CDM' | 'CM' | 'CAM' | 'W' | 'ST';
export type Foot = 'Left' | 'Right' | 'Both';

export interface PlayerProfile {
  id: string;
  name: string;
  initials: string;
  position: Position;
  positionLabel: string;
  shirtNumber: number;
  foot: Foot;
  age: number;
  team: string;
  level: string;
  focusSituation: SituationType;
  joinedAt: string;
}

export type SituationType = 'loss_under_pressure' | 'first_touch' | 'progressive_pass' | 'defensive_duel';

export interface SituationMeta {
  type: SituationType;
  label: string;
  short: string;
  /** Only one situation type is planned for the MVP. The rest are shown as "later". */
  availability: 'mvp' | 'later';
}

export type MatchStatus = 'analysed' | 'processing' | 'queued' | 'failed' | 'needs_tag';

export interface MatchSummary {
  id: string;
  opponent: string;
  competition: string;
  date: string; // ISO
  venue: 'Home' | 'Away';
  score: { for: number; against: number };
  minutesPlayed: number;
  status: MatchStatus;
  durationMin: number;
  footageQuality: 'good' | 'fair' | 'poor';
  thumbnailHue: number;
  keyMoments: number;
  lossesUnderPressure: number;
  rating?: number;
}

export interface MatchStats {
  touches: number;
  passes: number;
  passAccuracy: number; // 0..100
  progressivePasses: number;
  receptionsUnderPressure: number;
  lossesUnderPressure: number;
  retentionUnderPressure: number; // 0..100
  distanceKm: number;
  sprints: number;
  duelsWon: number;
  duels: number;
}

export interface TimelineEvent {
  id: string;
  minute: number;
  kind: 'loss' | 'pass' | 'shot' | 'recovery' | 'goal' | 'duel';
  label: string;
  flagged?: boolean;
}

/** Coordinates are in metres on a 105 x 68 pitch, origin top-left, attacking left to right. */
export interface Point { x: number; y: number }

export interface TrackedEntity {
  id: string;
  team: 'player' | 'teammate' | 'opponent';
  number: number;
  /** Keyframes, one per sampled timestamp. */
  path: Point[];
}

export interface ReplayClip {
  id: string;
  title: string;
  durationSec: number;
  fps: number; // keyframes per second
  entities: TrackedEntity[];
  ball: Point[];
  annotations: ReplayAnnotation[];
}

export interface ReplayAnnotation {
  at: number; // seconds
  until: number;
  label: string;
  tone: 'coral' | 'volt' | 'sky' | 'amber';
  target?: string; // entity id
}

/** Where the first touch took the ball, relative to the nearest presser. */
export interface FirstTouch {
  direction: 'towards' | 'away' | 'back';
  metres?: number; // distance gained away from the presser, when known
}

export interface KeyMoment {
  id: string;
  matchId: string;
  minute: number;
  situation: SituationType;
  title: string;
  description: string;
  pressureLevel: number; // 0..1
  pressers: number;
  timeOnBallSec: number;
  firstTouch: FirstTouch;
  zone: string; // pitch zone, e.g. "Central third"
  outcome: 'lost' | 'retained';
  confidence: number; // 0..1 detection confidence
  clip: ReplayClip;
  proComparison: ProComparison;
}

export interface ProComparison {
  id: string;
  /** Source of the reference. Real version: open event/tracking data, licence checked. */
  source: string;
  context: string;
  proRole: string;
  similarity: number; // 0..1
  clip: ReplayClip;
  timeOnBallSec: number;
  pressers: number;
  firstTouch: FirstTouch;
  outcome: string; // e.g. "Retained, line broken"
  takeaways: { title: string; detail: string }[];
}

export interface LossPhases {
  /** Losses under pressure per 15-minute window: 0', 15', 30', 45', 60', 75'. */
  bins: number[];
  highlight?: number;
  note: string;
}

export interface Drill {
  id: string;
  name: string;
  category: 'Scanning' | 'First touch' | 'Press resistance' | 'Passing' | 'Conditioning';
  durationMin: number;
  intensity: 1 | 2 | 3;
  equipment: string[];
  players: string;
  objective: string;
  steps: string[];
  coachingPoints: string[];
  author: string;
  targets: SituationType;
}

export interface TrainingDay {
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  date: string;
  type: 'session' | 'rest' | 'match';
  drills: string[]; // drill ids
  completed: string[];
}

export interface TrainingWeek {
  id: string;
  weekOf: string;
  focus: SituationType;
  headline: string;
  rationale: string;
  days: TrainingDay[];
}

export interface MetricPoint {
  label: string; // e.g. "vs Riverside"
  date: string;
  value: number;
  low: number; // confidence interval
  high: number;
}

export interface MetricSeries {
  id: string;
  name: string;
  unit: string;
  higherIsBetter: boolean;
  points: MetricPoint[];
}

export type PipelineStage = 'upload' | 'tag' | 'tracking' | 'events' | 'situations' | 'comparison' | 'plan';

export interface PipelineStep {
  stage: PipelineStage;
  label: string;
  detail: string;
  state: 'done' | 'active' | 'waiting';
  progress?: number;
}
