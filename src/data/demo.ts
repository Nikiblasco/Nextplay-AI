/**
 * ==========================================================================
 *  DEMONSTRATION DATA. Not real players, matches or AI output.
 *  Everything here is hand-written so the UI can be designed and reviewed.
 *  Phase 2: replaced by data from Supabase and the Python GPU worker.
 *  Nothing in this file is produced by a model.
 * ==========================================================================
 */
import type {
  Drill, KeyMoment, LossPhases, MatchStats, MatchSummary, MetricSeries, PipelineStep, PlayerProfile,
  ProComparison, SituationMeta, TimelineEvent, TrainingWeek,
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
  { id: 'm-0822', opponent: 'Southbank Youth', competition: 'Academy League', date: '2026-11-25', venue: 'Away', score: { for: 1, against: 0 }, minutesPlayed: 90, status: 'processing', durationMin: 90, footageQuality: 'good', thumbnailHue: 45, keyMoments: 0, lossesUnderPressure: 0 },
  { id: 'm-0823', opponent: 'Training: small-sided', competition: 'Training', date: '2026-11-26', venue: 'Home', score: { for: 0, against: 0 }, minutesPlayed: 40, status: 'needs_tag', durationMin: 40, footageQuality: 'fair', thumbnailHue: 300, keyMoments: 0, lossesUnderPressure: 0 },
];

export const DEMO_STATS: Record<string, MatchStats> = {
  'm-0821': { touches: 62, passes: 41, passAccuracy: 85, progressivePasses: 7, receptionsUnderPressure: 14, lossesUnderPressure: 4, retentionUnderPressure: 71, distanceKm: 9.1, sprints: 14, duelsWon: 6, duels: 10 },
  'm-0820': { touches: 70, passes: 48, passAccuracy: 81, progressivePasses: 6, receptionsUnderPressure: 16, lossesUnderPressure: 5, retentionUnderPressure: 69, distanceKm: 10.2, sprints: 17, duelsWon: 5, duels: 11 },
  'm-0819': { touches: 51, passes: 36, passAccuracy: 89, progressivePasses: 8, receptionsUnderPressure: 8, lossesUnderPressure: 3, retentionUnderPressure: 64, distanceKm: 6.8, sprints: 10, duelsWon: 5, duels: 7 },
  'm-0818': { touches: 66, passes: 44, passAccuracy: 76, progressivePasses: 4, receptionsUnderPressure: 15, lossesUnderPressure: 7, retentionUnderPressure: 52, distanceKm: 10.4, sprints: 15, duelsWon: 4, duels: 12 },
  'm-0817': { touches: 31, passes: 21, passAccuracy: 80, progressivePasses: 3, receptionsUnderPressure: 9, lossesUnderPressure: 4, retentionUnderPressure: 55, distanceKm: 5.0, sprints: 7, duelsWon: 3, duels: 5 },
  'm-0816': { touches: 64, passes: 45, passAccuracy: 82, progressivePasses: 5, receptionsUnderPressure: 14, lossesUnderPressure: 6, retentionUnderPressure: 58, distanceKm: 10.0, sprints: 16, duelsWon: 7, duels: 11 },
};

