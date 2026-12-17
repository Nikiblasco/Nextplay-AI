import { useState } from 'react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { api } from '@/services';
import { useAsync } from '@/hooks/useAsync';
import { PageHead } from '@/components/shared/PageHead';
import { Card, CardHead } from '@/components/ui/Card';
import { DemoBadge } from '@/components/ui/Badge';
import { Segmented } from '@/components/ui/Segmented';
import { CountUp, Delta, Notice } from '@/components/ui/Misc';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { LineChart } from '@/components/charts/LineChart';
import { BarChart } from '@/components/charts/MiniCharts';
import { fmtDate } from '@/lib/format';

const COLORS: Record<string, string> = { retention: 'var(--volt)', losses90: 'var(--coral)', release: 'var(--sky)' };

export default function Progress() {
  useDocumentTitle('Progress');
  const { data } = useAsync(api.getMetrics);
  const [id, setId] = useState('retention');
  const s = data?.find((m) => m.id === id);
  const first = s?.points[0], last = s?.points.at(-1);
  const change = first && last ? last.value - first.value : 0;
  const dec = id === 'retention' ? 0 : 1;

  return (
    <>
      <PageHead eyebrow="Improve" title="Progress" sub="How your focus situation is changing across matches. Single matches are noisy, so look at the trend and the shaded likely range." actions={<DemoBadge />} />

      <div className="stat-grid stagger" style={{ marginBottom: 20 }}>
        {data ? data.map((m) => {
          const a = m.points[0].value, b = m.points.at(-1)!.value;
          const d = m.id === 'retention' ? 0 : 1;
          return (
            <Card key={m.id} interactive glow onClick={() => setId(m.id)} role="button" tabIndex={0} aria-pressed={id === m.id} onKeyDown={(e) => e.key === 'Enter' && setId(m.id)} style={id === m.id ? { borderColor: 'rgba(200,245,60,0.45)' } : undefined}>
              <div className="stat-label">{m.name}</div>
              <div className="stat-value" style={{ marginTop: 12, color: COLORS[m.id] }}><CountUp value={b} decimals={d} suffix={m.unit} /></div>
              <div className="row gap-2" style={{ marginTop: 10 }}><Delta value={b - a} decimals={d} unit={m.unit === '%' ? ' pts' : m.unit} goodWhen={m.higherIsBetter ? 'up' : 'down'} /><span className="subtle xs">over 6 matches</span></div>
            </Card>
          );
        }) : [0, 1, 2].map((i) => <SkeletonCard key={i} lines={1} />)}
        <Card>
          <div className="stat-label">Confidence in the trend</div>
          <div className="stat-value" style={{ marginTop: 12, fontSize: 28 }}>Moderate</div>
          <p className="subtle xs" style={{ marginTop: 10 }}>6 matches analysed. 10+ gives a clearer picture.</p>
        </Card>
      </div>

      <Card className="rise">
        <CardHead title={s?.name ?? 'Trend'} sub={first && last ? `${fmtDate(first.date)} – ${fmtDate(last.date)} · ${change >= 0 ? '+' : ''}${change.toFixed(dec)}${s?.unit === '%' ? ' pts' : s?.unit}` : ''}
          right={data && <Segmented label="Metric" value={id} onChange={setId} options={data.map((m) => ({ value: m.id, label: m.id === 'retention' ? 'Retention' : m.id === 'losses90' ? 'Losses / 90' : 'Time on ball' }))} />} />
        {s ? <div key={id} className="fade-in"><LineChart points={s.points} color={COLORS[id]} unit={s.unit} decimals={dec} ariaLabel={`${s.name} over 6 matches`} height={260} /></div> : <SkeletonCard chart />}
        <div className="legend" style={{ marginTop: 12 }}><span><i style={{ background: COLORS[id] }} />Measured value</span><span><i style={{ background: 'transparent', border: `1px dashed ${COLORS[id]}` }} />Likely range</span></div>
      </Card>

      <div className="grid-12 section stagger" style={{ marginTop: 20 }}>
        <Card className="span-7">
          <CardHead title="Match by match" sub="Retention under pressure" />
          <div className="scroll-x">
            <table className="table" style={{ minWidth: 460 }}>
              <thead><tr><th>Match</th><th>Date</th><th>Retention</th><th>Likely range</th><th>Change</th></tr></thead>
              <tbody>
                {data?.[0].points.slice().reverse().map((p, i, arr) => (
                  <tr key={p.label}><td style={{ fontWeight: 600 }}>{p.label}</td><td className="mono subtle">{fmtDate(p.date)}</td><td className="tabular">{p.value}%</td><td className="tabular subtle">{p.low}–{p.high}%</td>
                    <td>{arr[i + 1] ? <Delta value={p.value - arr[i + 1].value} unit=" pts" /> : <span className="subtle">–</span>}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card className="span-5">
          <CardHead title="Drills completed per week" sub="Last 6 weeks" right={<DemoBadge label="Demo" />} />
          <BarChart ariaLabel="Drills completed per week" highlight={5} data={[{ label: 'W43', value: 3 }, { label: 'W44', value: 5 }, { label: 'W45', value: 4 }, { label: 'W46', value: 7 }, { label: 'W47', value: 6 }, { label: 'W48', value: 3 }]} />
        </Card>
      </div>

      <div style={{ marginTop: 20 }}>
        <Notice title="Reading this honestly">One match can swing a lot because of the opponent, the pitch or how many times you were pressed. NextPlay shows a likely range for every value and only calls something an improvement when the trend holds across several matches.</Notice>
      </div>
    </>
  );
}
