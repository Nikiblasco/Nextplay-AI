import type { CSSProperties } from 'react';

export function Skeleton({ w = '100%', h = 14, r, style }: { w?: number | string; h?: number | string; r?: number; style?: CSSProperties }) {
  return <div className="skeleton" aria-hidden style={{ width: w, height: h, borderRadius: r, ...style }} />;
}

export function SkeletonCard({ lines = 3, chart }: { lines?: number; chart?: boolean }) {
  return (
    <div className="card" aria-busy="true" aria-label="Loading">
      <Skeleton w="40%" h={16} />
      <Skeleton w="25%" h={11} style={{ marginTop: 10 }} />
      {chart && <Skeleton h={160} r={14} style={{ marginTop: 24 }} />}
      {Array.from({ length: lines }).map((_, i) => <Skeleton key={i} w={`${90 - i * 15}%`} h={12} style={{ marginTop: 14 }} />)}
    </div>
  );
}
