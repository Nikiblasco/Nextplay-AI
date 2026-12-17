import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '@/services';
import { useAsync } from '@/hooks/useAsync';
import { Card, CardHead } from '@/components/ui/Card';
import { Badge, DemoBadge, PreviewBadge } from '@/components/ui/Badge';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Segmented } from '@/components/ui/Segmented';
import { CountUp, EmptyState, Notice } from '@/components/ui/Misc';
import { SkeletonCard, Skeleton } from '@/components/ui/Skeleton';
import { BarChart } from '@/components/charts/MiniCharts';
import { Pitch, HeatLayer, MarkerLayer } from '@/components/pitch/Pitch';
import { DetectionPreview } from '@/components/pitch/DetectionPreview';
import { ReplayControls, ReplayPitch, useReplayClock } from '@/components/pitch/ReplayPlayer';
import { fmtDate, resultOf } from '@/lib/format';
import { useToast } from '@/components/ui/Toast';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { KeyMoment, TimelineEvent } from '@/types/domain';

type Tab = 'overview' | 'tracking' | 'moments' | 'maps';
const EV: Record<TimelineEvent['kind'], { icon: IconName; color: string }> = {
  loss: { icon: 'alert', color: 'var(--coral)' }, pass: { icon: 'arrowUpRight', color: 'var(--sky)' }, shot: { icon: 'target', color: 'var(--amber)' },
  recovery: { icon: 'shield', color: 'var(--mint)' }, goal: { icon: 'ball', color: 'var(--volt)' }, duel: { icon: 'zap', color: 'var(--violet)' },
};

