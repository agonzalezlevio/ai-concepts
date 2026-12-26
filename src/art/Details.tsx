import type { ReactNode } from 'react';
import { cobalt, coral, gold, pink } from './palette';

export function Scene({ children }: { children: ReactNode }) {
  return (
    <svg
      className="scene"
      viewBox="0 0 640 380"
      aria-hidden="true"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const shades = [
  '#92918f',
  '#656563',
  '#454545',
  '#ffffff',
  '#f4f3f1',
  '#e5e4e1',
  '#d1d0cd',
  '#b3b2af',
];

export function Spinner() {
  return (
    <g className="spinner">
      {shades.map((shade, i) => (
        <rect
          key={shade}
          transform={`rotate(${i * 45 + 6})`}
          x="-4.5"
          y="-26"
          width="9"
          height="14"
          rx="4.5"
          fill={shade}
        />
      ))}
    </g>
  );
}

export function Print() {
  return (
    <>
      <rect width="69" height="20" rx="6" fill={pink} />
      <rect x="77" width="40" height="20" rx="6" fill={gold} />
      <rect x="125" width="55" height="20" rx="6" fill={cobalt} />
      <rect y="28" width="44" height="20" rx="6" fill={coral} />
      <rect x="52" y="28" width="78" height="20" rx="6" fill={pink} />
      <rect x="138" y="28" width="42" height="20" rx="6" fill={gold} />
    </>
  );
}
