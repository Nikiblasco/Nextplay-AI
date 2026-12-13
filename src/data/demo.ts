/**
 * ==========================================================================
 *  DEMONSTRATION DATA. Not real players, matches or AI output.
 *  Everything here is hand-written so the UI can be designed and reviewed.
 *  Phase 2: replaced by data from Supabase and the Python GPU worker.
 *  Nothing in this file is produced by a model.
 * ==========================================================================
 */
import type {
  Drill, KeyMoment, MatchStats, MatchSummary, MetricSeries, PipelineStep, PlayerProfile,
  SituationMeta, TimelineEvent, TrainingWeek,
} from '@/types/domain';
import { buildClip, type Waypoint } from './replayBuilder';

/** The demo week is fixed, so the UI treats this date as "today". Phase 2: use the real date. */
export const DEMO_TODAY = '2026-11-26';

export const DEMO_PLAYER: PlayerProfile = {
  id: 'demo-player',
  name: 'Jordan Okafor',
  initials: 'JO',
  position: 'CM',
  positionLabel: 'Central midfielder',
  shirtNumber: 8,
  foot: 'Right',
  age: 17,
  team: 'Northside Academy U18',
  level: 'Academy',
  focusSituation: 'loss_under_pressure',
  joinedAt: '2026-09-02',
};

export const SITUATIONS: SituationMeta[] = [
  { type: 'loss_under_pressure', label: 'Losing the ball under pressure', short: 'Loss under pressure', availability: 'mvp' },
  { type: 'first_touch', label: 'First touch quality', short: 'First touch', availability: 'later' },
  { type: 'progressive_pass', label: 'Progressive passing', short: 'Progression', availability: 'later' },
  { type: 'defensive_duel', label: 'Defensive duels', short: 'Duels', availability: 'later' },
];

export const DEMO_MATCHES: MatchSummary[] = [
  { id: 'm-0821', opponent: 'Riverside FC U18', competition: 'Academy League', date: '2026-11-22', venue: 'Home', score: { for: 2, against: 1 }, minutesPlayed: 78, status: 'analysed', durationMin: 90, footageQuality: 'good', thumbnailHue: 140, keyMoments: 3, lossesUnderPressure: 4, rating: 7.2 },
  { id: 'm-0820', opponent: 'Westgate Rovers', competition: 'Academy League', date: '2026-11-15', venue: 'Away', score: { for: 1, against: 1 }, minutesPlayed: 90, status: 'analysed', durationMin: 90, footageQuality: 'good', thumbnailHue: 200, keyMoments: 4, lossesUnderPressure: 5, rating: 6.8 },
  { id: 'm-0819', opponent: 'Harbour City Youth', competition: 'County Cup', date: '2026-11-08', venue: 'Home', score: { for: 3, against: 0 }, minutesPlayed: 64, status: 'analysed', durationMin: 90, footageQuality: 'fair', thumbnailHue: 95, keyMoments: 2, lossesUnderPressure: 3, rating: 7.5 },
  { id: 'm-0818', opponent: 'Eastfield Athletic', competition: 'Academy League', date: '2026-11-01', venue: 'Away', score: { for: 0, against: 2 }, minutesPlayed: 90, status: 'analysed', durationMin: 90, footageQuality: 'good', thumbnailHue: 20, keyMoments: 5, lossesUnderPressure: 7, rating: 6.1 },
  { id: 'm-0817', opponent: 'Kingsmead United', competition: 'Friendly', date: '2026-10-25', venue: 'Home', score: { for: 2, against: 2 }, minutesPlayed: 45, status: 'analysed', durationMin: 80, footageQuality: 'poor', thumbnailHue: 260, keyMoments: 2, lossesUnderPressure: 4, rating: 6.4 },
  { id: 'm-0816', opponent: 'Brookvale FC', competition: 'Academy League', date: '2026-10-18', venue: 'Away', score: { for: 1, against: 0 }, minutesPlayed: 90, status: 'analysed', durationMin: 90, footageQuality: 'good', thumbnailHue: 170, keyMoments: 4, lossesUnderPressure: 6, rating: 6.9 },
  { id: 'm-0822', opponent: 'Southbank Youth', competition: 'Academy League', date: '2026-11-27', venue: 'Away', score: { for: 1, against: 0 }, minutesPlayed: 90, status: 'processing', durationMin: 90, footageQuality: 'good', thumbnailHue: 45, keyMoments: 0, lossesUnderPressure: 0 },
  { id: 'm-0823', opponent: 'Training: small-sided', competition: 'Training', date: '2026-11-26', venue: 'Home', score: { for: 0, against: 0 }, minutesPlayed: 40, status: 'needs_tag', durationMin: 40, footageQuality: 'fair', thumbnailHue: 300, keyMoments: 0, lossesUnderPressure: 0 },
];