/** Your involvement per match. Flagged events are the key moments for that match (same minute). */
export const DEMO_TIMELINES: Record<string, TimelineEvent[]> = {
  // vs Riverside FC U18, 2-1 (H)
  'm-0821': [
    { id: 't1', minute: 4, kind: 'pass', label: 'Progressive pass into right channel' },
    { id: 't2', minute: 12, kind: 'loss', label: 'Lost under pressure, central third', flagged: true },
    { id: 't3', minute: 19, kind: 'recovery', label: 'Ball recovery after counter-press' },
    { id: 't4', minute: 27, kind: 'goal', label: 'Team goal (assist: secondary)' },
    { id: 't5', minute: 34, kind: 'loss', label: 'Lost under pressure, own half', flagged: true },
    { id: 't6', minute: 41, kind: 'duel', label: 'Aerial duel won' },
    { id: 't7', minute: 52, kind: 'shot', label: 'Shot from edge of box, blocked' },
    { id: 't8', minute: 58, kind: 'pass', label: 'Switch of play to left wing' },
    { id: 't9', minute: 63, kind: 'pass', label: 'Kept the ball under pressure, found the right winger', flagged: true },
    { id: 't10', minute: 71, kind: 'goal', label: 'Team goal' },
    { id: 't11', minute: 76, kind: 'loss', label: 'Heavy touch, ball out of play' },
  ],
  // vs Westgate Rovers, 1-1 (A)
  'm-0820': [
    { id: 't1', minute: 6, kind: 'pass', label: 'Progressive pass into the left half-space' },
    { id: 't2', minute: 15, kind: 'loss', label: 'Lost under pressure, central third', flagged: true },
    { id: 't3', minute: 24, kind: 'duel', label: 'Ground duel won in midfield' },
    { id: 't4', minute: 31, kind: 'loss', label: 'Misplaced pass under pressure, own half' },
    { id: 't5', minute: 40, kind: 'goal', label: 'Team goal (pre-assist)' },
    { id: 't6', minute: 52, kind: 'pass', label: 'Kept the ball under pressure, switched play', flagged: true },
    { id: 't7', minute: 61, kind: 'loss', label: 'Lost under pressure in own half, Westgate equalised', flagged: true },
    { id: 't8', minute: 70, kind: 'loss', label: 'Heavy touch under pressure, ball out of play' },
    { id: 't9', minute: 82, kind: 'loss', label: 'Lost under pressure while turning, central third', flagged: true },
    { id: 't10', minute: 88, kind: 'recovery', label: 'Ball recovery after counter-press' },
  ],
  // vs Harbour City Youth, 3-0 (H, County Cup). Subbed off at 64'.
  'm-0819': [
    { id: 't1', minute: 5, kind: 'recovery', label: 'Won the ball back high up the pitch' },
    { id: 't2', minute: 9, kind: 'goal', label: 'Team goal (assist)' },
    { id: 't3', minute: 18, kind: 'loss', label: 'Lost under pressure, opponent half', flagged: true },
    { id: 't4', minute: 26, kind: 'pass', label: 'Through ball into right channel' },
    { id: 't5', minute: 33, kind: 'goal', label: 'Team goal' },
    { id: 't6', minute: 41, kind: 'loss', label: 'Misplaced pass under pressure, opponent half' },
    { id: 't7', minute: 50, kind: 'pass', label: 'Kept the ball under pressure, played forward', flagged: true },
    { id: 't8', minute: 58, kind: 'goal', label: 'Team goal (secondary assist)' },
    { id: 't9', minute: 62, kind: 'loss', label: 'Heavy touch under pressure, opponent half' },
  ],
  // vs Eastfield Athletic, 0-2 (A)
  'm-0818': [
    { id: 't1', minute: 4, kind: 'pass', label: 'Progressive pass into right channel' },
    { id: 't2', minute: 11, kind: 'loss', label: 'Lost under pressure, own half', flagged: true },
    { id: 't3', minute: 17, kind: 'loss', label: 'Misplaced pass under pressure, central third' },
    { id: 't4', minute: 23, kind: 'loss', label: 'Lost under pressure, Eastfield scored from the turnover', flagged: true },
    { id: 't5', minute: 30, kind: 'duel', label: 'Aerial duel won' },
    { id: 't6', minute: 38, kind: 'loss', label: 'Lost under pressure while turning, central third', flagged: true },
    { id: 't7', minute: 47, kind: 'shot', label: 'Shot from distance, over the bar' },
    { id: 't8', minute: 55, kind: 'loss', label: 'Heavy touch under pressure, ball out of play' },
    { id: 't9', minute: 62, kind: 'loss', label: 'Lost under pressure in own half, Eastfield’s second goal followed', flagged: true },
    { id: 't10', minute: 69, kind: 'pass', label: 'Kept the ball under pressure, set it back first time', flagged: true },
    { id: 't11', minute: 77, kind: 'loss', label: 'Lost under pressure, central third' },
    { id: 't12', minute: 84, kind: 'recovery', label: 'Ball recovery in midfield' },
  ],
  // vs Kingsmead United, 2-2 (H, Friendly). Played the first half.
  'm-0817': [
    { id: 't1', minute: 3, kind: 'pass', label: 'Progressive pass into left channel' },
    { id: 't2', minute: 9, kind: 'loss', label: 'Lost under pressure, central third', flagged: true },
    { id: 't3', minute: 14, kind: 'goal', label: 'Team goal' },
    { id: 't4', minute: 20, kind: 'loss', label: 'Misplaced pass under pressure, own half' },
    { id: 't5', minute: 27, kind: 'loss', label: 'Lost under pressure in own half, Kingsmead scored', flagged: true },
    { id: 't6', minute: 33, kind: 'duel', label: 'Ground duel won' },
    { id: 't7', minute: 38, kind: 'loss', label: 'Heavy touch under pressure' },
    { id: 't8', minute: 43, kind: 'goal', label: 'Team goal (pre-assist)' },
  ],
  // vs Brookvale FC, 1-0 (A)
  'm-0816': [
    { id: 't1', minute: 8, kind: 'loss', label: 'Lost under pressure, central third', flagged: true },
    { id: 't2', minute: 16, kind: 'pass', label: 'Progressive pass into right channel' },
    { id: 't3', minute: 25, kind: 'loss', label: 'Misplaced pass under pressure, own half' },
    { id: 't4', minute: 34, kind: 'loss', label: 'Lost under pressure while turning, central third', flagged: true },
    { id: 't5', minute: 42, kind: 'recovery', label: 'Interception in own half' },
    { id: 't6', minute: 51, kind: 'loss', label: 'Heavy touch under pressure, opponent half' },
    { id: 't7', minute: 58, kind: 'goal', label: 'Team goal (assist)' },
    { id: 't8', minute: 66, kind: 'loss', label: 'Lost under pressure, own half', flagged: true },
    { id: 't9', minute: 74, kind: 'pass', label: 'Kept the ball under pressure, played forward', flagged: true },
    { id: 't10', minute: 81, kind: 'loss', label: 'Lost under pressure, central third' },
    { id: 't11', minute: 87, kind: 'duel', label: 'Ground duel won, protecting the lead' },
  ],
};

