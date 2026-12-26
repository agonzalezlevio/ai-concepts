import { LyingCat } from './Cat';
import { Print } from './Details';
import { coral, gold, green, ink, paper } from './palette';
import { Sticker } from './Sticker';

export function PottedPlant() {
  return (
    <Sticker
      shape={
        <>
          <path
            fill={green}
            d="M79 182Q5 153 6 85Q32 75 60 110Q38 43 88 6Q120 34 98 115Q122 65 157 74Q168 144 79 182Z"
          />
          <path d="M26 163H135L121 248Q120 260 108 260H52Q41 260 39 249Z" fill={coral} />
          <rect x="16" y="151" width="128" height="28" rx="12" fill={ink} />
        </>
      }
    >
      <path
        d="M35 112Q54 126 67 151M84 62L81 151M130 103Q108 126 99 151"
        stroke={ink}
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="80" cy="217" r="15" fill={gold} />
    </Sticker>
  );
}

export function Plant() {
  return (
    <svg className="plant" viewBox="-8 0 176 272" aria-hidden="true">
      <PottedPlant />
    </svg>
  );
}

function Beacon({ lit }: { lit: boolean }) {
  return (
    <>
      <Sticker
        shape={
          <>
            <path d="M82 77H100V138H82Z" fill={ink} />
            <path fill={lit ? gold : coral} d="M59 89L61 59C64 20 120 21 121 59L124 89Z" />
            <rect x="51" y="80" width="80" height="18" rx="9" fill={ink} />
          </>
        }
      />
      {lit && (
        <path
          className="rays"
          d="M38 47L22 39M55 22L48 8M91 13V-4M127 22L134 8M143 47L159 39"
          stroke={gold}
          strokeWidth="9"
          strokeLinecap="round"
        />
      )}
    </>
  );
}

function Printer() {
  return (
    <Sticker
      shape={
        <>
          <path fill={paper} d="M212 108L210 31Q210 20 222 20L338 18Q348 18 348 28L350 107Z" />
          <rect x="178" y="83" width="204" height="57" rx="19" fill={ink} />
        </>
      }
    >
      <g transform="translate(223 35) scale(.63)">
        <Print />
      </g>
      <rect x="213" y="94" width="133" height="10" rx="5" fill={gold} />
    </Sticker>
  );
}

export function MachineTop({ awake }: { awake: boolean }) {
  return (
    <div className="machine-top">
      <svg viewBox="0 0 744 150" aria-hidden="true">
        <Beacon lit={awake} />
        <Printer />
      </svg>
      <svg className="machine-cat" viewBox="-14 -36 278 164" aria-hidden="true">
        <LyingCat writing={awake} />
      </svg>
    </div>
  );
}

export function MachineFeet() {
  return (
    <svg className="machine-feet" viewBox="0 0 744 46" aria-hidden="true">
      <Sticker
        shape={
          <>
            {[60, 594].map((x) => (
              <path
                key={x}
                transform={`translate(${x} 0)`}
                d="M0 0H90L85 26Q84 35 74 35H15Q6 35 5 26Z"
                fill={ink}
              />
            ))}
          </>
        }
      />
    </svg>
  );
}
