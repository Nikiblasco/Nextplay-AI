import type { ReactNode } from 'react';
import { Icon } from './Icon';

type Tone = 'neutral' | 'volt' | 'mint' | 'coral' | 'sky' | 'amber' | 'violet';

export function Badge({ tone = 'neutral', dot, children, title }: { tone?: Tone; dot?: boolean; children: ReactNode; title?: string }) {
  return <span title={title} className={['badge', tone !== 'neutral' && `badge-${tone}`, dot && 'badge-dot'].filter(Boolean).join(' ')}>{children}</span>;
}

/** Marks anything shown with demonstration data. Use on every card that is not connected to real data. */
export function DemoBadge({ label = 'Demo data' }: { label?: string }) {
  return <span className="badge badge-demo" title="Demonstration data. Not connected to real footage or analysis yet.">{label}</span>;
}

/** Marks AI features that are not proven yet (planned, being validated in the feasibility phase). */
export function PreviewBadge({ label = 'AI preview' }: { label?: string }) {
  return (
    <span className="badge badge-amber" title="Preview: this AI feature is planned and not yet validated on real footage.">
      <Icon name="sparkle" size={11} strokeWidth={2} /> {label}
    </span>
  );
}
