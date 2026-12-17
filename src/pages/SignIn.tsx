import { useState } from 'react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Logo, Notice } from '@/components/ui/Misc';
import { Segmented } from '@/components/ui/Segmented';
import { ReplayPitch, useReplayClock } from '@/components/pitch/ReplayPlayer';
import { DEMO_MOMENTS } from '@/data/demo';

export default function SignIn() {
  useDocumentTitle('Sign in');
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const nav = useNavigate();
  const clock = useReplayClock(6);
  return (
    <div className="auth">
      <aside className="auth-side">
        <Link to="/"><Logo /></Link>
        <div className="stack gap-6">
          <ReplayPitch clip={DEMO_MOMENTS[0].proComparison.clip} t={clock.t} showAnnotations={false} />
          <blockquote style={{ margin: 0 }}>
            <p className="h2" style={{ maxWidth: 460 }}>“The match is the test. The week is the lesson.”</p>
            <p className="subtle small" style={{ marginTop: 12 }}>The NextPlay coaching loop</p>
          </blockquote>
        </div>
        <span className="subtle xs">Concept preview · demo data</span>
      </aside>
      <div className="auth-form">
        <div className="stack gap-6 stagger" style={{ width: 'min(400px, 100%)' }}>
          <div className="hide-desktop" style={{ justifyContent: 'center' }}><Logo /></div>
          <div>
            <h1 className="h1">{mode === 'in' ? 'Welcome back' : 'Create your account'}</h1>
            <p className="muted" style={{ marginTop: 8 }}>{mode === 'in' ? 'Sign in to see your latest analysis.' : 'Start your first coaching loop.'}</p>
          </div>
          <Segmented label="Sign in or sign up" value={mode} onChange={setMode} options={[{ value: 'in', label: 'Sign in' }, { value: 'up', label: 'Create account' }]} />
          <form className="stack gap-4" onSubmit={(e) => { e.preventDefault(); nav(mode === 'in' ? '/app' : '/onboarding'); }}>
            {mode === 'up' && <label className="field"><span className="label">Full name</span><input className="input" autoComplete="name" placeholder="Jordan Okafor" /></label>}
            <label className="field"><span className="label">Email</span><input className="input" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
            <label className="field"><span className="label row between">Password {mode === 'in' && <a href="#" className="xs subtle" onClick={(e) => e.preventDefault()}>Forgot?</a>}</span><input className="input" type="password" autoComplete={mode === 'in' ? 'current-password' : 'new-password'} placeholder="••••••••" /></label>
            <Button type="submit" variant="primary" size="lg" block iconRight="arrowRight">{mode === 'in' ? 'Continue to demo' : 'Continue to setup'}</Button>
          </form>
          <Notice kind="integration" title="Demo">Sign-in isn’t connected yet. Any details take you into the demo, and nothing is sent or stored. Real accounts arrive in Phase 2.</Notice>
        </div>
      </div>
    </div>
  );
}
