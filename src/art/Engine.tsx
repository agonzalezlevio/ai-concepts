import { CurledCat } from './Cat';
import { Scene, Spinner } from './Details';
import { cobalt, coral, gold, green, ink, lilac, paper, pink } from './palette';
import { Sticker } from './Sticker';

function Gauge() {
  return (
    <Sticker shape={<rect x="15" y="179" width="140" height="169" rx="26" fill={coral} />}>
      <circle cx="85" cy="247" r="52" fill={paper} />
      <path d="M49 259A38 38 0 0 1 103 213" fill="none" stroke={lilac} strokeWidth="10" />
      <path d="M115 224Q128 240 121 259" fill="none" stroke={coral} strokeWidth="10" />
      <path className="needle" d="M79 250L99 221L90 255Z" fill={ink} stroke={ink} strokeWidth="3" />
      <circle cx="85" cy="250" r="9" fill={ink} />
      <rect x="57" y="315" width="56" height="10" rx="5" fill={ink} />
    </Sticker>
  );
}

function Tests() {
  return (
    <Sticker shape={<rect x="489" y="148" width="136" height="200" rx="22" fill={ink} />}>
      <path
        d="M509 191L529 178L556 194L583 170L605 179"
        fill="none"
        stroke={gold}
        strokeWidth="6"
      />
      {[225, 269, 313].map((y, i) => (
        <g key={y} transform={`translate(522 ${y})`}>
          <circle r="17" fill={i === 1 ? coral : green} />
          <path
            fill="none"
            stroke={paper}
            strokeWidth="5"
            d={i === 1 ? 'M-6 -6L6 6M6 -6L-6 6' : 'M-8 0L-2 6L8 -6'}
          />
          <rect x="32" y="-6" width={i === 1 ? 36 : 51} height="12" rx="6" fill={lilac} />
        </g>
      ))}
    </Sticker>
  );
}

function Motor() {
  return (
    <Sticker
      shape={
        <>
          <rect x="217" y="319" width="58" height="34" rx="10" fill={ink} />
          <rect x="361" y="319" width="58" height="34" rx="10" fill={ink} />
          <path
            d="M185 160Q185 122 221 122L415 120Q453 120 453 160L455 289Q455 331 417 331H222Q185 331 185 292Z"
            fill={cobalt}
          />
        </>
      }
    >
      <circle cx="320" cy="226" r="86" fill={paper} />
      <circle cx="320" cy="226" r="73" fill={ink} />
      <g transform="translate(320 226) scale(2.18)">
        <Spinner />
      </g>
      <circle cx="320" cy="226" r="17" fill={gold} />
      {[203, 423].map((x) => (
        <g key={x} transform={`translate(${x} 202)`} fill={pink}>
          <rect width="12" height="50" rx="6" />
        </g>
      ))}
    </Sticker>
  );
}

export function Engine() {
  return (
    <Scene>
      <Sticker
        shape={
          <>
            <path
              d="M71 195V96Q71 55 113 55H192Q233 55 233 95V151H205V99Q205 83 188 83H114Q99 83 99 99V195Z"
              fill={ink}
            />
            <rect x="88" y="255" width="442" height="29" fill={ink} />
            <circle cx="152" cy="69" r="36" fill={coral} />
          </>
        }
      >
        <circle cx="152" cy="69" r="20" fill="none" stroke={ink} strokeWidth="10" />
        <path
          d="M125 69H179M152 42V96"
          stroke={coral}
          strokeWidth="10"
          transform="rotate(26 152 69)"
        />
      </Sticker>
      <Gauge />
      <Tests />
      <Motor />
      <g transform="translate(253 18) scale(.94)">
        <CurledCat />
      </g>
    </Scene>
  );
}
