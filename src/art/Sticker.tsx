import type { ReactNode } from 'react';

// Paint the cut line behind the whole silhouette, so joined parts have no seams.
export function Sticker({ shape, children }: { shape: ReactNode; children?: ReactNode }) {
  return (
    <>
      <g className="cut">{shape}</g>
      {shape}
      {children}
    </>
  );
}