export default function MatchAnalysis() {
  const { matchId = '' } = useParams();
  const match = useAsync(() => api.getMatch(matchId), [matchId]);
  const stats = useAsync(() => api.getMatchStats(matchId), [matchId]);
  const timeline = useAsync(() => api.getTimeline(matchId), [matchId]);
  const moments = useAsync(() => api.getMoments(matchId), [matchId]);
  const [tab, setTab] = useState<Tab>('overview');
  const toast = useToast();
  useDocumentTitle(match.data ? `vs ${match.data.opponent}` : 'Match analysis');

  if (!match.loading && !match.data) {
    return <EmptyState icon="matches" title="Match not found" body="This match doesn’t exist or was removed." action={<ButtonLink to="/app/matches" variant="outline">Back to matches</ButtonLink>} />;
  }
  const m = match.data;
  const r = m ? resultOf(m) : 'd';
  // The header's comparison opens this match's first lost moment (or its first moment if none were lost).
  const compareTarget = moments.data?.find((k) => k.outcome === 'lost') ?? moments.data?.[0];

  return (
    <div className="stack gap-6">
      <div className="row gap-2 subtle small rise"><Link to="/app/matches" className="row gap-1"><Icon name="chevronLeft" size={16} /> Matches</Link></div>

      {/* Header */}
      <Card className="match-hero rise" accent>
        {m ? (
          <div className="row between wrap gap-6">
            <div className="stack gap-3" style={{ minWidth: 0 }}>
              <div className="row gap-2 wrap"><Badge tone="mint" dot>Analysed</Badge><span className="badge">{m.competition}</span><DemoBadge /></div>
              <div className="match-hero-score">
                <span className="team-badge" style={{ background: 'var(--volt-soft)', color: 'var(--volt)' }}>NSA</span>
                <span className={`score result-${r}`} style={{ fontSize: 'clamp(40px, 6vw, 64px)', lineHeight: 1 }}>{m.score.for}<span className="subtle" style={{ margin: '0 8px' }}>–</span>{m.score.against}</span>
                <span className="team-badge" style={{ background: 'var(--surface-2)' }}>{m.opponent.split(' ').map((w) => w[0]).join('').slice(0, 3)}</span>
              </div>
              <div>
                <h1 className="h2">vs {m.opponent}</h1>
                <p className="subtle small" style={{ marginTop: 4 }}>{fmtDate(m.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · {m.venue} · You played {m.minutesPlayed}′ · Footage quality: {m.footageQuality}</p>
              </div>
            </div>
            <div className="row gap-2 wrap">
              {compareTarget
                ? <ButtonLink to={`/app/matches/${m.id}/moments/${compareTarget.id}`} variant="primary" icon="compare">Pro comparison</ButtonLink>
                : <Button variant="primary" icon="compare" disabled>Pro comparison</Button>}
              <Button variant="outline" icon="download" onClick={() => toast({ title: 'Export report (demo)', body: 'PDF reports arrive in Phase 2.', icon: 'clock', tone: 'amber' })}>Export report</Button>
            </div>
          </div>
        ) : <div className="stack gap-3"><Skeleton w={200} h={20} /><Skeleton w="50%" h={56} /><Skeleton w="35%" h={14} /></div>}
      </Card>

      <div className="rise" style={{ animationDelay: '80ms' }}>
        <Segmented<Tab> label="Analysis sections" value={tab} onChange={setTab} options={[
          { value: 'overview', label: 'Overview' }, { value: 'tracking', label: 'Tracking' }, { value: 'moments', label: `Key moments${moments.data ? ` · ${moments.data.length}` : ''}` }, { value: 'maps', label: 'Pitch maps' },
        ]} />
      </div>

      <div key={tab} className="fade-in">
        {tab === 'overview' && <Overview stats={stats.data} timeline={timeline.data ?? []} moments={moments.data ?? []} matchId={matchId} onTab={setTab} />}
        {tab === 'tracking' && <Tracking moment={moments.data?.[0]} />}
        {tab === 'moments' && <Moments moments={moments.data} matchId={matchId} />}
        {tab === 'maps' && <Maps matchId={matchId} />}
      </div>
    </div>
  );
}

function Overview({ stats, timeline, moments, matchId, onTab }: { stats: Awaited<ReturnType<typeof api.getMatchStats>> | null; timeline: TimelineEvent[]; moments: KeyMoment[]; matchId: string; onTab: (t: Tab) => void }) {
  const [active, setActive] = useState<string | null>(null);
  const phases = useAsync(() => api.getLossPhases(matchId), [matchId]);
  if (!stats) return <div className="stat-grid">{[0, 1, 2, 3].map((i) => <SkeletonCard key={i} lines={1} />)}</div>;
  const ev = timeline.find((e) => e.id === active);
  const evMoment = ev?.flagged ? moments.find((k) => k.minute === ev.minute) : undefined;
  return (
    <div className="stack gap-5">
      <div className="stat-grid stagger">
        {[
          { l: 'Retention under pressure', v: stats.retentionUnderPressure, s: '%', sub: `${stats.receptionsUnderPressure} receptions under pressure` },
          { l: 'Losses under pressure', v: stats.lossesUnderPressure, sub: 'Focus situation', tone: 'var(--coral)' },
          { l: 'Pass accuracy', v: stats.passAccuracy, s: '%', sub: `${stats.passes} passes · ${stats.progressivePasses} progressive` },
          { l: 'Distance covered', v: stats.distanceKm, d: 1, s: ' km', sub: `${stats.sprints} sprints` },
        ].map((x) => (
          <Card key={x.l} glow>
            <div className="stat-label">{x.l}</div>
            <div className="stat-value" style={{ marginTop: 12, color: x.tone }}><CountUp value={x.v} decimals={x.d ?? 0} suffix={x.s ?? ''} /></div>
            <div className="subtle xs" style={{ marginTop: 8 }}>{x.sub}</div>
          </Card>
        ))}
      </div>

      <Card className="rise">
        <CardHead title="Match timeline" sub="Your involvement, minute by minute. Red markers are flagged situations." right={<PreviewBadge label="Event detection preview" />} />
        <div className="timeline" role="list" aria-label="Match events">
          <div className="timeline-track" /><div className="timeline-half" />
          {timeline.map((e, i) => (
            <button key={e.id} type="button" role="listitem" className={`timeline-ev ${active === e.id ? 'is-active' : ''}`} style={{ left: `${(e.minute / 90) * 100}%`, background: EV[e.kind].color, color: '#0a0d05', animationDelay: `${i * 40}ms` }}
              aria-label={`${e.minute} minutes: ${e.label}`} onClick={() => setActive(e.id)} onMouseEnter={() => setActive(e.id)}>
              <Icon name={EV[e.kind].icon} strokeWidth={2.6} />
            </button>
          ))}
        </div>
        <div className="timeline-labels"><span>0′</span><span>HT</span><span>90′</span></div>
        <div style={{ minHeight: 44, marginTop: 14 }}>
          {ev ? (
            <div key={ev.id} className="row gap-3 fade-in" style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--surface-2)' }}>
              <span className="mono" style={{ color: EV[ev.kind].color, fontWeight: 600 }}>{ev.minute}′</span><span className="grow">{ev.label}</span>
              {evMoment && <ButtonLink to={`/app/matches/${matchId}/moments/${evMoment.id}`} size="sm" variant="ghost" iconRight="arrowRight">Open</ButtonLink>}
            </div>
          ) : <p className="subtle small">Hover or tap a marker to see the event.</p>}
        </div>
        <div className="legend" style={{ marginTop: 8 }}>
          {Object.entries(EV).map(([k, v]) => <span key={k}><i style={{ background: v.color }} />{k[0].toUpperCase() + k.slice(1)}</span>)}
        </div>
      </Card>

      <div className="grid-12 stagger">
        <Card className="span-7">
          <CardHead title="Flagged moments" sub="Losing the ball under pressure" right={<Button size="sm" variant="ghost" iconRight="arrowRight" onClick={() => onTab('moments')}>All</Button>} />
          <MomentList moments={moments} matchId={matchId} />
        </Card>
        <Card className="span-5">
          <CardHead title="Losses by phase" sub="15-minute windows" right={<DemoBadge label="Demo" />} />
          {phases.data ? (
            <>
              <BarChart ariaLabel="Losses under pressure by 15-minute window" highlight={phases.data.highlight} color="var(--coral)" data={phases.data.bins.map((value, i) => ({ label: `${i * 15}'`, value }))} />
              <p className="subtle xs" style={{ marginTop: 12 }}>{phases.data.note}</p>
            </>
          ) : phases.loading ? <Skeleton h={160} /> : <p className="subtle small">No phase data for this match.</p>}
        </Card>
      </div>
    </div>
  );
}

function MomentList({ moments, matchId }: { moments: KeyMoment[]; matchId: string }) {
  return (
    <ul className="stack gap-3 stagger">
      {moments.map((k) => (
        <li key={k.id}>
          <Link to={`/app/matches/${matchId}/moments/${k.id}`} className="moment">
            <span className="moment-min" style={{ background: k.outcome === 'lost' ? 'var(--coral-soft)' : 'var(--mint-soft)', color: k.outcome === 'lost' ? 'var(--coral)' : 'var(--mint)' }}>{k.minute}′</span>
            <span style={{ minWidth: 0 }}>
              <span style={{ display: 'block', fontWeight: 600 }}>{k.title}</span>
              <span className="subtle xs">{k.pressers} pressers · {k.timeOnBallSec}s on ball · detection confidence {Math.round(k.confidence * 100)}%</span>
            </span>
            <span className="row gap-2"><Badge tone={k.outcome === 'lost' ? 'coral' : 'mint'}>{k.outcome}</Badge><Icon name="chevronRight" size={18} style={{ color: 'var(--text-3)' }} /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Tracking({ moment }: { moment?: KeyMoment }) {
  const clock = useReplayClock(6);
  return (
    <div className="stack gap-5">
      <Notice kind="preview" title="Tracking preview">These visuals show how tracking output will be presented. They are drawn from demonstration data, not from your footage. Real tracking is being tested in the feasibility phase.</Notice>
      <div className="grid-12 stagger">
        <Card className="span-6" flush>
          <div style={{ padding: '20px 20px 0' }}><CardHead title="Camera view with detections" sub="Players, IDs and ball as the GPU worker will output them" right={<PreviewBadge />} /></div>
          <div style={{ padding: '0 12px 12px' }}><DetectionPreview /></div>
        </Card>
        <Card className="span-6" flush>
          <div style={{ padding: '20px 20px 0' }}><CardHead title="2D reconstruction" sub="Same moment, top-down, in pitch coordinates" right={<DemoBadge label="Demo" />} /></div>
          <div style={{ padding: '0 12px 12px' }} className="stack gap-3">
            {moment ? <><ReplayPitch clip={moment.clip} t={clock.t} /><ReplayControls clock={clock} marks={moment.clip.annotations.map((a) => ({ at: a.at, tone: a.tone }))} /></> : <Skeleton h={300} />}
          </div>
        </Card>
      </div>
      <Card className="rise">
        <CardHead title="What tracking will measure" sub="Phase 1 tests which of these are reliable on your real footage" />
        <div className="auto-grid">
          {[
            ['Player and ball positions', 'Every player and the ball, frame by frame, mapped to the pitch.', 'Testing'],
            ['You, specifically', 'You tag yourself once per upload so the system follows the right player.', 'Testing'],
            ['Events', 'Passes, receptions, possession losses and duels.', 'Testing'],
            ['Pressure', 'How many opponents are close to you, and how fast they close in.', 'Testing'],
            ['Body orientation and scanning', 'Too unreliable from a wide camera. Not part of the product scope.', 'Out of scope'],
          ].map(([t, d, s]) => (
            <div key={t} className="standard">
              <span className="standard-icon"><Icon name={s === 'Out of scope' ? 'lock' : 'eye'} /></span>
              <div><div style={{ fontWeight: 600 }}>{t} <Badge tone={s === 'Out of scope' ? 'neutral' : 'amber'}>{s}</Badge></div><p className="subtle small" style={{ marginTop: 4 }}>{d}</p></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Moments({ moments, matchId }: { moments: KeyMoment[] | null; matchId: string }) {
  if (!moments) return <SkeletonCard lines={4} />;
  return (
    <Card>
      <CardHead title="Key moments" sub="Situations where you were under pressure on the ball" right={<PreviewBadge label="Situation detection preview" />} />
      <MomentList moments={moments} matchId={matchId} />
    </Card>
  );
}

function Maps({ matchId }: { matchId: string }) {
  const heat = useAsync(() => api.getTouchHeat(matchId), [matchId]);
  const losses = useAsync(() => api.getLossLocations(matchId), [matchId]);
  const [sel, setSel] = useState<number | undefined>(undefined);
  return (
    <div className="grid-12 stagger">
      <Card className="span-6">
        <CardHead title="Touch map" sub="Where you received and played the ball" right={<DemoBadge label="Demo" />} />
        {heat.data ? <Pitch ariaLabel="Touch heat map"><HeatLayer points={heat.data} id="touch" radius={6} /></Pitch> : <Skeleton h={260} />}
        <div className="legend" style={{ marginTop: 12 }}><span><i style={{ background: 'var(--volt)' }} />More touches</span><span className="subtle">Attacking →</span></div>
      </Card>
      <Card className="span-6">
        <CardHead title="Where you lost the ball under pressure" sub="Last 6 matches · tap a marker" right={<DemoBadge label="Demo" />} />
        {losses.data ? <Pitch ariaLabel="Map of possession losses"><HeatLayer points={losses.data} id="loss" color="#ff6a55" radius={7} /><MarkerLayer points={losses.data} onSelect={setSel} selected={sel} /></Pitch> : <Skeleton h={260} />}
        <p className="subtle small" style={{ marginTop: 12 }}>{sel != null && losses.data ? `Loss ${sel + 1}: ${Math.round(losses.data[sel][0])} m from your goal line, ${losses.data[sel][1] < 34 ? 'left' : 'right'} of centre.` : 'Most losses cluster in the central third, just inside the opponent half.'}</p>
      </Card>
    </div>
  );
}
