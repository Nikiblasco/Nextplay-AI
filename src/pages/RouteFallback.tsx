import { Skeleton } from '@/components/ui/Skeleton';

export function RouteFallback() {
  return (
    <div style={{ padding: 32, maxWidth: 1100, margin: '0 auto' }} aria-busy="true" aria-label="Loading screen">
      <Skeleton w={180} h={12} />
      <Skeleton w="45%" h={36} style={{ marginTop: 14 }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginTop: 32 }}>
        {[0, 1, 2].map((i) => <Skeleton key={i} h={160} r={20} />)}
      </div>
    </div>
  );
}
