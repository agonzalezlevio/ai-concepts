import { useId } from 'react';
import { Scene } from './Details';
import { black, cobalt, coral, gold, ink, lilac, paper, pink } from './palette';
import { Sticker } from './Sticker';
import { useGaze } from './useGaze';

const cheek =
  'M4 308Q-2 260 27 224C25 159 27 122 41 117Q64 107 114 156L140 145C157 77 169 53 184 53Q207 51 246 131Q286 130 319 153V325Z';
const whiskers = 'M30 258L-11 252M26 276L-20 275M256 150L256 95';

export function PeekingCat() {
  const gaze = useGaze(true);
  return (
    <g fill={black}>
      <path d={whiskers} fill="none" stroke={paper} strokeWidth="14" />
      <Sticker shape={<path d={cheek} />} />
      <path d={whiskers} fill="none" stroke={black} strokeWidth="3.5" />
      <g ref={gaze} className="pupils">
        <g className="eyes">
          {[
            [110, 239],
            [218, 198],
          ].map(([x, y]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <ellipse rx="32" ry="30" transform="rotate(-17)" stroke="#ffd21a" strokeWidth="10" />
              <circle cx="-16" cy="-18" r="6.5" fill="#fff" />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
}

const buildings = [
  [116, 4, pink],
  [161, 3, gold],
  [206, 5, lilac],
  [251, 2, coral],
] as const;
function Skyline() {
  return (
    <>
      <path fill={gold} d="M230 66A39 39 0 1 0 267 114A41 41 0 0 1 230 66Z" />
      <path
        fill={paper}
        d="M303 61L307 73L319 77L307 81L303 94L299 81L287 77L299 73ZM220 165L223 173L232 176L223 179L220 188L217 179L208 176L217 173Z"
      />
      <circle cx="354" cy="114" r="4" fill={paper} />
      <circle cx="186" cy="176" r="4" fill={paper} />
      {buildings.map(([x, n, fill]) => (
        <g key={x} transform={`translate(${x} 303)`} fill={fill}>
          {Array.from({ length: n }, (_, i) => (
            <rect key={i} y={-i * 27} width="40" height="22" rx="6" />
          ))}
        </g>
      ))}
    </>
  );
}

function Curtain() {
  return (
    <>
      <path d="M89 40H195Q175 154 128 202Q148 240 145 329H78Z" fill={coral} />
      <path d="M83 183Q100 194 135 191L135 211Q109 216 82 206Z" fill={gold} />
    </>
  );
}

export function WindowView() {
  const frame = useId();
  return (
    <Scene>
      <defs>
        <clipPath id={frame}>
          <rect x="89" y="40" width="462" height="289" />
        </clipPath>
      </defs>
      <g className="lost-tokens" strokeWidth="3.5" fill="none" strokeDasharray="6 7">
        <rect transform="translate(8 108) rotate(-10)" width="52" height="28" rx="7" />
        <rect transform="translate(17 226) rotate(12)" width="38" height="29" rx="7" />
        <rect transform="translate(587 124) rotate(11)" width="45" height="27" rx="7" />
        <rect transform="translate(577 260) rotate(-8)" width="54" height="28" rx="7" />
      </g>
      <Sticker shape={<rect x="78" y="29" width="484" height="312" rx="14" fill={paper} />}>
        <g clipPath={`url(#${frame})`}>
          <rect x="89" y="40" width="462" height="289" fill={cobalt} />
          <Skyline />
          <g transform="translate(228 38)">
            <PeekingCat />
          </g>
        </g>
      </Sticker>
      <Curtain />
      <g transform="translate(614 0) scale(-.70 1)">
        <Curtain />
      </g>
      <Sticker
        shape={
          <>
            <rect x="66" y="26" width="508" height="14" rx="7" fill={ink} />
            <circle cx="70" cy="33" r="14" fill={gold} />
            <circle cx="570" cy="33" r="14" fill={gold} />
          </>
        }
      />
      <Sticker shape={<rect x="61" y="333" width="518" height="24" rx="11" fill={ink} />} />
    </Scene>
  );
}
