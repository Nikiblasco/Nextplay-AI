import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Misc';
import { ButtonLink } from '@/components/ui/Button';
import { PRIMARY_NAV, SECONDARY_NAV } from './nav';
import { CommandPalette } from './CommandPalette';
import { DEMO_PLAYER } from '@/data/demo';
import { IS_DEMO } from '@/services';
import { inPageLink } from '@/lib/scroll';
import './shell.css';

function useSlidingIndicator(container: React.RefObject<HTMLElement | null>, selector: string, deps: unknown[]) {
  const [style, setStyle] = useState<{ y?: number; x?: number; w?: number; visible: boolean }>({ visible: false });
  useLayoutEffect(() => {
    const measure = () => {
      const el = container.current?.querySelector<HTMLElement>(selector);
      if (!el) { setStyle((s) => ({ ...s, visible: false })); return; }
      setStyle({ y: el.offsetTop, x: el.offsetLeft, w: el.offsetWidth, visible: true });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return style;
}

export function AppShell() {
  const { pathname } = useLocation();
  const nav = useNavigate();
  const navRef = useRef<HTMLElement>(null);
  const tabRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [palette, setPalette] = useState(false);
  const ind = useSlidingIndicator(navRef, '.nav-link.active', [pathname]);
  const tabInd = useSlidingIndicator(tabRef, '.tab.active', [pathname]);

  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 4);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    let g = false; let t = 0;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((p) => !p); return; }
      if (e.key.toLowerCase() === 'g') { g = true; window.clearTimeout(t); t = window.setTimeout(() => (g = false), 800); return; }
      if (g) {
        const map: Record<string, string> = { h: '/app', m: '/app/matches', t: '/app/training', p: '/app/progress', u: '/app/upload' };
        const to = map[e.key.toLowerCase()]; if (to) { nav(to); g = false; }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nav]);

  const tabs = [PRIMARY_NAV[0], PRIMARY_NAV[1], { to: '/app/upload', label: 'Upload', icon: 'upload' as const }, PRIMARY_NAV[2], PRIMARY_NAV[3]];

  return (
    <div className="shell">
      <a className="skip-link" href="#main" onClick={inPageLink('main', { focus: true })}>Skip to content</a>
      <div className="shell-bg" aria-hidden /><div className="grain" aria-hidden />

      <aside className="sidebar" aria-label="Main navigation">
        <NavLink to="/app" className="sidebar-brand" aria-label="NextPlay AI home"><Logo /></NavLink>
        <nav ref={navRef} className="nav">
          <span className="nav-indicator" style={{ transform: `translateY(${ind.y ?? 0}px)`, opacity: ind.visible ? 1 : 0 }} aria-hidden />
          {PRIMARY_NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className="nav-link" title={n.label}>
              <Icon name={n.icon} /><span className="nav-label">{n.label}</span>{n.key && <span className="nav-kbd">{n.key}</span>}
            </NavLink>
          ))}
          <div className="nav-section eyebrow">Account</div>
          {SECONDARY_NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className="nav-link" title={n.label}><Icon name={n.icon} /><span className="nav-label">{n.label}</span></NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="upload-cta">
            <div className="h4" style={{ fontSize: 15 }}>New match?</div>
            <p className="subtle xs" style={{ margin: '4px 0 12px' }}>Upload footage to start the next coaching loop.</p>
            <ButtonLink to="/app/upload" variant="primary" size="sm" icon="upload" block>Upload footage</ButtonLink>
          </div>
          <NavLink to="/app/profile" className="me-chip" title="Player profile">
            <span className="avatar">{DEMO_PLAYER.initials}</span>
            <span className="me-meta" style={{ minWidth: 0 }}>
              <span style={{ display: 'block', fontWeight: 600, fontSize: 13.5 }}>{DEMO_PLAYER.name}</span>
              <span className="subtle xs">#{DEMO_PLAYER.shirtNumber} · {DEMO_PLAYER.positionLabel}</span>
            </span>
          </NavLink>
        </div>
      </aside>

      <div className="main">
        <header className={`topbar ${scrolled ? 'is-scrolled' : ''}`}>
          <NavLink to="/app" className="hide-desktop" aria-label="NextPlay AI home"><Logo compact /></NavLink>
          <button type="button" className="search-btn" onClick={() => setPalette(true)} aria-label="Search and jump (Ctrl K)">
            <Icon name="search" size={16} /><span>Jump to…</span><span className="nav-kbd" style={{ marginLeft: 'auto' }}>Ctrl K</span>
          </button>
          <div className="grow" />
          {IS_DEMO && (
            <span className="demo-pill" title="Every number, match and player on screen is demonstration data.">
              <span className="live-dot" style={{ background: 'var(--amber)' }} /> Demo data<span className="demo-long">&nbsp;· not connected</span>
            </span>
          )}
          <button type="button" className="btn btn-ghost btn-icon hide-desktop" aria-label="Search" onClick={() => setPalette(true)}><Icon name="search" /></button>
          <NavLink to="/app/profile" className="hide-desktop" aria-label="Profile"><span className="avatar" style={{ width: 32, height: 32, fontSize: 12 }}>{DEMO_PLAYER.initials}</span></NavLink>
        </header>

        <main id="main" className="content" tabIndex={-1}>
          <div key={pathname} className="page-enter"><Outlet /></div>
        </main>
      </div>

      <nav ref={tabRef} className="tabbar" aria-label="Main navigation">
        <span className="tab-indicator" style={{ width: (tabInd.w ?? 0) * 0.5, transform: `translateX(${(tabInd.x ?? 0) + (tabInd.w ?? 0) * 0.25}px)`, opacity: tabInd.visible ? 1 : 0, left: 0 }} aria-hidden />
        {tabs.map((n) => n.to === '/app/upload' ? (
          <NavLink key={n.to} to={n.to} className="tab" aria-label="Upload footage"><span className="tab-fab"><Icon name="plus" size={24} strokeWidth={2.2} /></span></NavLink>
        ) : (
          <NavLink key={n.to} to={n.to} end={'end' in n ? n.end : false} className="tab"><Icon name={n.icon} size={22} /><span>{n.label === 'Training plan' ? 'Train' : n.label}</span></NavLink>
        ))}
      </nav>

      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </div>
  );
}