export const DEMO_STATS: Record<string, MatchStats> = {
  'm-0821': { touches: 62, passes: 41, passAccuracy: 85, progressivePasses: 7, receptionsUnderPressure: 14, lossesUnderPressure: 4, retentionUnderPressure: 71, distanceKm: 9.1, sprints: 14, duelsWon: 6, duels: 10 },
  'm-0820': { touches: 70, passes: 48, passAccuracy: 81, progressivePasses: 6, receptionsUnderPressure: 16, lossesUnderPressure: 5, retentionUnderPressure: 69, distanceKm: 10.2, sprints: 17, duelsWon: 5, duels: 11 },
};

export const DEMO_TIMELINE: TimelineEvent[] = [
  { id: 't1', minute: 4, kind: 'pass', label: 'Progressive pass into right channel' },
  { id: 't2', minute: 12, kind: 'loss', label: 'Lost under pressure, central third', flagged: true },
  { id: 't3', minute: 19, kind: 'recovery', label: 'Ball recovery after counter-press' },
  { id: 't4', minute: 27, kind: 'goal', label: 'Team goal (assist: secondary)' },
  { id: 't5', minute: 34, kind: 'loss', label: 'Lost under pressure, own half', flagged: true },
  { id: 't6', minute: 41, kind: 'duel', label: 'Aerial duel won' },
  { id: 't7', minute: 52, kind: 'shot', label: 'Shot from edge of box, blocked' },
  { id: 't8', minute: 58, kind: 'pass', label: 'Switch of play to left wing' },
  { id: 't9', minute: 63, kind: 'loss', label: 'Lost under pressure, central third', flagged: true },
  { id: 't10', minute: 71, kind: 'goal', label: 'Team goal' },
  { id: 't11', minute: 76, kind: 'loss', label: 'Heavy touch, ball out of play' },
];

/* ---------- Demo replays (hand-authored positions, metres on a 105 x 68 pitch) ---------- */

const supportCast = (seed: number): { id: string; team: 'teammate' | 'opponent'; number: number; w: Waypoint[] }[] => {
  const tm: [number, number, number][] = [[1, 6, 34], [4, 30, 22], [5, 31, 46], [2, 38, 8], [3, 40, 60], [6, 46, 30], [7, 66, 12], [11, 70, 56], [9, 80, 36], [10, 64, 38]];
  const op: [number, number, number][] = [[1, 99, 34], [4, 78, 26], [5, 78, 44], [3, 72, 10], [2, 72, 58], [8, 62, 50], [7, 52, 14], [11, 50, 60], [9, 42, 34]];
  const drift = (x: number, y: number, dx: number, dy: number): Waypoint[] => [[0, x, y], [3, x + dx, y + dy], [6, x + dx * 1.6, y + dy * 0.6]];
  return [
    ...tm.map(([n, x, y], i) => ({ id: `t${n}`, team: 'teammate' as const, number: n, w: drift(x, y, ((i * 7 + seed) % 5) - 1.5, ((i * 3 + seed) % 5) - 2) })),
    ...op.map(([n, x, y], i) => ({ id: `o${n}`, team: 'opponent' as const, number: n, w: drift(x, y, -(((i * 5 + seed) % 4) + 0.5), ((i * 11 + seed) % 5) - 2) })),
  ];
};

const userClip = buildClip({
  id: 'clip-user-12',
  title: "12' Lost under pressure (demo reconstruction)",
  durationSec: 6,
  entities: [
    { id: 'me', team: 'player', number: 8, w: [[0, 50, 36], [1.4, 52, 35], [2.4, 51, 33.5], [3.2, 50.5, 32.5], [4.4, 49, 31], [6, 47, 32]] },
    { id: 'p6', team: 'opponent', number: 6, w: [[0, 61, 29], [1.4, 56, 31], [2.6, 52.5, 32.5], [3.2, 51, 32], [4.5, 47, 30], [6, 40, 30]] },
    { id: 'p10', team: 'opponent', number: 10, w: [[0, 59, 43], [1.4, 56, 39], [2.6, 53, 35.5], [3.4, 52, 34], [6, 49, 36]] },
    ...supportCast(1),
  ],
  ball: [[0, 31, 46], [1.4, 51.6, 35.2], [2.4, 51.2, 33.8], [3.2, 51, 32.4], [4.5, 46.5, 30.2], [6, 39.5, 30.4]],
  annotations: [
    { at: 0.2, until: 1.4, label: 'Pass from #5 into central third', tone: 'sky' },
    { at: 1.4, until: 2.6, label: '2 opponents within 4 m on reception', tone: 'coral', target: 'me' },
    { at: 2.4, until: 3.3, label: 'Touch goes towards the nearest presser', tone: 'amber', target: 'me' },
    { at: 3.2, until: 6, label: 'Possession lost, opponent counter', tone: 'coral', target: 'p6' },
  ],
});

