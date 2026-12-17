import { useMemo, useState } from 'react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { api } from '@/services';
import { useAsync } from '@/hooks/useAsync';
import { PageHead } from '@/components/shared/PageHead';
import { Card, CardHead } from '@/components/ui/Card';
import { DemoBadge, PreviewBadge, Badge } from '@/components/ui/Badge';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Drawer } from '@/components/ui/Overlay';
import { EmptyState, Notice } from '@/components/ui/Misc';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { Ring } from '@/components/charts/MiniCharts';
import { useToast } from '@/components/ui/Toast';
import type { Drill, TrainingDay } from '@/types/domain';

const TODAY = 'Thu';
const CAT_ICON = { 'Press resistance': 'shield', 'First touch': 'ball', Scanning: 'eye', Passing: 'arrowUpRight', Conditioning: 'zap' } as const;

export default function Training() {
  useDocumentTitle('Training plan');
  const week = useAsync(api.getTrainingWeek);
  const drills = useAsync(api.listDrills);
  const [day, setDay] = useState<TrainingDay['day']>(TODAY);
  const [open, setOpen] = useState<Drill | null>(null);
  const [completed, setCompleted] = useState<Record<string, string[]>>({});
  const toast = useToast();

  const days = useMemo(() => week.data?.days.map((d) => ({ ...d, completed: completed[d.day] ?? d.completed })) ?? [], [week.data, completed]);
  const sel = days.find((d) => d.day === day);
  const byId = (id: string) => drills.data?.find((d) => d.id === id);
  const done = days.reduce((a, d) => a + d.completed.length, 0);
  const total = days.reduce((a, d) => a + d.drills.length, 0) || 1;
  const minutes = days.reduce((a, d) => a + d.drills.reduce((m, id) => m + (byId(id)?.durationMin ?? 0), 0), 0);

  const toggle = (d: TrainingDay, id: string) => {
    const cur = d.completed.includes(id) ? d.completed.filter((x) => x !== id) : [...d.completed, id];
    setCompleted((c) => ({ ...c, [d.day]: cur }));
    if (!d.completed.includes(id)) toast({ title: 'Drill marked done', body: 'Demo only: progress isn’t saved yet.' });
  };

  return (
    <>
      <PageHead eyebrow="Week of 23 Nov" title="Training plan" sub={week.data?.headline} actions={<><PreviewBadge label="Plan generation preview" /><DemoBadge /></>} />

      <div className="grid-12">
        <div className="span-8 stack gap-5">
          <Card className="rise">
            <div className="week" role="group" aria-label="Days of the week">
              {days.map((d, i) => (
                <button key={d.day} type="button" className={`day ${d.day === TODAY ? 'today' : ''}`} aria-pressed={d.day === day} onClick={() => setDay(d.day)} style={{ animation: `np-rise 500ms var(--ease-out) ${i * 40}ms both` }}>
                  <span className="day-name">{d.day}</span>
                  <span className="day-num">{new Date(d.date + 'T12:00:00').getDate()}</span>
                  {d.type === 'session' ? <span className="day-dots">{d.drills.map((id) => <i key={id} className={d.completed.includes(id) ? 'on' : ''} />)}</span>
                    : <span className="xs" style={{ color: d.type === 'match' ? 'var(--volt)' : 'var(--text-3)', height: 6, lineHeight: '6px', fontSize: 9.5 }}>{d.type === 'match' ? 'MATCH' : 'REST'}</span>}
                </button>
              ))}
            </div>
          </Card>

          <div key={day} className="fade-in">
            {!sel || drills.loading ? <SkeletonCard lines={4} /> : sel.type === 'rest' ? (
              <EmptyState icon="clock" title="Rest day" body="Recovery is part of the plan. Light stretching or a walk is fine. No drills today." />
            ) : sel.type === 'match' ? (
              <EmptyState icon="ball" title="Match day" body="Play your game. Film it with the filming standard, then upload it to measure what changed this week."
                action={<ButtonLink to="/app/upload" variant="primary" icon="upload">Upload after the match</ButtonLink>} />
            ) : (
              <Card>
                <CardHead eyebrow={sel.day === TODAY ? 'Today' : sel.day} title={`${sel.drills.length} drills · ${sel.drills.reduce((m, id) => m + (byId(id)?.durationMin ?? 0), 0)} min`} sub="Tap a drill for the full instructions" />
                <ul className="stack gap-3 stagger">
                  {sel.drills.map((id) => {
                    const d = byId(id)!; const on = sel.completed.includes(id);
                    return (
                      <li key={id} className="moment drill" style={{ opacity: on ? 0.72 : 1 }}>
                        <button type="button" className="check" role="checkbox" aria-checked={on} aria-label={`Mark ${d.name} as done`} onClick={() => toggle(sel, id)}><Icon name="check" /></button>
                        <button type="button" style={{ textAlign: 'left', minWidth: 0 }} onClick={() => setOpen(d)}>
                          <span style={{ display: 'block', fontWeight: 600, textDecoration: on ? 'line-through' : 'none', textDecorationColor: 'var(--text-3)' }}>{d.name}</span>
                          <span className="row gap-3 subtle xs wrap" style={{ marginTop: 4 }}>
                            <span className="row gap-1"><Icon name={CAT_ICON[d.category]} size={13} />{d.category}</span>
                            <span>{d.durationMin} min</span><span>{d.players}</span>
                            <span className="intensity" aria-label={`Intensity ${d.intensity} of 3`}>{[1, 2, 3].map((n) => <i key={n} className={n <= d.intensity ? 'on' : ''} />)}</span>
                          </span>
                        </button>
                        <Button variant="ghost" size="sm" iconOnly icon="chevronRight" aria-label={`Open ${d.name}`} onClick={() => setOpen(d)} />
                      </li>
                    );
                  })}
                </ul>
              </Card>
            )}
          </div>
        </div>

        <aside className="span-4 stack gap-4 stagger">
          <Card accent>
            <CardHead eyebrow="This week" title="Plan progress" />
            <div className="row gap-5">
              <Ring value={done / total} size={110} stroke={10} label={`${done} of ${total} drills done`}>
                <div><div className="stat-value" style={{ fontSize: 28 }}>{done}<span className="subtle" style={{ fontSize: 16 }}>/{total}</span></div><div className="subtle xs">drills</div></div>
              </Ring>
              <dl className="kv grow"><dt>Sessions</dt><dd>4</dd><dt>Total time</dt><dd>{minutes} min</dd><dt>Focus</dt><dd>Press</dd></dl>
            </div>
          </Card>
          <Card>
            <CardHead title="Why this plan" />
            <p className="muted small">{week.data?.rationale}</p>
            <ButtonLink to="/app/matches/m-0821/moments/km-12" variant="ghost" size="sm" iconRight="arrowRight" style={{ marginTop: 12, paddingLeft: 0 }}>See the moment behind it</ButtonLink>
          </Card>
          <Notice kind="integration" title="How plans will be made">Drills come from a library written by coaches. The AI only picks and orders them based on your analysis. It doesn’t invent new drills.</Notice>
        </aside>
      </div>

      <section className="section">
        <div className="section-head"><div><h2 className="h3">Drill library</h2><p className="subtle small">Coach-curated drills for losing the ball under pressure</p></div><Badge>{drills.data?.length ?? 0} drills</Badge></div>
        <div className="auto-grid stagger">
          {drills.data?.map((d) => (
            <Card key={d.id} interactive tight onClick={() => setOpen(d)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setOpen(d)} aria-label={`Open drill ${d.name}`}>
              <div className="row between"><span className="standard-icon"><Icon name={CAT_ICON[d.category]} /></span><span className="intensity">{[1, 2, 3].map((n) => <i key={n} className={n <= d.intensity ? 'on' : ''} />)}</span></div>
              <div className="h4" style={{ marginTop: 14, fontSize: 16 }}>{d.name}</div>
              <p className="subtle small" style={{ marginTop: 6, minHeight: 42 }}>{d.objective}</p>
              <div className="row gap-2 wrap" style={{ marginTop: 12 }}><Badge>{d.category}</Badge><Badge>{d.durationMin} min</Badge></div>
            </Card>
          )) ?? [0, 1, 2].map((i) => <SkeletonCard key={i} />)}
        </div>
      </section>

      <Drawer open={!!open} onClose={() => setOpen(null)} title={open?.name ?? ''} eyebrow={open && <div className="row gap-2"><Badge tone="volt">{open.category}</Badge><Badge>{open.durationMin} min</Badge><Badge>{open.players}</Badge></div>}
        footer={<Button variant="primary" block icon="check" onClick={() => { if (open && sel?.drills.includes(open.id) && !sel.completed.includes(open.id)) toggle(sel, open.id); setOpen(null); }}>Done</Button>}>
        {open && (
          <div className="stack gap-6">
            <p className="muted">{open.objective}</p>
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Setup & steps</div>
              <ol className="stack gap-3">
                {open.steps.map((s, i) => <li key={i} className="row gap-3" style={{ alignItems: 'flex-start' }}><span className="mono text-volt" style={{ fontWeight: 600, minWidth: 22 }}>{String(i + 1).padStart(2, '0')}</span><span>{s}</span></li>)}
              </ol>
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Coaching points</div>
              <ul className="stack gap-2">{open.coachingPoints.map((c) => <li key={c} className="row gap-2"><Icon name="check" size={16} style={{ color: 'var(--mint)' }} />{c}</li>)}</ul>
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Equipment</div>
              <div className="row gap-2 wrap">{open.equipment.map((e) => <span key={e} className="chip">{e}</span>)}</div>
            </div>
            <p className="subtle xs">Source: {open.author}</p>
          </div>
        )}
      </Drawer>
    </>
  );
}
