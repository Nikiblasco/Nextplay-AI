import { useMemo, useState } from 'react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Link } from 'react-router-dom';
import { api } from '@/services';
import { useAsync } from '@/hooks/useAsync';
import { PageHead } from '@/components/shared/PageHead';
import { MatchCard, matchHref } from '@/components/shared/MatchCard';
import { ButtonLink, Button } from '@/components/ui/Button';
import { DemoBadge, Badge } from '@/components/ui/Badge';
import { Segmented } from '@/components/ui/Segmented';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/Misc';
import { Card } from '@/components/ui/Card';
import { fmtDate, resultOf } from '@/lib/format';

type Filter = 'all' | 'analysed' | 'pending' | 'league' | 'cup';
const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' }, { value: 'analysed', label: 'Analysed' }, { value: 'pending', label: 'In progress' }, { value: 'league', label: 'League' }, { value: 'cup', label: 'Cup' },
];

export default function Matches() {
  useDocumentTitle('Matches');
  const { data, loading } = useAsync(api.listMatches);
  const [filter, setFilter] = useState<Filter>('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [q, setQ] = useState('');

  const list = useMemo(() => (data ?? []).filter((m) => {
    if (q && !m.opponent.toLowerCase().includes(q.toLowerCase())) return false;
    if (filter === 'analysed') return m.status === 'analysed';
    if (filter === 'pending') return m.status !== 'analysed';
    if (filter === 'league') return m.competition === 'Academy League';
    if (filter === 'cup') return m.competition === 'County Cup';
    return true;
  }).sort((a, b) => b.date.localeCompare(a.date)), [data, filter, q]);

  return (
    <>
      <PageHead eyebrow="Library" title="Matches" sub="Every match and training session you’ve uploaded. Open one to see the analysis, key moments and 2D replays."
        actions={<><DemoBadge /><ButtonLink to="/app/upload" variant="primary" icon="upload">Upload footage</ButtonLink></>} />

      <div className="row between wrap gap-3 rise" style={{ marginBottom: 20 }}>
        <div className="row gap-2 wrap">
          {FILTERS.map((f) => <button key={f.value} type="button" className="chip" aria-pressed={filter === f.value} onClick={() => setFilter(f.value)}>{f.label}</button>)}
        </div>
        <div className="row gap-2" style={{ flex: '1 1 260px', justifyContent: 'flex-end' }}>
          <input className="input" style={{ height: 40, maxWidth: 260 }} placeholder="Search opponent…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search matches by opponent" />
          <Segmented label="View" value={view} onChange={setView} options={[{ value: 'grid', label: 'Grid' }, { value: 'list', label: 'List' }]} />
        </div>
      </div>

      {loading ? (
        <div className="auto-grid">{Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} chart lines={1} />)}</div>
      ) : list.length === 0 ? (
        <EmptyState icon="search" title="No matches here" body={q ? `Nothing matches “${q}”. Try another opponent name.` : 'No matches fit this filter yet. Upload footage to start your first analysis.'}
          action={<Button variant="outline" onClick={() => { setFilter('all'); setQ(''); }}>Clear filters</Button>} />
      ) : view === 'grid' ? (
        <div className="auto-grid stagger" key={filter + q}>{list.map((m) => <MatchCard key={m.id} m={m} />)}</div>
      ) : (
        <Card flush className="rise">
          <div className="scroll-x">
            <table className="table" style={{ minWidth: 680 }}>
              <thead><tr><th style={{ paddingTop: 16 }}>Date</th><th style={{ paddingTop: 16 }}>Opponent</th><th style={{ paddingTop: 16 }}>Result</th><th style={{ paddingTop: 16 }}>Minutes</th><th style={{ paddingTop: 16 }}>Losses u/p</th><th style={{ paddingTop: 16 }}>Status</th></tr></thead>
              <tbody className="stagger">
                {list.map((m) => (
                  <tr key={m.id}>
                    <td className="mono subtle">{fmtDate(m.date)}</td>
                    <td><Link to={matchHref(m)} style={{ fontWeight: 600 }}>{m.opponent}</Link><div className="subtle xs">{m.competition} · {m.venue}</div></td>
                    <td className={`score result-${resultOf(m)}`} style={{ fontSize: 16 }}>{m.competition === 'Training' ? '–' : `${m.score.for}–${m.score.against}`}</td>
                    <td className="tabular">{m.minutesPlayed}′</td>
                    <td className="tabular">{m.status === 'analysed' ? m.lossesUnderPressure : '–'}</td>
                    <td><Badge tone={m.status === 'analysed' ? 'mint' : m.status === 'needs_tag' ? 'amber' : 'volt'} dot>{m.status === 'analysed' ? 'Analysed' : m.status === 'needs_tag' ? 'Tag yourself' : 'Processing'}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </>
  );
}
