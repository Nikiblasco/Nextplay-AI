import { useState } from 'react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Logo, Notice } from '@/components/ui/Misc';
import { Pitch } from '@/components/pitch/Pitch';
import type { Position } from '@/types/domain';

const ROLES: { id: string; icon: IconName; title: string; body: string }[] = [
  { id: 'player', icon: 'user', title: 'Player', body: 'I want to analyse my own matches and improve.' },
  { id: 'coach', icon: 'whistle', title: 'Coach', body: 'I want to follow a group of players.' },
  { id: 'academy', icon: 'shield', title: 'Academy or club', body: 'I want NextPlay for a whole squad.' },
];
const POS: { id: Position; label: string; x: number; y: number }[] = [
  { id: 'GK', label: 'GK', x: 6, y: 34 }, { id: 'CB', label: 'CB', x: 22, y: 34 }, { id: 'FB', label: 'FB', x: 28, y: 10 }, { id: 'CDM', label: 'CDM', x: 40, y: 34 },
  { id: 'CM', label: 'CM', x: 54, y: 34 }, { id: 'CAM', label: 'CAM', x: 68, y: 34 }, { id: 'W', label: 'W', x: 78, y: 10 }, { id: 'ST', label: 'ST', x: 88, y: 34 },
];
const FILMING: { icon: IconName; title: string; body: string }[] = [
  { icon: 'tripod', title: 'Tripod, always', body: 'A still camera is the single biggest factor for good tracking.' },
  { icon: 'arrowUp', title: 'Raised, 3 m or more', body: 'Film from a stand, balcony or a telescopic pole.' },
  { icon: 'fullscreen', title: 'Wide, whole pitch', body: 'No zoom, no panning to follow the ball.' },
  { icon: 'camera', title: '1080p recommended', body: '720p works too. Film in landscape: any modern phone works. Keep it charged for 90 minutes.' },
];

export default function Onboarding() {
  useDocumentTitle('Get started');
  const [step, setStep] = useState(0);
  const [role, setRole] = useState('player');
  const [pos, setPos] = useState<Position>('CM');
  const [consent, setConsent] = useState(false);
  const nav = useNavigate();
  const total = 4;
  const canNext = step !== 3 || consent;

  return (
    <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: 'var(--grad-hero), var(--bg)' }}>
      <header className="row between" style={{ padding: 'calc(20px + var(--safe-top)) 24px 20px' }}>
        <Link to="/"><Logo /></Link>
        <Link to="/app" className="subtle small">Skip to demo</Link>
      </header>
      <main style={{ flex: 1, display: 'grid', placeItems: 'start center', padding: '24px 16px calc(48px + var(--safe-bottom))' }}>
        <div className="stack gap-6" style={{ width: 'min(680px, 100%)' }}>
          <div className="steps" aria-label={`Step ${step + 1} of ${total}`}>{Array.from({ length: total }).map((_, i) => <i key={i} className={i <= step ? 'on' : ''} />)}</div>

          <div key={step} className="stack gap-6 stagger">
            {step === 0 && <>
              <div><div className="eyebrow">Step 1 of 4</div><h1 className="h1" style={{ marginTop: 10 }}>Who is NextPlay for?</h1><p className="muted" style={{ marginTop: 8 }}>We’ll tailor the app to how you’ll use it.</p></div>
              <div className="stack gap-3" role="radiogroup" aria-label="Your role">
                {ROLES.map((r) => (
                  <button key={r.id} type="button" role="radio" aria-checked={role === r.id} className="choice" onClick={() => setRole(r.id)}>
                    <span className="choice-icon"><Icon name={r.icon} /></span>
                    <span><span className="h4" style={{ display: 'block' }}>{r.title}</span><span className="subtle small">{r.body}</span></span>
                    {role === r.id && <Icon name="check" style={{ marginLeft: 'auto', color: 'var(--volt)' }} />}
                  </button>
                ))}
              </div>
            </>}

            {step === 1 && <>
              <div><div className="eyebrow">Step 2 of 4</div><h1 className="h1" style={{ marginTop: 10 }}>Where do you play?</h1><p className="muted" style={{ marginTop: 8 }}>Tap your main position. This decides which pro moments you’re compared with.</p></div>
              <Card flush style={{ padding: 10 }}>
                <Pitch ariaLabel="Choose your position">
                  {POS.map((p) => (
                    <g key={p.id} role="radio" aria-checked={pos === p.id} aria-label={p.label} tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => setPos(p.id)} onKeyDown={(e) => e.key === 'Enter' && setPos(p.id)}>
                      {pos === p.id && <circle cx={p.x} cy={p.y} r={6} fill="rgba(200,245,60,0.12)" className="np-ent-ring" stroke="#c8f53c" />}
                      <circle cx={p.x} cy={p.y} r={4} fill={pos === p.id ? '#c8f53c' : 'rgba(255,255,255,0.08)'} stroke={pos === p.id ? '#c8f53c' : 'rgba(255,255,255,0.35)'} strokeWidth={0.3} style={{ transition: 'all 300ms' }} />
                      <text x={p.x} y={p.y + 0.9} textAnchor="middle" fontSize={2.4} fontWeight={700} fill={pos === p.id ? '#0a0d05' : '#eef2ef'} style={{ fontFamily: 'var(--font-display)', pointerEvents: 'none' }}>{p.label}</text>
                    </g>
                  ))}
                </Pitch>
              </Card>
            </>}

            {step === 2 && <>
              <div><div className="eyebrow">Step 3 of 4</div><h1 className="h1" style={{ marginTop: 10 }}>How to film a match</h1><p className="muted" style={{ marginTop: 8 }}>The AI is only as good as the footage. Follow these four rules every time.</p></div>
              <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
                {FILMING.map((f, i) => (
                  <Card key={f.title} tight><div className="standard"><span className="standard-icon"><Icon name={f.icon} /></span><div><div className="mono xs text-volt">0{i + 1}</div><div className="h4" style={{ fontSize: 16, marginTop: 2 }}>{f.title}</div><p className="subtle small" style={{ marginTop: 4 }}>{f.body}</p></div></div></Card>
                ))}
              </div>
            </>}

            {step === 3 && <>
              <div><div className="eyebrow">Step 4 of 4</div><h1 className="h1" style={{ marginTop: 10 }}>Footage and consent</h1><p className="muted" style={{ marginTop: 8 }}>Match videos show other people, often under 18.</p></div>
              <Card>
                <button type="button" role="checkbox" aria-checked={consent} className="row gap-4" style={{ textAlign: 'left', alignItems: 'flex-start' }} onClick={() => setConsent(!consent)}>
                  <span className="check" aria-hidden><Icon name="check" /></span>
                  <span className="small muted">I have permission to upload footage of the players shown, including consent from a parent or the club for anyone under 18. My footage won’t be used to train outside AI models.</span>
                </button>
              </Card>
              <Notice kind="integration" title="Phase 2">Consent will be stored with your account. The final wording needs a legal review before launch.</Notice>
            </>}
          </div>

          <div className="row between">
            <Button variant="ghost" icon="chevronLeft" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button>
            {step < total - 1 ? <Button variant="primary" iconRight="arrowRight" onClick={() => setStep(step + 1)}>Continue</Button>
              : <Button variant="primary" icon="check" disabled={!canNext} onClick={() => nav('/app')}>Finish setup</Button>}
          </div>
        </div>
      </main>
    </div>
  );
}
