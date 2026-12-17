import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Link } from 'react-router-dom';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Misc';
import { Badge } from '@/components/ui/Badge';
import { ReplayPitch, useReplayClock } from '@/components/pitch/ReplayPlayer';
import { LineChart } from '@/components/charts/LineChart';
import { Pitch, HeatLayer, MarkerLayer } from '@/components/pitch/Pitch';
import { useInView } from '@/hooks/useInView';
import { inPageLink } from '@/lib/scroll';
import { DEMO_LOSS_LOCATIONS, DEMO_METRICS, DEMO_MOMENTS } from '@/data/demo';
import './landing.css';

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  return <div ref={ref} className={`reveal ${inView ? 'in' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

const SECTIONS = [
  { id: 'loop', label: 'How it works' },
  { id: 'features', label: 'Features' },
  { id: 'honest', label: 'What’s real' },
];

const LOOP = [
  ['Play', 'Film your match with a phone on a tripod.'],
  ['Analyse', 'Players and ball are tracked across the pitch.'],
  ['Learn', 'See your key moments and how a pro handled the same one.'],
  ['Train', 'Get a weekly plan of drills chosen by coaches.'],
  ['Improve', 'Your next match shows whether it worked.'],
  ['Repeat', 'Every match makes the next plan sharper.'],
];

export default function Landing() {
  useDocumentTitle();
  const clock = useReplayClock(6);
  const k = DEMO_MOMENTS[0];
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  // Mobile menu: close on Escape (focus back to the button) and on a tap outside the header.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenuOpen(false); menuBtn.current?.focus(); } };
    const onDown = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [menuOpen]);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="lp">
      <header className="lp-nav" ref={header}>
        <div className="lp-wrap">
          <Link to="/" aria-label="NextPlay AI"><Logo /></Link>
          <nav className="lp-links" aria-label="Site">{SECTIONS.map((x) => <a key={x.id} href={`#${x.id}`} onClick={inPageLink(x.id)}>{x.label}</a>)}</nav>
          <div className="grow" />
          <ButtonLink to="/sign-in" variant="ghost" className="lp-signin">Sign in</ButtonLink>
          <ButtonLink to="/app" variant="primary" iconRight="arrowRight">Open demo</ButtonLink>
          <button ref={menuBtn} type="button" className="btn btn-ghost btn-icon lp-menu-btn" aria-expanded={menuOpen} aria-controls="lp-mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((o) => !o)}>
            <Icon name={menuOpen ? 'x' : 'menu'} />
          </button>
        </div>
        <nav id="lp-mobile-menu" className="lp-mobile-menu" aria-label="Site" hidden={!menuOpen}>
          {SECTIONS.map((x) => <a key={x.id} href={`#${x.id}`} onClick={inPageLink(x.id, { then: closeMenu })}>{x.label}</a>)}
          <Link to="/sign-in" onClick={closeMenu}>Sign in</Link>
        </nav>
      </header>

      <main>
        <section className="lp-hero">
          <div className="lp-grid-lines" aria-hidden />
          <div className="lp-wrap">
            <div className="stagger">
              <div className="row gap-2 wrap"><Badge tone="volt" dot>Football intelligence</Badge><span className="badge badge-demo">Concept preview · demo data</span></div>
              <h1 className="display" style={{ marginTop: 28 }}>Every match becomes your <em>next coaching session.</em></h1>
              <p className="lp-hero-sub">NextPlay AI watches your match footage, finds the moments that cost you, shows how a professional handled the same situation, and builds your training week around it.</p>
              <div className="row gap-3 wrap" style={{ marginTop: 36 }}>
                <ButtonLink to="/app" variant="primary" size="lg" iconRight="arrowRight">Explore the app</ButtonLink>
                <ButtonLink to="/onboarding" variant="outline" size="lg" icon="tripod">How to film a match</ButtonLink>
              </div>
            </div>

            <div className="lp-visual rise" style={{ animationDelay: '300ms' }}>
              <div className="lp-visual-card">
                <ReplayPitch clip={k.clip} ghost={k.proComparison.clip} t={clock.t} label={<><span className="badge badge-volt">You · #8</span><span className="badge badge-sky">Pro reference</span><span className="badge badge-demo">Demo</span></>} />
              </div>
              <div className="lp-float a"><div className="eyebrow">Pressure</div><div className="h3" style={{ marginTop: 4 }}>2 opponents</div><div className="subtle xs">within 4 m on reception</div></div>
              <div className="lp-float b"><div className="eyebrow">Retention under pressure</div><div className="row gap-2" style={{ marginTop: 4 }}><span className="h2 text-volt">71%</span><span className="delta delta-up">+13</span></div></div>
              <div className="lp-float c"><div className="row gap-3"><span className="standard-icon" style={{ width: 36, height: 36 }}><Icon name="training" size={18} /></span><div><div style={{ fontWeight: 600, fontSize: 14 }}>Rondo 4v2 with pressure trigger</div><div className="subtle xs">Added to Thursday · 15 min</div></div></div></div>
            </div>
          </div>
        </section>

        <section className="lp-section" id="loop">
          <div className="lp-wrap">
            <Reveal><div className="lp-section-head"><div className="eyebrow">The coaching loop</div><h2>Not just stats. A loop that makes you better.</h2><p>Tracking is the start. The value is what happens next: a clear weakness, a pro example, a drill, and a re-test in your next match.</p></div></Reveal>
            <Reveal delay={100}>
              <ol className="lp-loop">{LOOP.map(([t, d], i) => <li key={t}><span className="n">0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
            </Reveal>
          </div>
        </section>

        <section className="lp-section" id="features" style={{ paddingTop: 0 }}>
          <div className="lp-wrap">
            <Reveal><div className="lp-section-head"><div className="eyebrow">What you get</div><h2>Built around one moment that matters.</h2><p>We start with the situation that costs young midfielders most: losing the ball under pressure.</p></div></Reveal>
            <div className="lp-features">
              <Reveal><article className="lp-feature"><Badge tone="coral" dot>Analyse</Badge><h3>Find where you lose it</h3><p className="muted small">Every reception under pressure, mapped. See where on the pitch and when in the match it happens.</p>
                <div className="lp-feature-visual"><Pitch ariaLabel="Loss map demo"><HeatLayer points={DEMO_LOSS_LOCATIONS} id="lp-loss" color="#ff6a55" radius={7} /><MarkerLayer points={DEMO_LOSS_LOCATIONS.slice(0, 8)} /></Pitch></div></article></Reveal>
              <Reveal delay={100}><article className="lp-feature"><Badge tone="sky" dot>Learn</Badge><h3>See how a pro did it</h3><p className="muted small">A comparable professional moment, rebuilt as a 2D replay from open data, side by side with yours.</p>
                <div className="lp-feature-visual"><ReplayPitch clip={k.proComparison.clip} t={clock.t} showAnnotations={false} /></div></article></Reveal>
              <Reveal delay={200}><article className="lp-feature"><Badge tone="volt" dot>Improve</Badge><h3>Track real change</h3><p className="muted small">Trends across matches with an honest likely range, so one good game isn’t mistaken for progress.</p>
                <div className="lp-feature-visual"><LineChart points={DEMO_METRICS[0].points} unit="%" ariaLabel="Demo trend" height={190} /></div></article></Reveal>
            </div>
          </div>
        </section>

        <section className="lp-section" id="honest" style={{ paddingTop: 0 }}>
          <div className="lp-wrap">
            <Reveal><div className="lp-section-head"><div className="eyebrow">Built honestly</div><h2>What’s real, what’s a preview.</h2><p>NextPlay is in its feasibility phase. Here’s exactly where each part stands.</p></div></Reveal>
            <Reveal delay={100}>
              <div className="lp-truth">
                <div className="lp-truth-col"><Badge tone="mint" dot>Designed</Badge><ul>{['The full app experience you can explore now', 'Filming standard and self-tagging flow', 'Coach-curated drill library structure'].map((x) => <li key={x}><Icon name="check" size={16} style={{ color: 'var(--mint)' }} />{x}</li>)}</ul></div>
                <div className="lp-truth-col"><Badge tone="amber" dot>Being tested</Badge><ul>{['Player and ball tracking on real amateur footage', 'Detecting losses under pressure', 'Pro comparison from open data', 'Training plan selection'].map((x) => <li key={x}><Icon name="sparkle" size={16} style={{ color: 'var(--amber)' }} />{x}</li>)}</ul></div>
                <div className="lp-truth-col"><Badge dot>Not in scope</Badge><ul>{['Judging body shape and scanning from wide footage', 'Head-cam / first-person footage', 'Showing professional broadcast video'].map((x) => <li key={x}><Icon name="x" size={16} style={{ color: 'var(--text-3)' }} />{x}</li>)}</ul></div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="lp-section" style={{ paddingTop: 0 }}>
          <div className="lp-wrap">
            <Reveal>
              <div className="lp-cta">
                <div className="eyebrow">For players, academies and coaches</div>
                <h2 style={{ marginTop: 16 }}>Play. Analyse. Learn.<br /><span className="gradient-text">Train. Improve.</span></h2>
                <div className="row gap-3 wrap" style={{ justifyContent: 'center', marginTop: 32 }}>
                  <ButtonLink to="/app" variant="primary" size="lg" iconRight="arrowRight">Explore the demo</ButtonLink>
                  <ButtonLink to="/sign-in" variant="outline" size="lg">Sign in</ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-wrap row between wrap gap-4"><Logo /><span>© 2026 NextPlay AI · Concept preview. All players, matches and numbers shown are demonstration data.</span></div>
      </footer>
    </div>
  );
}