/** Losses under pressure by 15-minute window, per match. */
export const DEMO_LOSS_PHASES: Record<string, LossPhases> = {
  'm-0821': { bins: [1, 0, 2, 0, 1, 0], highlight: 2, note: 'Two of four losses came between 30′ and 45′, when Riverside pressed higher.' },
  'm-0820': { bins: [0, 1, 1, 0, 2, 1], highlight: 4, note: 'Two of five losses came between 60′ and 75′, as Westgate pushed for an equaliser.' },
  'm-0819': { bins: [0, 1, 1, 0, 1, 0], note: 'Only three losses in 64 minutes. Harbour City rarely pressed, so there was no bad spell.' },
  'm-0818': { bins: [1, 2, 1, 1, 1, 1], highlight: 1, note: 'Eastfield pressed high all game. The worst spell was 15′–30′: two losses before their opener.' },
  'm-0817': { bins: [1, 2, 1, 0, 0, 0], highlight: 1, note: 'First half only. Two of four losses came between 15′ and 30′.' },
  'm-0816': { bins: [1, 1, 1, 1, 1, 1], note: 'One loss in every 15-minute window. A steady pattern rather than one bad spell.' },
};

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

/* ---------- Pro references (reused across demo moments) ---------- */

const PRO_SOURCE = 'Open event & tracking data (licence check pending)';
const PRO_ROLE = 'Central midfielder';

