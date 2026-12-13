import { useId, type ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import { useCountUp } from '@/hooks/useCountUp';

export function EmptyState({ icon = 'matches', title, body, action }: { icon?: IconName; title: string; body: string; action?: ReactNode }) {
  return (
    <div className="empty">
      <div className="empty-art"><Icon name={icon} /></div>
      <h3 className="h4">{title}</h3>
      <p className="muted small" style={{ maxWidth: 380 }}>{body}</p>
      {action && <div style={{ marginTop: 8 }}>{action}</div>}
    </div>
  );
}

export function Notice({ kind = 'info', title, children }: { kind?: 'info' | 'preview' | 'integration'; title?: string; children: ReactNode }) {
  const icon: IconName = kind === 'preview' ? 'sparkle' : kind === 'integration' ? 'link' : 'info';
  return (
    <div className={`notice ${kind !== 'info' ? `notice-${kind}` : ''}`} role="note">
      <Icon name={icon} />
      <div>{title && <strong>{title}. </strong>}{children}</div>
    </div>
  );
}

export function Delta({ value, unit = '', goodWhen = 'up', decimals = 0 }: { value: number; unit?: string; goodWhen?: 'up' | 'down'; decimals?: number }) {
  const good = goodWhen === 'up' ? value > 0 : value < 0;
  const cls = value === 0 ? 'delta-flat' : good ? 'delta-up' : 'delta-down';
  return (
    <span className={`delta ${cls}`}>
      <Icon name={value >= 0 ? 'arrowUp' : 'arrowDown'} size={11} strokeWidth={2.4} />
      {Math.abs(value).toFixed(decimals)}{unit}
    </span>
  );
}

export function CountUp({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const { ref, text } = useCountUp(value, { decimals });
  return <span ref={ref as React.RefObject<HTMLSpanElement>} className="tabular">{text}{suffix}</span>;
}

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} className="switch" onClick={() => onChange(!checked)} />;
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  return <div className="progress" role="progressbar" aria-label={label} aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}><span style={{ transform: `scaleX(${value})`, animation: 'none', transition: 'transform 900ms var(--ease-out)' }} /></div>;
}

export function Logo({ compact }: { compact?: boolean }) {
  const gid = `lg${useId().replace(/:/g, '')}`;
  return (
    <span className="row gap-3" style={{ fontFamily: 'var(--font-display)', fontWeight: 680, letterSpacing: '-0.03em', fontSize: 18 }}>
      <svg width="30" height="30" viewBox="0 0 512 512" aria-hidden>
        <defs><linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9ff4f" /><stop offset="1" stopColor="#5eeab0" /></linearGradient></defs>
        <rect width="512" height="512" rx="128" fill="#10151b" />
        <rect x="1" y="1" width="510" height="510" rx="127" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
        <path d="M148 360V152l216 208V152" fill="none" stroke={`url(#${gid})`} strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {!compact && <span className="logo-word">NextPlay<span style={{ color: 'var(--volt)' }}> AI</span></span>}
    </span>
  );
}
