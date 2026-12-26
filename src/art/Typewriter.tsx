import { SittingCat } from './Cat';
import { Print, Scene } from './Details';
import { cobalt, coral, gold, ink, paper, pink } from './palette';
import { Sticker } from './Sticker';

function Carriage() {
  return (
    <Sticker
      shape={
        <>
          <path fill={paper} d="M99 158L96 29Q96 14 111 14L323 16Q337 16 337 30V158Z" />
          <path fill={ink} d="M24 108L33 98L85 139L69 151Z" />
          <circle cx="27" cy="105" r="17" fill={coral} />
          <rect x="31" y="142" width="374" height="35" rx="14" fill={coral} />
          <rect x="57" y="134" width="322" height="51" rx="15" fill={ink} />
        </>
      }
    >
      <g transform="translate(117 34) scale(1.1)">
        <Print />
        <rect y="56" width="69" height="20" rx="6" fill={cobalt} />
        <rect x="77" y="56" width="37" height="20" rx="6" fill={coral} />
        <rect
          className="caret"
          x="122"
          y="56"
          width="58"
          height="20"
          rx="5"
          stroke={ink}
          strokeWidth="3"
          strokeDasharray="5 6"
          fill="none"
        />
      </g>
    </Sticker>
  );
}

function Keyboard() {
  return (
    <Sticker
      shape={
        <path
          fill={cobalt}
          d="M43 208Q47 174 80 174H357Q391 174 394 208L414 313Q421 345 385 346Q210 350 49 346Q17 345 23 315Z"
        />
      }
    >
      <rect x="176" y="189" width="86" height="12" rx="6" fill={gold} />
      {[0, 1].map((row) => (
        <g key={row} transform={`translate(${row ? 69 : 89} ${row ? 272 : 233})`}>
          {Array.from({ length: row ? 7 : 8 }, (_, i) => (
            <circle key={i} cx={i * 37} r="14" fill={paper} />
          ))}
        </g>
      ))}
      <rect className="return-key" x="312" y="258" width="74" height="29" rx="14" fill={coral} />
      <rect x="109" y="301" width="218" height="23" rx="11" fill={paper} />
    </Sticker>
  );
}

export function Typewriter() {
  return (
    <Scene>
      <Carriage />
      <Keyboard />
      <g className="float">
        <Sticker
          shape={
            <>
              <rect
                transform="translate(369 68) rotate(-12)"
                width="67"
                height="27"
                rx="8"
                fill={gold}
              />
              <rect
                transform="translate(464 27) rotate(8)"
                width="50"
                height="25"
                rx="8"
                fill={pink}
              />
              <rect
                transform="translate(550 55) rotate(14)"
                width="64"
                height="26"
                rx="8"
                fill={cobalt}
              />
            </>
          }
        />
      </g>
      <g transform="translate(405 130) scale(.91)">
        <SittingCat paw="reach" />
      </g>
    </Scene>
  );
}