/** Reference for a reception under a 2-player press: touch away, quick release, line broken. */
const refPress = (id: string, similarity: number, yourTime: number): ProComparison => ({
  id, source: PRO_SOURCE, context: 'Top-flight match, central midfielder receiving under a 2-player press', proRole: PRO_ROLE, similarity, clip: proClip,
  timeOnBallSec: 1.1, pressers: 2, firstTouch: { direction: 'away', metres: 3.5 }, outcome: 'Retained, line broken',
  takeaways: [
    { title: 'Touch away from pressure', detail: 'The first touch moved the ball about 3.5 m away from the nearest presser, into open space.' },
    { title: 'Release faster', detail: `The ball was released 1.1 s after receiving. In your moment it was ${yourTime} s and the press arrived first.` },
    { title: 'Use the free player', detail: 'A wide player was unmarked. A forward pass broke the press and the team kept possession.' },
  ],
});

/** Reference for a reception under a 3-player press near the own box. */
const refHeavyPress = (id: string, similarity: number): ProComparison => ({
  id, source: PRO_SOURCE, context: 'Top-flight match, central midfielder receiving under a 3-player press in own half', proRole: PRO_ROLE, similarity, clip: proClip,
  timeOnBallSec: 0.9, pressers: 3, firstTouch: { direction: 'away', metres: 2.5 }, outcome: 'Retained, played out wide',
  takeaways: [
    { title: 'Scan before it arrives', detail: 'Two shoulder checks before the pass showed where the third presser was coming from.' },
    { title: 'Touch into the free side', detail: 'The first touch went away from all three pressers, towards the touchline.' },
    { title: 'Keep it simple', detail: 'The next pass was a short one to the full-back. No turn, no risk.' },
  ],
});

/** Reference for receiving facing your own goal with one presser behind. */
const refSetBack = (id: string, similarity: number): ProComparison => ({
  id, source: PRO_SOURCE, context: 'Top-flight match, receiving facing own goal with a single presser from behind', proRole: PRO_ROLE, similarity, clip: proClip,
  timeOnBallSec: 0.6, pressers: 1, firstTouch: { direction: 'back' }, outcome: 'Retained, set back to centre-back',
  takeaways: [
    { title: 'Bounce it back', detail: 'Set the ball back to the centre-back with one touch instead of turning.' },
    { title: 'Know where the presser is', detail: 'A shoulder check before receiving showed the presser was already close.' },
    { title: 'Move to receive again', detail: 'After the set-back, the midfielder moved into space and got the ball back facing forward.' },
  ],
});

/** Reference for a moment you already handled well. */
const refRetained = (id: string, similarity: number): ProComparison => ({
  ...refPress(id, similarity, 0),
  takeaways: [
    { title: 'This is the pattern', detail: 'You did what the reference did: touch away from the presser, then release quickly.' },
    { title: 'Look for it earlier', detail: 'The reference spotted the free player before receiving. Scanning earlier makes this repeatable.' },
  ],
});

