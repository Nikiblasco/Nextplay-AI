import { useEffect, useRef, useState, type DragEvent, type MouseEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHead } from '@/components/shared/PageHead';
import { Card, CardHead } from '@/components/ui/Card';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Overlay';
import { Notice } from '@/components/ui/Misc';
import { uploadFootage } from '@/services';
import { DEMO_TODAY } from '@/data/demo';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

type Step = 'file' | 'details' | 'tag' | 'review';
const STEPS: { id: Step; label: string }[] = [{ id: 'file', label: 'Footage' }, { id: 'details', label: 'Match details' }, { id: 'tag', label: 'Tag yourself' }, { id: 'review', label: 'Review' }];

const STANDARD: { icon: IconName; title: string; body: string }[] = [
  { icon: 'tripod', title: 'Use a tripod', body: 'Keep the camera still. Handheld footage breaks tracking.' },
  { icon: 'arrowUp', title: 'Film from height', body: 'At least 3 m up: a stand, balcony or pole mount.' },
  { icon: 'fullscreen', title: 'Wide shot, whole pitch', body: 'Don’t zoom or follow the ball. Keep both halves in frame.' },
  { icon: 'camera', title: '1080p recommended', body: '720p works too. Landscape, 25–60 fps. Phone cameras are fine.' },
];

const MAX_GB = 4;

