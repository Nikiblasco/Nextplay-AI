import { Link } from 'react-router-dom';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { api } from '@/services';
import { useAsync } from '@/hooks/useAsync';
import { Card, CardHead } from '@/components/ui/Card';
import { DemoBadge, PreviewBadge, Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { CountUp, Delta } from '@/components/ui/Misc';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { Ring, Sparkline } from '@/components/charts/MiniCharts';
import { LineChart } from '@/components/charts/LineChart';
import { ReplayPitch, useReplayClock } from '@/components/pitch/ReplayPlayer';
import { MatchCard } from '@/components/shared/MatchCard';
import { DEMO_DRILLS, DEMO_TODAY } from '@/data/demo';
import { fmtDate } from '@/lib/format';

const LOOP = ['Play', 'Analyse', 'Learn', 'Train', 'Improve', 'Repeat'];
const LOOP_STATE = ['done', 'done', 'done', 'now', '', ''];

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

export default function Home() {
  useDocumentTitle('Home');
  const player = useAsync(api.getPlayer);
  const matches = useAsync(api.listMatches);
  const week = useAsync(api.getTrainingWeek);
  const metrics = useAsync(api.getMetrics);
  const moment = useAsync(() => api.getMoment('m-0821', 'km-12'));
  const clock = useReplayClock(6);

  const retention = metrics.data?.find((m) => m.id === 'retention');
  const last = retention?.points.at(-1);
  const prev = retention?.points.at(-2);
  const analysed = matches.data?.filter((m) => m.status === 'analysed') ?? [];
  const pending = matches.data?.filter((m) => m.status !== 'analysed') ?? [];
  const done = week.data?.days.reduce((a, d) => a + d.completed.length, 0) ?? 0;
  const total = week.data?.days.reduce((a, d) => a + d.drills.length, 0) ?? 1;
  const today = week.data?.days.find((d) => d.day === 'Thu');

  return (
    <div className="stack gap-6">
      <div className="page-head stagger" style={{ marginBottom: 0 }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 10 }}>{fmtDate(DEMO_TODAY, { weekday: 'long', day: 'numeric', month: 'long' })} · demo week</div>
          <h1 className="h1">{greeting()}, {player.data?.name.split(' ')[0] ?? '…'}.</h1>
          <p className="muted" style={{ marginTop: 8 }}>You are in the <span className="text-volt">Train</span> stage of this week’s loop. Two sessions left before Saturday’s match.</p>
        </div>
        <div className="row gap-2 wrap">
          <DemoBadge />
          <ButtonLink to="/app/upload" variant="primary" icon="upload">Upload match</ButtonLink>
        </div>
      </div>

      {/* Coaching loop */}
      <Card className="rise" aria-label="Coaching loop">
        <div className="row between wrap gap-3" style={{ marginBottom: 14 }}>
          <div className="row gap-3"><span className="live-dot" /><span className="h4">Your coaching loop</span><span className="subtle small">Week 48</span></div>
          <span className="subtle small">Next match measures the change</span>
        </div>
        <ol className="loop stagger">
          {LOOP.map((s, i) => (
            <li key={s} className={`loop-step ${LOOP_STATE[i]}`} aria-current={LOOP_STATE[i] === 'now' ? 'step' : undefined}>
              <div className="eyebrow">{LOOP_STATE[i] === 'done' ? 'Done' : LOOP_STATE[i] === 'now' ? 'Now' : `Step ${i + 1}`}</div>
              <div className="loop-step-name">{s}</div>
            </li>
          ))}
        </ol>
      </Card>

      <div className="grid-12 stagger">
        {/* Focus area */}
        <Card accent glow className="span-7">
          <CardHead eyebrow="This week’s focus" title="Losing the ball under pressure" sub="Detected across your last 3 matches" right={<PreviewBadge />} />
          <div className="row gap-8 wrap" style={{ alignItems: 'center' }}>
            <Ring value={(last?.value ?? 0) / 100} size={148} stroke={12} label={`Retention under pressure ${last?.value ?? 0}%`}>
              <div>
                <div className="stat-value" style={{ fontSize: 36 }}><CountUp value={last?.value ?? 0} suffix="%" /></div>
                <div className="subtle xs">retained</div>
              </div>
            </Ring>
            <div className="stack gap-4 grow" style={{ minWidth: 220 }}>
              <p className="muted small">When 2 or more opponents are within 4 m as you receive, you keep the ball <strong style={{ color: 'var(--text)' }}>{last?.value ?? '–'}%</strong> of the time. Most losses happen within 2 seconds of the first touch.</p>
              <div className="row gap-3 wrap">
                {last && prev && <Delta value={last.value - prev.value} unit=" pts vs last match" />}
                <span className="subtle xs">likely range {last?.low}–{last?.high}%</span>
              </div>
              <div className="row gap-2 wrap">
                <ButtonLink to="/app/matches/m-0821/moments/km-12" variant="primary" size="sm" icon="compare">See how a pro handled it</ButtonLink>
                <ButtonLink to="/app/progress" variant="ghost" size="sm" iconRight="arrowRight">Trend</ButtonLink>
              </div>
            </div>
          </div>
        </Card>

        {/* Mini replay */}
        <Card className="span-5" flush>
          <div style={{ padding: '20px 20px 0' }}>
            <CardHead title="Key moment · 12′" sub="vs Riverside FC U18 · 2D reconstruction" right={<DemoBadge label="Demo" />} />
          </div>
          <div style={{ padding: '0 12px 12px' }}>
            {moment.data ? (
              <Link to="/app/matches/m-0821/moments/km-12" aria-label="Open key moment">
                <ReplayPitch clip={moment.data.clip} t={clock.t} label={<span className="badge badge-coral badge-dot">Lost under pressure</span>} />
              </Link>
            ) : <div className="skeleton" style={{ aspectRatio: '111 / 74', borderRadius: 14 }} />}
          </div>
        </Card>
      </div>

      {/* Stats */}
      <div className="stat-grid stagger">
        {[
          { label: 'Retention under pressure', value: last?.value ?? 0, suffix: '%', delta: last && prev ? last.value - prev.value : 0, good: 'up' as const, spark: retention?.points.map((p) => p.value) ?? [0, 1] },
          { label: 'Losses under pressure / 90', value: metrics.data?.[1].points.at(-1)?.value ?? 0, decimals: 1, delta: -0.4, good: 'down' as const, spark: metrics.data?.[1].points.map((p) => p.value) ?? [0, 1], color: 'var(--coral)' },
          { label: 'Time on ball under pressure', value: metrics.data?.[2].points.at(-1)?.value ?? 0, decimals: 1, suffix: 's', delta: -0.1, good: 'down' as const, spark: metrics.data?.[2].points.map((p) => p.value) ?? [0, 1], color: 'var(--sky)' },
          { label: 'Drills completed this week', value: done, suffix: ` / ${total}`, delta: 0, good: 'up' as const, spark: [1, 2, 2, 3, done], color: 'var(--mint)' },
        ].map((s) => (
          <Card key={s.label} glow>
            <div className="stat-label">{s.label}</div>
            <div className="row between" style={{ marginTop: 12, alignItems: 'flex-end', gap: 8 }}>
              <div className="stat-value"><CountUp value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix ?? ''} /></div>
              <Sparkline values={s.spark} color={s.color} width={84} height={30} />
            </div>
            <div style={{ marginTop: 12 }}>{s.delta !== 0 ? <Delta value={s.delta} goodWhen={s.good} decimals={s.decimals ?? 0} unit={s.suffix === '%' ? ' pts' : ''} /> : <span className="delta delta-flat">On track</span>}</div>
          </Card>
        ))}
      </div>

      <div className="grid-12 stagger">
        {/* Today's training */}
        <Card className="span-5">
          <CardHead eyebrow="Today · Thursday" title="Training session" sub={week.data?.headline} right={<ButtonLink to="/app/training" variant="ghost" size="sm" iconRight="arrowRight">Plan</ButtonLink>} />
          <ul className="stack gap-3">
            {today?.drills.map((id) => DEMO_DRILLS.find((d) => d.id === id)!).map((d) => (
              <li key={d.id}>
                <Link to="/app/training" className="moment moment-compact">
                  <span className="standard-icon" style={{ width: 44, height: 44 }}><Icon name={d.category === 'Press resistance' ? 'shield' : d.category === 'First touch' ? 'ball' : 'eye'} /></span>
                  <span style={{ minWidth: 0 }}>
                    <span style={{ display: 'block', fontWeight: 600 }}>{d.name}</span>
                    <span className="subtle xs">{d.category} · {d.durationMin} min · {d.players}</span>
                  </span>
                  <Icon name="chevronRight" size={18} style={{ color: 'var(--text-3)' }} />
                </Link>
              </li>
            )) ?? <SkeletonCard lines={2} />}
          </ul>
        </Card>

        {/* Trend */}
        <Card className="span-7">
          <CardHead title="Retention under pressure" sub="Last 6 matches, with likely range" right={<><DemoBadge label="Demo" /><ButtonLink to="/app/progress" variant="ghost" size="sm" iconRight="arrowRight">Details</ButtonLink></>} />
          {retention ? <LineChart points={retention.points} unit="%" ariaLabel="Retention under pressure over the last 6 matches" height={200} /> : <div className="skeleton" style={{ height: 200 }} />}
        </Card>
      </div>

      {/* Matches */}
      <section className="section" style={{ marginTop: 'var(--s-4)' }}>
        <div className="section-head">
          <div><h2 className="h3">Recent matches</h2><p className="subtle small">Analysed footage and anything still processing</p></div>
          <ButtonLink to="/app/matches" variant="ghost" size="sm" iconRight="arrowRight">All matches</ButtonLink>
        </div>
        {matches.loading ? (
          <div className="auto-grid">{[0, 1, 2].map((i) => <SkeletonCard key={i} chart lines={1} />)}</div>
        ) : (
          <div className="auto-grid stagger">
            {[...pending.slice(0, 1), ...analysed.slice(0, 2)].map((m) => <MatchCard key={m.id} m={m} />)}
          </div>
        )}
        {pending.some((m) => m.status === 'needs_tag') && (
          <Link to="/app/upload?step=tag" className="notice notice-preview" style={{ marginTop: 16 }}>
            <Icon name="target" /><div><strong>1 upload needs you.</strong> Tag yourself once in “Training: small-sided” so tracking knows which player is you. <span className="text-amber">Tag now →</span></div>
          </Link>
        )}
      </section>

      <div className="row gap-2 subtle xs" style={{ justifyContent: 'center', marginTop: 8 }}>
        <Badge>Phase 1 UI</Badge> All values on this screen are demonstration data.
      </div>
    </div>
  );
}