export const DEMO_MOMENTS: KeyMoment[] = [
  /* ----- vs Riverside FC U18 (m-0821) ----- */
  {
    id: 'km-12', matchId: 'm-0821', minute: 12, situation: 'loss_under_pressure',
    title: 'Lost the ball receiving between two pressers',
    description: 'Received a pass from the left centre-back with two opponents closing from the front. The first touch went towards the nearest presser and possession was lost within 2 seconds.',
    pressureLevel: 0.82, pressers: 2, timeOnBallSec: 1.8, firstTouch: { direction: 'towards' }, zone: 'Central third', outcome: 'lost', confidence: 0.78,
    clip: userClip,
    proComparison: {
      id: 'pc-1', source: PRO_SOURCE, context: 'Top-flight match, central midfielder receiving from a centre-back under a 2-player press',
      proRole: PRO_ROLE, similarity: 0.86, clip: proClip,
      timeOnBallSec: 1.1, pressers: 2, firstTouch: { direction: 'away', metres: 3.5 }, outcome: 'Retained, line broken',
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
    pressureLevel: 0.7, pressers: 1, timeOnBallSec: 2.3, firstTouch: { direction: 'towards' }, zone: 'Own half', outcome: 'lost', confidence: 0.71,
    clip: userClip,
    proComparison: { ...refSetBack('pc-2', 0.79), takeaways: [{ title: 'Bounce it back', detail: 'Set the ball back to the centre-back with one touch, then move to receive again.' }] },
  },
  {
    id: 'km-63', matchId: 'm-0821', minute: 63, situation: 'loss_under_pressure',
    title: 'Retained the ball after a tight reception',
    description: 'Similar pressure to minute 12, but the touch went away from the presser and the next pass found the right winger.',
    pressureLevel: 0.76, pressers: 2, timeOnBallSec: 1.2, firstTouch: { direction: 'away', metres: 3 }, zone: 'Central third', outcome: 'retained', confidence: 0.74,
    clip: proClip,
    proComparison: { ...refPress('pc-3', 0.88, 1.2), context: 'Central midfielder under 2-player press', takeaways: [{ title: 'This is the pattern', detail: 'You did what the reference did. Keep repeating it.' }] },
  },

  /* ----- vs Westgate Rovers (m-0820), 1-1 ----- */
  {
    id: 'km-15', matchId: 'm-0820', minute: 15, situation: 'loss_under_pressure',
    title: 'Squeezed between Westgate’s two central midfielders',
    description: 'Received side-on in the centre circle as both Westgate central midfielders stepped up. The touch stayed under your feet and the second presser nicked it.',
    pressureLevel: 0.8, pressers: 2, timeOnBallSec: 1.9, firstTouch: { direction: 'towards' }, zone: 'Central third', outcome: 'lost', confidence: 0.76,
    clip: userClip, proComparison: refPress('pc-0820-15', 0.84, 1.9),
  },
  {
    id: 'km-52', matchId: 'm-0820', minute: 52, situation: 'loss_under_pressure',
    title: 'Opened up and switched play under pressure',
    description: 'Two opponents closed as the pass came in. You opened your body early, touched it away from the nearest one and switched to the left-back.',
    pressureLevel: 0.74, pressers: 2, timeOnBallSec: 1.0, firstTouch: { direction: 'away', metres: 3 }, zone: 'Central third', outcome: 'retained', confidence: 0.77,
    clip: proClip, proComparison: refRetained('pc-0820-52', 0.87),
  },
  {
    id: 'km-61', matchId: 'm-0820', minute: 61, situation: 'loss_under_pressure',
    title: 'Caught by a three-player press before the equaliser',
    description: 'Westgate pushed up after going behind. Three players closed as you received near your own box, and the turnover led straight to their equaliser.',
    pressureLevel: 0.92, pressers: 3, timeOnBallSec: 2.4, firstTouch: { direction: 'towards' }, zone: 'Own half', outcome: 'lost', confidence: 0.73,
    clip: userClip, proComparison: refHeavyPress('pc-0820-61', 0.8),
  },
  {
    id: 'km-82', matchId: 'm-0820', minute: 82, situation: 'loss_under_pressure',
    title: 'Tried to turn with a presser on your back',
    description: 'Late in the game, receiving facing your own goal. You tried to turn on the inside and the presser behind you won it.',
    pressureLevel: 0.68, pressers: 1, timeOnBallSec: 2.1, firstTouch: { direction: 'towards' }, zone: 'Central third', outcome: 'lost', confidence: 0.7,
    clip: userClip, proComparison: refSetBack('pc-0820-82', 0.78),
  },

  /* ----- vs Harbour City Youth (m-0819), 3-0 cup win ----- */
  {
    id: 'km-18', matchId: 'm-0819', minute: 18, situation: 'loss_under_pressure',
    title: 'Lost it trying to play through a rare press',
    description: 'Harbour City sat deep most of the game. One of the few times they pressed, your touch went towards the presser just inside their half.',
    pressureLevel: 0.66, pressers: 2, timeOnBallSec: 1.7, firstTouch: { direction: 'towards' }, zone: 'Opponent half', outcome: 'lost', confidence: 0.69,
    clip: userClip, proComparison: refPress('pc-0819-18', 0.81, 1.7),
  },
  {
    id: 'km-50', matchId: 'm-0819', minute: 50, situation: 'loss_under_pressure',
    title: 'Touch away and forward, cup tie under control',
    description: 'With the game at 2-0, two opponents closed as you received. The first touch went into space and your next pass started the move for the third goal.',
    pressureLevel: 0.72, pressers: 2, timeOnBallSec: 1.1, firstTouch: { direction: 'away', metres: 3.5 }, zone: 'Central third', outcome: 'retained', confidence: 0.71,
    clip: proClip, proComparison: refRetained('pc-0819-50', 0.9),
  },

  /* ----- vs Eastfield Athletic (m-0818), 0-2 ----- */
  {
    id: 'km-11', matchId: 'm-0818', minute: 11, situation: 'loss_under_pressure',
    title: 'Pressed by three just outside your box',
    description: 'Eastfield pressed high from kick-off. You received from the goalkeeper with three opponents closing and the touch went back into them.',
    pressureLevel: 0.9, pressers: 3, timeOnBallSec: 2.0, firstTouch: { direction: 'towards' }, zone: 'Own half', outcome: 'lost', confidence: 0.75,
    clip: userClip, proComparison: refHeavyPress('pc-0818-11', 0.82),
  },
  {
    id: 'km-23', matchId: 'm-0818', minute: 23, situation: 'loss_under_pressure',
    title: 'Turnover that led to Eastfield’s opener',
    description: 'Received between two pressers in the centre circle. You held the ball too long, it was won back, and Eastfield scored from the counter.',
    pressureLevel: 0.84, pressers: 2, timeOnBallSec: 2.2, firstTouch: { direction: 'towards' }, zone: 'Central third', outcome: 'lost', confidence: 0.77,
    clip: userClip, proComparison: refPress('pc-0818-23', 0.85, 2.2),
  },
  {
    id: 'km-38', matchId: 'm-0818', minute: 38, situation: 'loss_under_pressure',
    title: 'Turned into the presser’s path',
    description: 'Received facing your own goal with one Eastfield midfielder tight behind. You tried to turn on the inside and ran into the tackle.',
    pressureLevel: 0.7, pressers: 1, timeOnBallSec: 2.6, firstTouch: { direction: 'towards' }, zone: 'Central third', outcome: 'lost', confidence: 0.72,
    clip: userClip, proComparison: refSetBack('pc-0818-38', 0.8),
  },
  {
    id: 'km-62', matchId: 'm-0818', minute: 62, situation: 'loss_under_pressure',
    title: 'Lost in your own half before the second goal',
    description: 'Chasing the game, two Eastfield players jumped on a square pass to you. The touch was heavy towards them and they scored soon after.',
    pressureLevel: 0.86, pressers: 2, timeOnBallSec: 2.0, firstTouch: { direction: 'towards' }, zone: 'Own half', outcome: 'lost', confidence: 0.74,
    clip: userClip, proComparison: refPress('pc-0818-62', 0.83, 2.0),
  },
  {
    id: 'km-69', matchId: 'm-0818', minute: 69, situation: 'loss_under_pressure',
    title: 'Set it back first time under pressure',
    description: 'Same situation as minute 38, but this time you played it back to the centre-back first time and moved to receive again.',
    pressureLevel: 0.66, pressers: 1, timeOnBallSec: 0.7, firstTouch: { direction: 'back' }, zone: 'Own half', outcome: 'retained', confidence: 0.7,
    clip: proClip,
    proComparison: { ...refSetBack('pc-0818-69', 0.89), takeaways: [{ title: 'This is the pattern', detail: 'You set it back first time, just like the reference. Do it before the presser gets touch-tight.' }, { title: 'Then show again', detail: 'The reference moved to receive again straight away. Keep doing that.' }] },
  },

  /* ----- vs Kingsmead United (m-0817), 2-2 friendly, poor footage ----- */
  {
    id: 'km-9', matchId: 'm-0817', minute: 9, situation: 'loss_under_pressure',
    title: 'Caught on the half-turn in midfield',
    description: 'Received on the half-turn with two Kingsmead players closing. The touch went towards the nearer one. Lower confidence: the footage was shaky.',
    pressureLevel: 0.78, pressers: 2, timeOnBallSec: 1.9, firstTouch: { direction: 'towards' }, zone: 'Central third', outcome: 'lost', confidence: 0.58,
    clip: userClip, proComparison: refPress('pc-0817-9', 0.8, 1.9),
  },
  {
    id: 'km-27', matchId: 'm-0817', minute: 27, situation: 'loss_under_pressure',
    title: 'Lost in your own half, Kingsmead scored',
    description: 'Received facing your own goal with a presser behind. You tried to turn and Kingsmead scored from the turnover.',
    pressureLevel: 0.72, pressers: 1, timeOnBallSec: 2.4, firstTouch: { direction: 'towards' }, zone: 'Own half', outcome: 'lost', confidence: 0.61,
    clip: userClip, proComparison: refSetBack('pc-0817-27', 0.76),
  },

  /* ----- vs Brookvale FC (m-0816), 1-0 ----- */
  {
    id: 'km-8', matchId: 'm-0816', minute: 8, situation: 'loss_under_pressure',
    title: 'Early loss between two pressers',
    description: 'Received from the right centre-back with two Brookvale midfielders stepping in. The first touch stayed central and the ball was lost.',
    pressureLevel: 0.8, pressers: 2, timeOnBallSec: 2.0, firstTouch: { direction: 'towards' }, zone: 'Central third', outcome: 'lost', confidence: 0.74,
    clip: userClip, proComparison: refPress('pc-0816-8', 0.83, 2.0),
  },
  {
    id: 'km-34', matchId: 'm-0816', minute: 34, situation: 'loss_under_pressure',
    title: 'Turned back into the presser',
    description: 'Received facing your own goal with one Brookvale player behind you. You tried to turn on the inside and lost it.',
    pressureLevel: 0.68, pressers: 1, timeOnBallSec: 2.2, firstTouch: { direction: 'towards' }, zone: 'Central third', outcome: 'lost', confidence: 0.72,
    clip: userClip, proComparison: refSetBack('pc-0816-34', 0.79),
  },
  {
    id: 'km-66', matchId: 'm-0816', minute: 66, situation: 'loss_under_pressure',
    title: 'Lost in your own half protecting the lead',
    description: 'Brookvale pressed with three after going behind. You received near your own box and the touch went into the press.',
    pressureLevel: 0.88, pressers: 3, timeOnBallSec: 2.1, firstTouch: { direction: 'towards' }, zone: 'Own half', outcome: 'lost', confidence: 0.73,
    clip: userClip, proComparison: refHeavyPress('pc-0816-66', 0.81),
  },
  {
    id: 'km-74', matchId: 'm-0816', minute: 74, situation: 'loss_under_pressure',
    title: 'Kept it and played forward under pressure',
    description: 'Two opponents closed as you received. The touch went away into space and the next pass found the striker.',
    pressureLevel: 0.75, pressers: 2, timeOnBallSec: 1.2, firstTouch: { direction: 'away', metres: 3 }, zone: 'Central third', outcome: 'retained', confidence: 0.75,
    clip: proClip, proComparison: refRetained('pc-0816-74', 0.86),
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
    { day: 'Wed', date: '2026-11-25', type: 'match', drills: [], completed: [] },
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
