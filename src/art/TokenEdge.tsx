import { useId } from 'react';

// A sentence broken into two phrases.
const tokens = [64, 102, 64, ',', 94, 54, 80, 108, '.'] as const;
const widths = tokens.map((token) => (typeof token === 'number' ? token : 26));
const gap = 12;
const period = widths.reduce((sum, w) => sum + w + gap, 0);

export function TokenEdge() {
  const id = useId();
  return (
    <svg className="edge" aria-hidden="true">
      <defs>
        <pattern id={id} width={period} height="44" patternUnits="userSpaceOnUse">
          {tokens.map((token, i) => {
            const x = widths.slice(0, i).reduce((sum, w) => sum + w + gap, gap / 2);
            return (
              <g
                key={x}
                transform={`translate(${x} 9)`}
                className={typeof token === 'string' ? 'punctuation' : undefined}
              >
                <rect className="edge-token" width={widths[i]} height="26" rx="8" />
                {token === ',' ? (
                  <path
                    fill="currentColor"
                    d="M12 15C6 13 8 7 13 7C20 7 19 18 10 21L8 18Q11 17 12 15Z"
                  />
                ) : token === '.' ? (
                  <circle cx="13" cy="16" r="4" fill="currentColor" />
                ) : (
                  <rect className="word-mark" x="13" y="11" width={token - 26} height="4" rx="2" />
                )}
              </g>
            );
          })}
        </pattern>
      </defs>
      <rect width="100%" height="44" fill={`url(#${id})`} />
    </svg>
  );
}
