import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '@/services';
import { useAsync } from '@/hooks/useAsync';
import { Card, CardHead } from '@/components/ui/Card';
import { Badge, DemoBadge, PreviewBadge } from '@/components/ui/Badge';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Segmented } from '@/components/ui/Segmented';
import { EmptyState, Notice } from '@/components/ui/Misc';
import { Skeleton } from '@/components/ui/Skeleton';
import { Ring } from '@/components/charts/MiniCharts';
import { ReplayControls, ReplayPitch, useReplayClock } from '@/components/pitch/ReplayPlayer';
import { useToast } from '@/components/ui/Toast';
import { DEMO_DRILLS } from '@/data/demo';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { FirstTouch } from '@/types/domain';

const touchLabel = (t: FirstTouch) =>
  t.direction === 'towards' ? 'Towards presser' : t.direction === 'back' ? 'Set back first time' : t.metres ? `Away, +${t.metres} m` : 'Away from presser';
/** Bar length for the first-touch row: towards the press is worst, away from it is best. */
const touchScore = (t: FirstTouch) => (t.direction === 'towards' ? 0.25 : t.direction === 'back' ? 0.75 : 0.9);

type Mode = 'side' | 'overlay';

export default function MomentCompare() {
  const { matchId = '', momentId = '' } = useParams();
  const { data: k, loading } = useAsync(() => api.getMoment(matchId, momentId), [matchId, momentId]);
  const [mode, setMode] = useState<Mode>('side');
  const [added, setAdded] = useState<string[]>([]);
  const clock = useReplayClock(6);
  const toast = useToast();
  useDocumentTitle(k ? `${k.minute}′ key moment` : 'Key moment');

  if (!loading && !k) return <EmptyState icon="compare" title="Moment not found" body="This moment doesn’t exist." action={<ButtonLink to={`/app/matches/${matchId}`} variant="outline">Back to match</ButtonLink>} />;
  const pc = k?.proComparison;
  const drills = DEMO_DRILLS.filter((d) => ['d1', 'd2', 'd4'].includes(d.id));

  // Every row comes from this moment and its reference. "better: 'pro'" highlights your value in coral.
  const rows = k && pc ? [
    { l: 'Time on ball', you: `${k.timeOnBallSec}s`, pro: `${pc.timeOnBallSec}s`, y: k.timeOnBallSec / 3, p: pc.timeOnBallSec / 3, better: k.timeOnBallSec > pc.timeOnBallSec + 0.2 ? 'pro' : 'same' },
    { l: 'First touch direction', you: touchLabel(k.firstTouch), pro: touchLabel(pc.firstTouch), y: touchScore(k.firstTouch), p: touchScore(pc.firstTouch), better: touchScore(k.firstTouch) < touchScore(pc.firstTouch) ? 'pro' : 'same' },
    { l: 'Pressers within 4 m', you: `${k.pressers}`, pro: `${pc.pressers}`, y: k.pressers / 3, p: pc.pressers / 3, better: 'same' },
    { l: 'Outcome', you: k.outcome === 'lost' ? 'Possession lost' : 'Retained', pro: pc.outcome, y: k.outcome === 'lost' ? 0.1 : 0.8, p: 0.95, better: k.outcome === 'lost' ? 'pro' : 'same' },
  ] : [];

  return (
    <div className="stack gap-6">
      <div className="row gap-2 subtle small rise"><Link to={`/app/matches/${matchId}`} className="row gap-1"><Icon name="chevronLeft" size={16} /> Match analysis</Link></div>

      <div className="page-head stagger" style={{ marginBottom: 0 }}>
        <div style={{ minWidth: 0 }}>
          <div className="row gap-2 wrap" style={{ marginBottom: 12 }}><Badge tone={k?.outcome === 'retained' ? 'mint' : 'coral'} dot>{k ? `${k.minute}′ · ${k.outcome}` : '…'}</Badge><PreviewBadge label="Pro comparison preview" /><DemoBadge /></div>
          <h1 className="h1" style={{ maxWidth: 760 }}>{k?.title ?? <Skeleton w={420} h={36} />}</h1>
          <p className="muted" style={{ marginTop: 10, maxWidth: 720 }}>{k?.description}</p>
        </div>
        <Segmented<Mode> label="Comparison view" value={mode} onChange={setMode} options={[{ value: 'side', label: 'Side by side' }, { value: 'overlay', label: 'Overlay' }]} />
      </div>

      {/* Replays */}
      <Card className="rise" style={{ padding: 'var(--s-4)' }}>
        {k && pc ? (
          <div className="stack gap-3">
            {mode === 'side' ? (
              <div className="compare-grid">
                <ReplayPitch clip={k.clip} t={clock.t} label={<><span className="badge badge-volt">You · #8</span><span className="badge">Your match</span></>} />
                <ReplayPitch clip={pc.clip} t={clock.t} label={<><span className="badge badge-sky">Pro reference</span><span className="badge">{Math.round(pc.similarity * 100)}% similar</span></>} />
              </div>
            ) : (
              <ReplayPitch clip={k.clip} ghost={pc.clip} t={clock.t} label={<><span className="badge badge-volt">You</span><span className="badge badge-sky">Pro (ghost)</span></>} />
            )}
            <ReplayControls clock={clock} marks={k.clip.annotations.map((a) => ({ at: a.at, tone: a.tone }))} />
            <div className="legend"><span><i style={{ background: 'var(--volt)' }} />You</span><span><i style={{ background: '#e9eef0' }} />Teammates</span><span><i style={{ background: 'var(--coral)' }} />Opponents</span><span><i style={{ background: 'var(--sky)' }} />Pro reference</span><span className="subtle">Attacking →</span></div>
          </div>
        ) : <Skeleton h={360} r={14} />}
      </Card>

      <div className="grid-12 stagger">
        <Card className="span-7">
          <CardHead title="You vs the reference" sub="Same situation, measured the same way" />
          {rows.map((r) => (
            <div key={r.l} className="metric-compare">
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 600, color: r.better === 'pro' ? 'var(--coral)' : 'var(--text)' }}>{r.you}</div>
                <div className="mc-bar" style={{ marginTop: 6, justifyContent: 'flex-end', transformOrigin: 'right' }}><span style={{ width: `${r.y * 100}%`, background: 'var(--volt)', transformOrigin: 'right' }} /></div>
              </div>
              <div className="eyebrow" style={{ textAlign: 'center', width: 'clamp(90px, 16vw, 150px)' }}>{r.l}</div>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--sky)' }}>{r.pro}</div>
                <div className="mc-bar" style={{ marginTop: 6 }}><span style={{ width: `${r.p * 100}%`, background: 'var(--sky)', transformOrigin: 'left' }} /></div>
              </div>
            </div>
          ))}
        </Card>

        <Card className="span-5" accent>
          <CardHead title="Match quality" sub={pc?.context} />
          <div className="row gap-5">
            <Ring value={pc?.similarity ?? 0} size={104} stroke={9} color="var(--sky)" label="Similarity score">
              <div><div className="stat-value" style={{ fontSize: 26 }}>{Math.round((pc?.similarity ?? 0) * 100)}</div><div className="subtle xs">similar</div></div>
            </Ring>
            <dl className="kv grow">
              <dt>Reference role</dt><dd>{pc?.proRole}</dd>
              <dt>Pressers</dt><dd>{k && pc ? `${k.pressers} vs ${pc.pressers}` : '–'}</dd>
              <dt>Pitch zone</dt><dd>{k?.zone ?? '–'}</dd>
              <dt>Detection confidence</dt><dd>{k ? Math.round(k.confidence * 100) : 0}%</dd>
            </dl>
          </div>
          <div style={{ marginTop: 16 }}><Notice kind="integration" title="Source">{pc?.source}. Pro moments are shown as 2D replays from open data, never as broadcast video.</Notice></div>
        </Card>
      </div>

      <div className="grid-12 stagger">
        <Card className="span-7">
          <CardHead title="What to take from it" sub="Three things the reference did differently" right={<PreviewBadge label="AI summary preview" />} />
          <ol className="stack gap-4">
            {pc?.takeaways.map((t, i) => (
              <li key={t.title} className="standard">
                <span className="standard-icon mono" style={{ fontWeight: 600 }}>{String(i + 1).padStart(2, '0')}</span>
                <div><div className="h4" style={{ fontSize: 16 }}>{t.title}</div><p className="muted small" style={{ marginTop: 4 }}>{t.detail}</p></div>
              </li>
            ))}
          </ol>
        </Card>
        <Card className="span-5">
          <CardHead title="Train it this week" sub="Drills from the coach library that target this" />
          <ul className="stack gap-3">
            {drills.map((d) => {
              const on = added.includes(d.id);
              return (
                <li key={d.id} className="row gap-3" style={{ padding: 12, borderRadius: 12, background: 'var(--surface-1)', border: '1px solid var(--line)' }}>
                  <div className="grow"><div style={{ fontWeight: 600, fontSize: 14 }}>{d.name}</div><div className="subtle xs">{d.category} · {d.durationMin} min</div></div>
                  <Button size="sm" variant={on ? 'secondary' : 'outline'} icon={on ? 'check' : 'plus'} aria-pressed={on}
                    onClick={() => { setAdded((a) => (on ? a.filter((x) => x !== d.id) : [...a, d.id])); if (!on) toast({ title: 'Added to this week (demo)', body: `${d.name}. Shown for this session only; saving connects in Phase 2.` }); }}>
                    {on ? 'Added' : 'Add'}
                  </Button>
                </li>
              );
            })}
          </ul>
          <ButtonLink to="/app/training" variant="ghost" iconRight="arrowRight" block style={{ marginTop: 12 }}>Open training plan</ButtonLink>
        </Card>
      </div>
    </div>
  );
}
