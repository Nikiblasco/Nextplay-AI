import { Link, useParams } from 'react-router-dom';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { api } from '@/services';
import { useAsync } from '@/hooks/useAsync';
import { Card, CardHead } from '@/components/ui/Card';
import { DemoBadge, PreviewBadge, Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Notice, ProgressBar } from '@/components/ui/Misc';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { DetectionPreview } from '@/components/pitch/DetectionPreview';
import { fmtDate } from '@/lib/format';
import type { PipelineStage } from '@/types/domain';

const ICON: Record<PipelineStage, IconName> = { upload: 'cloud', tag: 'target', tracking: 'eye', events: 'flag', situations: 'alert', comparison: 'compare', plan: 'training' };

export default function Processing() {
  const { matchId = '' } = useParams();
  const match = useAsync(() => api.getMatch(matchId), [matchId]);
  useDocumentTitle(match.data ? `Processing vs ${match.data.opponent}` : 'Processing');
  const steps = useAsync(() => api.getPipeline(matchId), [matchId]);
  const done = steps.data?.filter((s) => s.state === 'done').length ?? 0;
  const total = steps.data?.length ?? 1;
  const active = steps.data?.find((s) => s.state === 'active');
  const overall = (done + (active?.progress ?? 0)) / total;

  return (
    <div className="stack gap-6">
      <div className="row gap-2 subtle small rise"><Link to="/app/matches" className="row gap-1"><Icon name="chevronLeft" size={16} /> Matches</Link></div>
      <div className="page-head stagger" style={{ marginBottom: 0 }}>
        <div>
          <div className="row gap-2" style={{ marginBottom: 12 }}><Badge tone="volt" dot>Processing</Badge><DemoBadge label="Demo state" /></div>
          <h1 className="h1">Analysing vs {match.data?.opponent ?? '…'}</h1>
          <p className="muted" style={{ marginTop: 8 }}>{match.data && fmtDate(match.data.date, { weekday: 'long', day: 'numeric', month: 'long' })} · usually ready in 20–40 minutes. You can close the app, we’ll notify you.</p>
        </div>
      </div>

      <div className="grid-12">
        <Card className="span-5 rise">
          <CardHead title="Pipeline" sub={`${Math.round(overall * 100)}% overall`} />
          <div style={{ marginBottom: 24 }}><ProgressBar value={overall} label="Overall progress" /></div>
          {steps.loading ? <SkeletonCard lines={5} /> : (
            <ol className="pipe stagger">
              {steps.data!.map((s) => (
                <li key={s.stage} className={`pipe-step ${s.state}`} aria-current={s.state === 'active' ? 'step' : undefined}>
                  <span className="pipe-node">{s.state === 'done' ? <Icon name="check" size={18} strokeWidth={2.6} /> : s.state === 'active' ? <span className="spinner" /> : <Icon name={ICON[s.stage]} size={18} />}</span>
                  <div style={{ paddingTop: 2 }}>
                    <div className="row gap-2 wrap" style={{ fontWeight: 600, color: s.state === 'waiting' ? 'var(--text-3)' : 'var(--text)' }}>{s.label}{s.state === 'active' && <span className="mono text-volt xs">{Math.round((s.progress ?? 0) * 100)}%</span>}</div>
                    <p className="subtle small">{s.detail}</p>
                    {s.state === 'active' && <div style={{ marginTop: 10 }}><ProgressBar value={s.progress ?? 0} label={s.label} /></div>}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </Card>

        <div className="span-7 stack gap-5 stagger">
          <Card flush>
            <div style={{ padding: '20px 20px 0' }}><CardHead title="Live tracking view" sub="What the worker sees while it tracks" right={<PreviewBadge />} /></div>
            <div style={{ padding: '0 12px 12px' }}><DetectionPreview /></div>
          </Card>
          <Notice kind="integration" title="Integration point">In Phase 2 this screen subscribes to the processing job (Supabase realtime) and the stages update live from the GPU worker. Today it shows a fixed demo state, so the progress doesn’t move.</Notice>
          <Card tight>
            <div className="row between wrap gap-3">
              <div className="row gap-3"><Icon name="bell" style={{ color: 'var(--volt)' }} /><span className="small">We’ll notify you when your analysis is ready.</span></div>
              <ButtonLink to="/app/matches/m-0821" variant="ghost" size="sm" iconRight="arrowRight">See a finished analysis</ButtonLink>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
