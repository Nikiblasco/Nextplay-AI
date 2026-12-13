import { Link } from 'react-router-dom';
import type { MatchSummary } from '@/types/domain';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { Pitch, HeatLayer } from '@/components/pitch/Pitch';
import { DEMO_TOUCH_HEAT } from '@/data/demo';
import { fmtDate, resultOf } from '@/lib/format';

const STATUS: Record<MatchSummary['status'], { label: string; tone: 'mint' | 'volt' | 'amber' | 'coral' | 'sky' }> = {
  analysed: { label: 'Analysed', tone: 'mint' },
  processing: { label: 'Processing', tone: 'volt' },
  queued: { label: 'Queued', tone: 'sky' },
  failed: { label: 'Failed', tone: 'coral' },
  needs_tag: { label: 'Tag yourself', tone: 'amber' },
};

export function matchHref(m: MatchSummary) {
  if (m.status === 'processing' || m.status === 'queued') return `/app/processing/${m.id}`;
  if (m.status === 'needs_tag') return '/app/upload?step=tag';
  return `/app/matches/${m.id}`;
}

export function MatchCard({ m }: { m: MatchSummary }) {
  const r = resultOf(m);
  const st = STATUS[m.status];
  const shifted = DEMO_TOUCH_HEAT.map(([x, y], i) => [x + ((m.thumbnailHue + i * 7) % 18) - 9, y + ((m.thumbnailHue + i * 3) % 14) - 7] as [number, number]);
  return (
    <Link to={matchHref(m)} aria-label={`${m.opponent}, ${fmtDate(m.date)}, ${st.label}`} style={{ display: 'block' }}>
      <Card interactive tight>
        <div className="match-thumb">
          <Pitch ariaLabel="Touch map thumbnail">{m.status === 'analysed' && <HeatLayer points={shifted} id={`h-${m.id}`} radius={4.5} />}</Pitch>
          <div className="match-thumb-overlay">
            <div className="row between">
              <Badge tone={st.tone} dot>{st.label}</Badge>
              <span className="badge">{m.competition}</span>
            </div>
            {m.status === 'processing' && <div className="row gap-2 small"><span className="spinner" /> Tracking players and ball…</div>}
          </div>
        </div>
        <div className="row between" style={{ marginTop: 14, gap: 12 }}>
          <div style={{ minWidth: 0 }}>
            <div className="subtle xs mono">{fmtDate(m.date)} · {m.venue}</div>
            <div className="h4" style={{ marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>vs {m.opponent}</div>
          </div>
          {m.competition !== 'Training' && <div className={`score result-${r}`} style={{ fontSize: 24 }}>{m.score.for}–{m.score.against}</div>}
        </div>
        {m.status === 'analysed' && (
          <div className="row gap-4 small subtle" style={{ marginTop: 12 }}>
            <span className="row gap-1"><Icon name="flag" size={14} /> {m.keyMoments} moments</span>
            <span className="row gap-1"><Icon name="alert" size={14} /> {m.lossesUnderPressure} losses</span>
            <span className="row gap-1" style={{ marginLeft: 'auto' }}><Icon name="clock" size={14} /> {m.minutesPlayed}′</span>
          </div>
        )}
      </Card>
    </Link>
  );
}
