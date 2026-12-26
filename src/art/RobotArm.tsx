import { CrouchingCat } from './Cat';
import { Scene } from './Details';
import { coral, gold, green, ink, lilac, paper, pink } from './palette';
import { Sticker } from './Sticker';

function Sockets() {
  return (
    <Sticker shape={<rect x="441" y="113" width="167" height="238" rx="28" fill={pink} />}>
      {[161, 231, 301].map((y) => (
        <g key={y} transform={`translate(460 ${y})`}>
          <rect y="-28" width="129" height="56" rx="14" fill={paper} />
          <path d="M10 -11H46M10 11H46" stroke={ink} strokeWidth="9" />
          <circle cx="104" r="10" fill={y === 161 ? green : lilac} />
          {y === 231 && <circle className="connected" cx="104" r="10" fill={green} />}
        </g>
      ))}
    </Sticker>
  );
}

function Arm() {
  return (
    <>
      <Sticker
        shape={
          <>
            <path d="M57 306L126 74Q144 38 181 88L105 320Z" fill={paper} />
            <path className="forearm" d="M135 105L173 59L305 171L267 211Z" fill={lilac} />
            <path d="M51 291H158Q170 291 174 303L186 341H22L34 305Q38 291 51 291Z" fill={lilac} />
            <rect x="11" y="331" width="186" height="21" rx="10" fill={ink} />
            <circle cx="155" cy="83" r="37" fill={pink} />
            <circle cx="96" cy="285" r="38" fill={pink} />
          </>
        }
      >
        <circle cx="155" cy="83" r="13" fill={ink} />
        <circle cx="96" cy="285" r="13" fill={ink} />
      </Sticker>

      <g className="plug">
        <Sticker
          shape={
            <>
              <path
                d="M267 194Q291 152 355 172Q369 179 356 201L322 199Q302 202 300 223Q304 260 356 259Q370 276 357 288Q271 287 267 216Z"
                fill={ink}
              />
              <rect x="315" y="202" width="80" height="58" rx="14" fill={coral} />
              <path
                fill={gold}
                d="M395 215H423A5 5 0 0 1 423 225H395ZM395 237H423A5 5 0 0 1 423 247H395Z"
              />
              <circle cx="283" cy="193" r="29" fill={pink} />
            </>
          }
        >
          <circle cx="283" cy="193" r="10" fill={ink} />
        </Sticker>
      </g>
    </>
  );
}

function Cable({ d, color, moving = false }: { d: string; color: string; moving?: boolean }) {
  return (
    <g className={moving ? 'cable' : undefined} fill="none">
      <path d={d} stroke={paper} strokeWidth="25" />
      <path d={d} stroke={color} strokeWidth="14" />
    </g>
  );
}

export function RobotArm() {
  return (
    <Scene>
      <Sockets />
      <Cable d="M489 161C320 181 346 17 292 38C237 56 294 113 237 125" color={gold} />
      <rect x="420" y="140" width="77" height="42" rx="12" fill={gold} />
      <Cable moving d="M123 318C225 372 356 343 356 247" color={coral} />
      <Arm />
      <g transform="translate(365 42) scale(.94)">
        <CrouchingCat />
      </g>
    </Scene>
  );
}