export default function Upload() {
  const [params] = useSearchParams();
  const [step, setStep] = useState<Step>(params.get('step') === 'tag' ? 'tag' : 'file');
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [over, setOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tag, setTag] = useState<{ x: number; y: number } | null>(null);
  const [details, setDetails] = useState({ opponent: '', date: DEMO_TODAY, competition: 'Academy League', shirt: '8', kit: 'Dark' });
  const [modal, setModal] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useDocumentTitle('Upload footage');

  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  const choose = (f?: File | null) => {
    if (!f) return;
    if (!f.type.startsWith('video/')) { setError('That file isn’t a video. Choose an MP4, MOV or WebM file.'); return; }
    if (f.size > MAX_GB * 1024 ** 3) { setError(`That file is over ${MAX_GB} GB. Trim it or export at 1080p.`); return; }
    setError(null); setFile(f); setTag(null);
    if (url) URL.revokeObjectURL(url);
    setUrl(URL.createObjectURL(f)); // Local preview only: the file never leaves this device.
  };
  const onDrop = (e: DragEvent) => { e.preventDefault(); setOver(false); choose(e.dataTransfer.files?.[0]); };
  const onTag = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTag({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  const idx = STEPS.findIndex((s) => s.id === step);
  const canNext = step === 'file' ? !!file : step === 'details' ? details.opponent.trim().length > 1 : step === 'tag' ? !!tag : true;

  return (
    <>
      <PageHead eyebrow="New analysis" title="Upload footage" sub="Add a match or training session. You’ll tag yourself once so tracking follows the right player." />

      <div className="grid-12">
        <div className="span-8 stack gap-5">
          {/* Stepper */}
          <ol className="row gap-2 wrap rise" aria-label="Upload steps">
            {STEPS.map((s, i) => (
              <li key={s.id} className="row gap-2" aria-current={s.id === step ? 'step' : undefined}>
                <span className="row gap-2 small" style={{ padding: '6px 12px 6px 6px', borderRadius: 99, background: i === idx ? 'var(--volt-soft)' : 'var(--surface-1)', border: `1px solid ${i === idx ? 'rgba(200,245,60,0.35)' : 'var(--line)'}`, color: i <= idx ? 'var(--text)' : 'var(--text-3)', transition: 'all 300ms var(--ease-out)' }}>
                  <span style={{ width: 22, height: 22, borderRadius: 99, display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 700, background: i < idx ? 'var(--volt)' : i === idx ? 'transparent' : 'var(--surface-2)', color: i < idx ? '#0a0d05' : 'inherit', border: i === idx ? '1.5px solid var(--volt)' : 0 }}>
                    {i < idx ? <Icon name="check" size={12} strokeWidth={3} /> : i + 1}
                  </span>
                  {s.label}
                </span>
                {i < STEPS.length - 1 && <span style={{ width: 16, height: 1, background: 'var(--line-strong)' }} />}
              </li>
            ))}
          </ol>

          <div key={step} className="fade-in">
            {step === 'file' && (
              <Card>
                <div className={`dropzone ${over ? 'is-over' : ''}`} role="button" tabIndex={0} aria-label="Choose a video file or drop it here"
                  onClick={() => input.current?.click()} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && input.current?.click()}
                  onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={onDrop}>
                  <div className="dropzone-icon"><Icon name="upload" /></div>
                  {file ? (
                    <><div className="h4">{file.name}</div><p className="subtle small">{(file.size / 1024 ** 2).toFixed(0)} MB · {file.type || 'video'} · ready to preview</p><Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); input.current?.click(); }}>Choose another</Button></>
                  ) : (
                    <><div className="h4">Drop your match video here</div><p className="subtle small">or <span className="text-volt">browse files</span> · MP4, MOV or WebM up to {MAX_GB} GB</p></>
                  )}
                  <input ref={input} type="file" accept="video/*" hidden onChange={(e) => choose(e.target.files?.[0])} />
                </div>
                {error && <p role="alert" className="text-coral small" style={{ marginTop: 12 }}>{error}</p>}
                {url && <video src={url} controls muted playsInline style={{ width: '100%', marginTop: 16, borderRadius: 14, background: '#000', maxHeight: 320 }} />}
                <p className="subtle xs" style={{ marginTop: 12 }}><Icon name="lock" size={12} style={{ display: 'inline', verticalAlign: -2 }} /> The preview plays from your device. Nothing is uploaded yet.</p>
              </Card>
            )}

            {step === 'details' && (
              <Card>
                <CardHead title="Match details" sub="Helps match your footage with the right team and opponent" />
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                  <label className="field"><span className="label">Opponent</span><input className="input" placeholder="e.g. Riverside FC U18" value={details.opponent} onChange={(e) => setDetails({ ...details, opponent: e.target.value })} autoFocus /></label>
                  <label className="field"><span className="label">Date</span><input className="input" type="date" value={details.date} onChange={(e) => setDetails({ ...details, date: e.target.value })} /></label>
                  <label className="field"><span className="label">Competition</span><select className="select" value={details.competition} onChange={(e) => setDetails({ ...details, competition: e.target.value })}><option>Academy League</option><option>County Cup</option><option>Friendly</option><option>Training</option></select></label>
                  <label className="field"><span className="label">Your shirt number</span><input className="input" inputMode="numeric" value={details.shirt} onChange={(e) => setDetails({ ...details, shirt: e.target.value.replace(/\D/g, '').slice(0, 2) })} /></label>
                  <label className="field"><span className="label">Your kit colour</span><select className="select" value={details.kit} onChange={(e) => setDetails({ ...details, kit: e.target.value })}><option>Dark</option><option>Light</option><option>Bright / bib</option></select><span className="hint">Helps tell the two teams apart.</span></label>
                </div>
              </Card>
            )}

            {step === 'tag' && (
              <Card>
                <CardHead title="Tag yourself once" sub="Pause on a clear frame and click on yourself. Tracking follows you from there." right={<Badge tone="amber">Needed for tracking</Badge>} />
                {url ? (
                  <div className="tag-stage" onClick={onTag} role="button" tabIndex={0} aria-label="Click on yourself in the video frame">
                    <video src={url} muted playsInline controls={false} preload="metadata" onLoadedMetadata={(e) => { e.currentTarget.currentTime = Math.min(5, e.currentTarget.duration / 3); }} />
                    {tag && <span className="tag-marker" style={{ left: `${tag.x}%`, top: `${tag.y}%` }} />}
                  </div>
                ) : (
                  <div className="tag-stage" onClick={onTag} role="button" tabIndex={0} aria-label="Click on yourself in the example frame" style={{ aspectRatio: '16/9', background: 'radial-gradient(ellipse at 50% 20%, #17301f, #07110b)' }}>
                    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }} className="subtle small">Example frame (choose a video in step 1 to tag on your own footage)</div>
                    {[[22, 60], [35, 48], [48, 66], [55, 44], [64, 58], [72, 50], [40, 72], [80, 64]].map(([x, y], i) => <span key={i} style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, width: 10, height: 22, borderRadius: 5, background: i % 2 ? '#ff6a55' : '#e9eef0', opacity: 0.8 }} />)}
                    {tag && <span className="tag-marker" style={{ left: `${tag.x}%`, top: `${tag.y}%` }} />}
                  </div>
                )}
                <p className="subtle small" style={{ marginTop: 12 }}>{tag ? 'Tagged. You can click again to move it.' : 'Click on yourself in the frame.'}</p>
              </Card>
            )}

            {step === 'review' && (
              <Card>
                <CardHead title="Ready to analyse" sub="Check everything before you start" />
                <dl className="kv" style={{ marginBottom: 20 }}>
                  <dt>File</dt><dd>{file?.name ?? 'Not chosen'}</dd>
                  <dt>Opponent</dt><dd>{details.opponent || '–'}</dd>
                  <dt>Date</dt><dd>{details.date}</dd>
                  <dt>Competition</dt><dd>{details.competition}</dd>
                  <dt>You</dt><dd>#{details.shirt} · {details.kit} kit · {tag ? 'tagged' : 'not tagged'}</dd>
                </dl>
                <Notice kind="integration" title="Not connected yet">Uploading to secure storage and running the analysis connect in Phase 2. For now this screen shows the flow only, and nothing leaves your device.</Notice>
              </Card>
            )}
          </div>

          <div className="row between gap-3">
            <Button variant="ghost" icon="chevronLeft" disabled={idx === 0} onClick={() => setStep(STEPS[idx - 1].id)}>Back</Button>
            {step !== 'review' ? (
              <Button variant="primary" iconRight="arrowRight" disabled={!canNext} onClick={() => setStep(STEPS[idx + 1].id)}>Continue</Button>
            ) : (
              <Button variant="primary" icon="sparkle" onClick={() => setModal(true)}>Start analysis</Button>
            )}
          </div>
        </div>

        <aside className="span-4 stack gap-4 stagger">
          <Card>
            <CardHead eyebrow="Filming standard" title="Get footage the AI can read" />
            <ul className="stack gap-4">
              {STANDARD.map((s) => (
                <li key={s.title} className="standard">
                  <span className="standard-icon"><Icon name={s.icon} /></span>
                  <div><div style={{ fontWeight: 600, fontSize: 14 }}>{s.title}</div><p className="subtle small" style={{ marginTop: 2 }}>{s.body}</p></div>
                </li>
              ))}
            </ul>
          </Card>
          <Card tight>
            <div className="row gap-3"><Icon name="shield" style={{ color: 'var(--mint)' }} /><div className="small"><strong>Privacy.</strong> <span className="muted">Footage of players under 18 needs consent from a parent or the club. You’ll confirm this before the first upload.</span></div></div>
          </Card>
        </aside>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Analysis connects in Phase 2" eyebrow={<Badge tone="sky">Integration point</Badge>}
        footer={<><Button variant="ghost" onClick={() => setModal(false)}>Close</Button><ButtonLink to="/app/processing/m-0822" variant="primary" iconRight="arrowRight">See the processing screen (demo)</ButtonLink></>}>
        <p className="muted">When the backend is connected, this button will:</p>
        <ol className="stack gap-2 small" style={{ marginTop: 12, listStyle: 'decimal', paddingLeft: 20, color: 'var(--text-2)' }}>
          <li>Upload the video securely to storage, with a progress bar.</li>
          <li>Queue a tracking job on the GPU worker.</li>
          <li>Show live progress on the processing screen.</li>
          <li>Notify you when the analysis is ready.</li>
        </ol>
        <p className="subtle xs" style={{ marginTop: 16 }}>Upload handler: {uploadFootage ? 'connected' : 'not connected (src/services/index.ts → uploadFootage)'}.</p>
      </Modal>
    </>
  );
}