const proClip = buildClip({
  id: 'clip-pro-ref',
  title: 'Reference: central midfielder under a 2-player press (2D)',
  durationSec: 6,
  entities: [
    { id: 'me', team: 'player', number: 8, w: [[0, 50, 36], [1.4, 52, 35.5], [2.2, 54.5, 38.5], [3.2, 56, 40], [6, 60, 41]] },
    { id: 'p6', team: 'opponent', number: 6, w: [[0, 61, 29], [1.4, 56, 31], [2.6, 54, 34], [3.4, 55, 37], [6, 58, 39]] },
    { id: 'p10', team: 'opponent', number: 10, w: [[0, 59, 43], [1.4, 56, 40], [2.4, 54, 37], [3.4, 55.5, 39], [6, 58, 42]] },
    ...supportCast(3),
  ],
  ball: [[0, 31, 46], [1.4, 51.6, 35.6], [2.2, 55.2, 38.9], [2.8, 55.8, 39.6], [4.2, 70.5, 54.5], [6, 74, 55]],
  annotations: [
    { at: 0.2, until: 1.4, label: 'Same pass, same press shape', tone: 'sky' },
    { at: 1.4, until: 2.4, label: 'First touch away from the nearest presser', tone: 'volt', target: 'me' },
    { at: 2.4, until: 3.0, label: 'Released in 1.1 s', tone: 'volt', target: 'me' },
    { at: 2.8, until: 6, label: 'Line-breaking pass to the free wide player', tone: 'volt' },
  ],
});

export const DEMO_MOMENTS: KeyMoment[] = [
  {
    id: 'km-12', matchId: 'm-0821', minute: 12, situation: 'loss_under_pressure',
    title: 'Lost the ball receiving between two pressers',
    description: 'Received a pass from the left centre-back with two opponents closing from the front. The first touch went towards the nearest presser and possession was lost within 2 seconds.',
    pressureLevel: 0.82, pressers: 2, timeOnBallSec: 1.8, outcome: 'lost', confidence: 0.78,
    clip: userClip,
    proComparison: {
      id: 'pc-1', source: 'Open event & tracking data (licence check pending)', context: 'Top-flight match, central midfielder receiving from a centre-back under a 2-player press',
      proRole: 'Central midfielder', similarity: 0.86, clip: proClip,
      takeaways: [
        { title: 'Touch away from pressure', detail: 'The first touch moved the ball about 3.5 m away from the nearest presser, into open space on the right.' },
        { title: 'Release faster', detail: 'The ball was released 1.1 s after receiving. In your moment it was 1.8 s and the press arrived first.' },
        { title: 'Use the free player', detail: 'The wide player was unmarked. A forward pass broke the press and the team kept possession.' },
      ],
    },
  },
  {
    id: 'km-34', matchId: 'm-0821', minute: 34, situation: 'loss_under_pressure',
    title: 'Turned back into the press in your own half',
    description: 'Received facing your own goal near the halfway line. Tried to turn on the inside where the presser was already arriving.',
    pressureLevel: 0.7, pressers: 1, timeOnBallSec: 2.3, outcome: 'lost', confidence: 0.71,
    clip: userClip, proComparison: { id: 'pc-2', source: 'Open event & tracking data (licence check pending)', context: 'Receiving facing own goal, single presser from behind', proRole: 'Central midfielder', similarity: 0.79, clip: proClip, takeaways: [{ title: 'Bounce it back', detail: 'Set the ball back to the centre-back with one touch, then move to receive again.' }] },
  },
  {
    id: 'km-63', matchId: 'm-0821', minute: 63, situation: 'loss_under_pressure',
    title: 'Retained the ball after a tight reception',
    description: 'Similar pressure to minute 12, but the touch went away from the presser and the next pass found the right winger.',
    pressureLevel: 0.76, pressers: 2, timeOnBallSec: 1.2, outcome: 'retained', confidence: 0.74,
    clip: proClip, proComparison: { id: 'pc-3', source: 'Open event & tracking data (licence check pending)', context: 'Central midfielder under 2-player press', proRole: 'Central midfielder', similarity: 0.88, clip: proClip, takeaways: [{ title: 'This is the pattern', detail: 'You did what the reference did. Keep repeating it.' }] },
  },
];

