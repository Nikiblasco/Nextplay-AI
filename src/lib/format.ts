import type { MatchSummary } from '@/types/domain';

export const fmtDate = (iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', opts);

export const resultOf = (m: MatchSummary): 'w' | 'l' | 'd' => (m.score.for > m.score.against ? 'w' : m.score.for < m.score.against ? 'l' : 'd');

export const pct = (v: number) => `${Math.round(v * 100)}%`;
