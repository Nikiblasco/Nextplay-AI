import { api } from '@/services';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useAsync } from '@/hooks/useAsync';
import { Card, CardHead } from '@/components/ui/Card';
import { DemoBadge, Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CountUp } from '@/components/ui/Misc';
import { Radar } from '@/components/charts/MiniCharts';
import { Pitch, HeatLayer } from '@/components/pitch/Pitch';
import { Skeleton } from '@/components/ui/Skeleton';
import { DEMO_TOUCH_HEAT, SITUATIONS } from '@/data/demo';
import { fmtDate } from '@/lib/format';

export default function Profile() {
  useDocumentTitle('Profile');
  const { data: p } = useAsync(api.getPlayer);
  const radar = useAsync(api.getProfileRadar);
  const matches = useAsync(api.listMatches);
  const analysed = matches.data?.filter((m) => m.status === 'analysed') ?? [];
  const minutes = analysed.reduce((a, m) => a + m.minutesPlayed, 0);

  return (
    <div className="stack gap-5">
      <Card className="profile-hero rise" accent>
        <span className="profile-number" aria-hidden>{p?.shirtNumber ?? ''}</span>
        <span className="avatar avatar-xl">{p?.initials}</span>
        <div className="stack gap-2 grow" style={{ minWidth: 220, position: 'relative' }}>
          <div className="row gap-2 wrap"><Badge tone="volt">{p?.level ?? '…'}</Badge><DemoBadge label="Demo profile" /></div>
          <h1 className="h1">{p?.name ?? <Skeleton w={240} h={36} />}</h1>
          <p className="muted">{p ? `#${p.shirtNumber} · ${p.positionLabel} · ${p.foot}-footed · ${p.age} · ${p.team}` : ''}</p>
        </div>
        <Button variant="outline" icon="settings" disabled title="Editing connects in Phase 2">Edit profile</Button>
      </Card>

      <div className="stat-grid stagger">
        {[{ l: 'Matches analysed', v: analysed.length }, { l: 'Minutes tracked', v: minutes }, { l: 'Key moments reviewed', v: 14 }, { l: 'Drills completed', v: 28 }].map((s) => (
          <Card key={s.l} glow><div className="stat-label">{s.l}</div><div className="stat-value" style={{ marginTop: 12 }}><CountUp value={s.v} /></div></Card>
        ))}
      </div>

      <div className="grid-12 stagger">
        <Card className="span-6">
          <CardHead title="Player profile" sub="Scores out of 100, from the last 6 matches" right={<DemoBadge label="Demo" />} />
          {radar.data ? <Radar data={radar.data} compare={radar.data.map((d) => ({ axis: d.axis, value: Math.min(95, d.value + 12) }))} ariaLabel="Player profile radar" size={320} /> : <Skeleton h={300} />}
          <div className="legend" style={{ justifyContent: 'center', marginTop: 8 }}><span><i style={{ background: 'var(--volt)' }} />You</span><span><i style={{ background: 'var(--sky)' }} />Academy CM average (demo)</span></div>
        </Card>
        <Card className="span-6">
          <CardHead title="Where you play" sub="All tracked touches" right={<DemoBadge label="Demo" />} />
          <Pitch ariaLabel="Season touch map"><HeatLayer points={DEMO_TOUCH_HEAT} id="season" radius={7} /></Pitch>
          <dl className="kv" style={{ marginTop: 16 }}>
            <dt>Main zone</dt><dd>Central third, right of centre</dd>
            <dt>Member since</dt><dd>{p && fmtDate(p.joinedAt, { month: 'long', year: 'numeric' })}</dd>
          </dl>
        </Card>
      </div>

      <Card className="rise">
        <CardHead title="Situations" sub="What NextPlay looks for in your matches" />
        <div className="auto-grid">
          {SITUATIONS.map((s) => (
            <div key={s.type} className="row between gap-3" style={{ padding: 16, borderRadius: 14, border: '1px solid var(--line)', background: s.availability === 'mvp' ? 'var(--volt-soft)' : 'var(--surface-1)' }}>
              <div><div style={{ fontWeight: 600 }}>{s.label}</div><div className="subtle xs">{s.availability === 'mvp' ? 'Current focus' : 'Planned for later'}</div></div>
              <Badge tone={s.availability === 'mvp' ? 'volt' : 'neutral'}>{s.availability === 'mvp' ? 'Active' : 'Later'}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