export const DEMO_DRILLS: Drill[] = [
  { id: 'd1', name: 'Rondo 4v2 with pressure trigger', category: 'Press resistance', durationMin: 15, intensity: 3, equipment: ['8 cones', '2 bibs colours', '3 balls'], players: '6 players', objective: 'Keep the ball under a 2-player press by moving it before the pressers arrive.', steps: ['Mark a 12 x 12 m square.', '4 players outside, 2 defenders inside.', 'Two-touch maximum. A defender winning the ball swaps with the player who lost it.', 'Every 60 s the coach adds a third presser for 10 s.'], coachingPoints: ['Open the body before the ball arrives.', 'First touch away from the closest defender.', 'Count "one-two" and release.'], author: 'Coach library (demo)', targets: 'loss_under_pressure' },
  { id: 'd2', name: 'Directional first touch gates', category: 'First touch', durationMin: 12, intensity: 2, equipment: ['6 cones', '1 rebound wall or partner'], players: '1 to 2 players', objective: 'Practise taking the first touch through a gate away from an imaginary presser.', steps: ['Set two cone gates either side of you, 3 m away.', 'Partner calls "left" or "right" as the pass is played.', 'Take the first touch through the called gate and play back.'], coachingPoints: ['Decide before the ball arrives.', 'Use the inside and outside of both feet.'], author: 'Coach library (demo)', targets: 'loss_under_pressure' },
  { id: 'd3', name: 'Check-shoulder receiving', category: 'Scanning', durationMin: 10, intensity: 1, equipment: ['4 coloured cones', '1 partner'], players: '2 players', objective: 'Build the habit of looking over the shoulder before receiving.', steps: ['Partner holds up a coloured cone behind you.', 'Call the colour before you receive the pass.', 'Play to the gate of that colour.'], coachingPoints: ['Look twice before the pass is played.', 'Keep the head up on the first touch.'], author: 'Coach library (demo)', targets: 'loss_under_pressure' },
  { id: 'd4', name: '3v1 escape the press', category: 'Press resistance', durationMin: 18, intensity: 3, equipment: ['Cones', 'Bibs', 'Mini goals'], players: '4 players', objective: 'Receive from a centre-back under pressure and play forward into a mini goal.', steps: ['Centre-back plays into the midfielder.', 'Defender starts 5 m away and presses on the pass.', 'Score by passing into either wide mini goal.'], coachingPoints: ['Half-turn on receiving.', 'If you cannot turn, bounce it back.'], author: 'Coach library (demo)', targets: 'loss_under_pressure' },
  { id: 'd5', name: 'One-touch passing triangle', category: 'Passing', durationMin: 10, intensity: 2, equipment: ['3 cones', '1 ball'], players: '3 players', objective: 'Speed up ball release with clean one-touch passing.', steps: ['Triangle with 8 m sides.', 'Pass and follow your pass.', 'Switch direction every 90 s.'], coachingPoints: ['Pass into the front foot.', 'Weight of pass matters.'], author: 'Coach library (demo)', targets: 'loss_under_pressure' },
  { id: 'd6', name: 'Repeated sprint ladder', category: 'Conditioning', durationMin: 14, intensity: 3, equipment: ['Cones at 10, 20, 30 m'], players: '1+ players', objective: 'Recover quickly between high-intensity actions.', steps: ['Sprint 10 m, jog back.', 'Sprint 20 m, jog back.', 'Sprint 30 m, walk back. Repeat 4 times.'], coachingPoints: ['Full effort on each sprint.', 'Control breathing on the recovery.'], author: 'Coach library (demo)', targets: 'loss_under_pressure' },
];

