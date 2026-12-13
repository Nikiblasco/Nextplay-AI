import type { IconName } from '@/components/ui/Icon';

export interface NavItem { to: string; label: string; icon: IconName; key?: string; end?: boolean }

export const PRIMARY_NAV: NavItem[] = [
  { to: '/app', label: 'Home', icon: 'home', key: 'G H', end: true },
  { to: '/app/matches', label: 'Matches', icon: 'matches', key: 'G M' },
  { to: '/app/training', label: 'Training plan', icon: 'training', key: 'G T' },
  { to: '/app/progress', label: 'Progress', icon: 'progress', key: 'G P' },
];

export const SECONDARY_NAV: NavItem[] = [
  { to: '/app/profile', label: 'Player profile', icon: 'user' },
  { to: '/app/settings', label: 'Settings', icon: 'settings' },
];

export const ALL_DESTINATIONS: NavItem[] = [
  ...PRIMARY_NAV,
  { to: '/app/upload', label: 'Upload footage', icon: 'upload' },
  { to: '/app/matches/m-0821', label: 'Latest analysis: vs Riverside FC U18', icon: 'pitch' },
  { to: '/app/matches/m-0821/moments/km-12', label: "Pro comparison: 12' loss under pressure", icon: 'compare' },
  { to: '/app/processing/m-0822', label: 'Processing: vs Southbank Youth', icon: 'clock' },
  ...SECONDARY_NAV,
  { to: '/onboarding', label: 'Onboarding & filming guide', icon: 'tripod' },
  { to: '/', label: 'Marketing site', icon: 'sparkle' },
];
