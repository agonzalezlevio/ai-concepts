import { useId } from 'react';
import { GuardCat } from './Cat';
import { Scene } from './Details';
import { cobalt, coral, gold, ink, lilac, paper, pink } from './palette';
import { Sticker } from './Sticker';

function Trojan() {
  return (
    <Sticker
      shape={
        <>
          <rect x="16" y="285" width="188" height="28" rx="12" fill={cobalt} />
          <circle cx="57" cy="326" r="25" fill={ink} />
          <circle cx="163" cy="326" r="25" fill={ink} />
          <path d="M24 183L98 109Q109 99 120 108L196 182V289H24Z" fill={pink} />
        </>
      }
    >
      <path d="M24 183Q110 146 196 182L110 257Z" fill={ink} />
      <circle cx="110" cy="138" r="19" fill={cobalt} />
      <path d="M101 138L108 145L120 131" stroke={paper} strokeWidth="5" fill="none" />
      <path
        d="M74 181L103 191C99 211 74 205 74 181ZM118 191L147 181C148 205 123 211 118 191Z"
        fill={gold}
      />
      <path d="M24 183L110 249L196 182V293H24Z" fill={paper} />
      <path d="M27 289L85 234M193 289L136 234" stroke={pink} strokeWidth="7" />
      <circle cx="57" cy="326" r="10" fill={pink} />
      <circle cx="163" cy="326" r="10" fill={pink} />
    </Sticker>
  );
}

// Continue the wall and barrier to the edge of the page.
function Wall() {
  const stripes = useId();
  return (
    <>
      <defs>
        <pattern
          id={stripes}
          width="66"
          height="30"
          patternUnits="userSpaceOnUse"
          patternTransform="translate(0 279)"
        >
          <path d="M0 30L18 0H49L31 30Z" fill={coral} />
        </pattern>
      </defs>
      <Sticker
        shape={
          <path fill={cobalt} d="M414 351V99H437V60H489V99H538V60H590V99H640V60H695V99H2000V351Z" />
        }
      >
        <path d="M460 350V224A72 72 0 0 1 604 224V350Z" fill={ink} />
        <path d="M436 130H469M594 130H634M627 188H670" stroke={lilac} strokeWidth="13" />
        <path d="M495 212H523L534 224H569V269H495Z" fill={gold} />
        <path d="M525 244V238A7 7 0 0 1 539 238V244" stroke={ink} strokeWidth="4" fill="none" />
        <rect x="521" y="242" width="22" height="16" rx="3" fill={ink} />
      </Sticker>
      <Sticker
        shape={
          <>
            <rect x="429" y="278" width="1570" height="32" fill={paper} />
            <rect x="416" y="269" width="44" height="82" rx="9" fill={ink} />
          </>
        }
      >
        <rect x="460" y="279" width="1540" height="30" fill={`url(#${stripes})`} />
        <circle cx="438" cy="294" r="10" fill={gold} />
      </Sticker>
    </>
  );
}

export function Gate() {
  return (
    <Scene>
      <Wall />
      <Sticker shape={<rect x="5" y="351" width="1995" height="11" rx="5" fill={ink} />} />
      <g transform="translate(0 -14) scale(.94 1.04)">
        <Trojan />
      </g>
      <path
        fill="none"
        stroke={paper}
        strokeWidth="10"
        d="M224 153L207 131M256 144L252 112M289 149L302 123"
      />
      <g transform="translate(220 159) scale(.81)">
        <GuardCat />
      </g>
    </Scene>
  );
}