export const DEMO_WEEK: TrainingWeek = {
  id: 'w-48', weekOf: '2026-11-23', focus: 'loss_under_pressure',
  headline: 'Escape the press: touch away, release faster',
  rationale: 'In the last 3 demo matches, most possession losses came within 2 seconds of receiving with 2 or more opponents close by. This week builds a directional first touch and quicker release.',
  days: [
    { day: 'Mon', date: '2026-11-23', type: 'session', drills: ['d2', 'd3'], completed: ['d2', 'd3'] },
    { day: 'Tue', date: '2026-11-24', type: 'session', drills: ['d1', 'd5'], completed: ['d1'] },
    { day: 'Wed', date: '2026-11-25', type: 'rest', drills: [], completed: [] },
    { day: 'Thu', date: '2026-11-26', type: 'session', drills: ['d4', 'd2'], completed: [] },
    { day: 'Fri', date: '2026-11-27', type: 'session', drills: ['d3', 'd6'], completed: [] },
    { day: 'Sat', date: '2026-11-28', type: 'match', drills: [], completed: [] },
    { day: 'Sun', date: '2026-11-29', type: 'rest', drills: [], completed: [] },
  ],
};

const mk = (vals: [string, string, number, number][]) => vals.map(([label, date, value, spread]) => ({ label, date, value, low: +(value - spread).toFixed(1), high: +(value + spread).toFixed(1) }));

export const DEMO_METRICS: MetricSeries[] = [
  { id: 'retention', name: 'Retention under pressure', unit: '%', higherIsBetter: true, points: mk([
    ['Brookvale', '2026-10-18', 58, 11], ['Kingsmead', '2026-10-25', 55, 15], ['Eastfield', '2026-11-01', 52, 10], ['Harbour City', '2026-11-08', 64, 12], ['Westgate', '2026-11-15', 69, 9], ['Riverside', '2026-11-22', 71, 9],
  ]) },
  { id: 'losses90', name: 'Losses under pressure per 90', unit: '', higherIsBetter: false, points: mk([
    ['Brookvale', '2026-10-18', 6, 1.6], ['Kingsmead', '2026-10-25', 8, 2.4], ['Eastfield', '2026-11-01', 7, 1.7], ['Harbour City', '2026-11-08', 4.2, 1.5], ['Westgate', '2026-11-15', 5, 1.3], ['Riverside', '2026-11-22', 4.6, 1.2],
  ]) },
  { id: 'release', name: 'Time on ball under pressure', unit: 's', higherIsBetter: false, points: mk([
    ['Brookvale', '2026-10-18', 2.1, 0.4], ['Kingsmead', '2026-10-25', 2.3, 0.5], ['Eastfield', '2026-11-01', 2.2, 0.4], ['Harbour City', '2026-11-08', 1.8, 0.4], ['Westgate', '2026-11-15', 1.7, 0.3], ['Riverside', '2026-11-22', 1.6, 0.3],
  ]) },
];

/** Profile radar (0..100). Demo values. */
export const DEMO_PROFILE_RADAR = [
  { axis: 'Retention', value: 71 }, { axis: 'Passing', value: 82 }, { axis: 'Progression', value: 64 },
  { axis: 'Duels', value: 58 }, { axis: 'Work rate', value: 77 }, { axis: 'Touch', value: 69 },
];

/** Where losses under pressure happened (x, y in metres). Demo values. */
export const DEMO_LOSS_LOCATIONS = [
  [48, 30], [52, 34], [50, 28], [44, 38], [55, 32], [38, 40], [51, 36], [47, 26], [60, 22], [42, 44], [53, 40], [49, 33], [35, 30], [58, 36],
] as [number, number][];

export const DEMO_TOUCH_HEAT = [
  [30, 40], [34, 36], [38, 34], [42, 32], [45, 36], [48, 34], [50, 30], [52, 36], [55, 38], [58, 34], [60, 30], [62, 40], [46, 42], [40, 28], [36, 44], [64, 26], [52, 24], [56, 44], [44, 26], [50, 40], [48, 38], [54, 32], [47, 30], [51, 34], [53, 28], [41, 38], [66, 34], [70, 30],
] as [number, number][];

export const DEMO_PIPELINE: PipelineStep[] = [
  { stage: 'upload', label: 'Footage uploaded', detail: '1.8 GB · 1080p · 90 min', state: 'done' },
  { stage: 'tag', label: 'Player tagged', detail: 'You tagged #8 at 00:42', state: 'done' },
  { stage: 'tracking', label: 'Tracking players and ball', detail: 'Detecting and following 22 players and the ball', state: 'active', progress: 0.62 },
  { stage: 'events', label: 'Detecting events', detail: 'Passes, receptions, possession losses', state: 'waiting' },
  { stage: 'situations', label: 'Finding key situations', detail: 'Losing the ball under pressure', state: 'waiting' },
  { stage: 'comparison', label: 'Matching pro moments', detail: '2D reference from open data', state: 'waiting' },
  { stage: 'plan', label: 'Updating training plan', detail: 'Drills from the coach library', state: 'waiting' },
];
