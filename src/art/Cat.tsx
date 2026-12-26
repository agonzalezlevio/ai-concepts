import type { ReactNode } from 'react';
import { Spinner } from './Details';
import { black, cobalt, coral, gold } from './palette';
import { Sticker } from './Sticker';
import { useGaze } from './useGaze';

type Mood = 'open' | 'asleep' | 'wary' | 'away';
interface SittingCatProps {
  mood?: Mood;
  paw?: 'stop' | 'reach';
  cap?: boolean;
}

// The two ear tips and the low eye line stay fixed across poses.
const head =
  'M3 55C3 34 11 2 18 1C24 0 41 19 49 35Q62 34 76 37Q88 2 96 1C107 3 137 44 137 88C138 126 112 143 67 142C8 141 -6 118 3 55Z';

function Rings({ wary = false }: { wary?: boolean }) {
  const gaze = useGaze(true);
  return (
    <g ref={gaze} className="pupils">
      <g className="eyes" fill="none" stroke={gold} strokeWidth="4.5">
        <ellipse cx="25" cy="105" rx="11" ry="13" transform="rotate(-30 25 105)" />
        <ellipse cx="75" cy="107" rx="13.4" ry="13" transform="rotate(28 75 107)" />
        {wary && <path fill={black} stroke="none" d="M6 86H94V102L6 99Z" />}
      </g>
    </g>
  );
}

function ClosedEyes() {
  return (
    <path
      d="M14 104Q24 116 36 105M62 106Q74 119 87 107"
      stroke={gold}
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />
  );
}

function Cap() {
  return (
    <Sticker
      shape={
        <g fill={cobalt}>
          <path d="M31 19H106L105 51Q67 63 31 51Z" />
          <path d="M-8 16L63 -10Q67 -12 71 -10L143 15Q147 17 143 19L68 42L-8 20Q-12 18 -8 16Z" />
          <path fill={gold} d="M-1 19L6 21V68H-1Z" />
          <path fill={coral} d="M-6 65Q2 54 10 65L14 85Q4 89 -10 85Z" />
        </g>
      }
    >
      <path stroke={gold} strokeWidth="6" strokeLinecap="round" d="M2 21L65 15" />
      <circle cx="65" cy="15" r="6" fill={gold} />
    </Sticker>
  );
}

interface CatProps {
  children: ReactNode;
  pose?: string;
  movement?: string;
  face?: ReactNode;
}

function Cat({ children, pose, movement, face = <Rings /> }: CatProps) {
  const place = (content: ReactNode) => (
    <g className={movement}>
      <g transform={pose}>{content}</g>
    </g>
  );
  return (
    <g fill={black}>
      <Sticker
        shape={
          <>
            {children}
            {place(<path d={head} />)}
          </>
        }
      >
        {place(face)}
      </Sticker>
    </g>
  );
}

const seat =
  'M22 110L121 102Q158 145 155 211C179 214 226 214 226 222C226 228 190 226 141 231Q88 241 54 235Q48 234 43 229C26 232 20 229 20 216Q16 179 22 110Z';
const haunch =
  'M45 120L132 85C169 96 198 138 191 198Q247 199 251 206C256 216 222 214 185 216Q164 236 126 237C113 237 110 231 117 221H105C99 241 77 241 76 229L75 199Q72 231 63 232C50 236 44 229 46 220Q50 187 34 137Z';
const raised =
  'M47 113L133 88C176 110 198 150 191 198Q247 199 251 206C256 216 222 214 185 216Q164 236 126 237C113 237 110 231 117 221H105C99 241 76 241 74 229L63 183Z';
const stop = 'M76 158C32 166 13 137 9 104C6 79 -24 82 -24 106Q-22 184 73 191Z';
const reach = 'M74 143Q41 161 -17 143C-39 137 -51 150 -44 164C-36 181 26 193 83 172Z';

export function SittingCat({ mood = 'open', paw, cap }: SittingCatProps) {
  const pose = cap
    ? 'translate(12 3) rotate(-6 70 80)'
    : paw
      ? 'translate(13 1) rotate(-4 70 80)'
      : undefined;
  const eyes =
    mood === 'away' ? null : mood === 'asleep' ? <ClosedEyes /> : <Rings wary={mood === 'wary'} />;
  const face = cap ? (
    <>
      <g transform="translate(16 -6)">{eyes}</g>
      <g transform="translate(17 13) scale(.64 .76)">
        <Cap />
      </g>
    </>
  ) : (
    eyes
  );
  return (
    <Cat face={face} pose={pose}>
      <path d={paw ? raised : cap ? haunch : seat} />
      {paw && (
        <path
          className={paw === 'reach' ? 'reach' : undefined}
          d={paw === 'reach' ? reach : stop}
        />
      )}
    </Cat>
  );
}

function Dreams({ x, y }: { x: number; y: number }) {
  return (
    <g
      className="dreams"
      transform={`translate(${x} ${y})`}
      fill="none"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path className="dream" d="M0 0L11 -1L1 11L12 10" />
      <path className="dream later" d="M19 -24L35 -26L22 -8L39 -10" />
    </g>
  );
}

// Lift the head independently of the planted forelegs.
export function LyingCat({
  awake = false,
  writing = false,
}: {
  awake?: boolean;
  writing?: boolean;
}) {
  const alert = awake || writing;
  return (
    <g className={alert ? 'awake' : 'asleep'}>
      <Cat
        pose="translate(21 0) rotate(8 52 66) scale(.76)"
        movement="nest-head"
        face={
          <>
            {alert ? <Rings /> : <ClosedEyes />}
            {writing && (
              <g transform="translate(50 62) scale(.9)">
                <Spinner />
              </g>
            )}
          </>
        }
      >
        <path
          className="breath"
          d="M61 81C102 8 189 -1 211 79C215 90 211 99 203 102Q177 116 92 107Z"
        />
        <path d="M161 91Q251 97 251 104C251 113 156 111 106 109L76 88Z" />
        <path
          className="stretch"
          d="M120 61L110 103Q105 111 84 111L21 112C6 111 4 92 21 88L67 76Z"
        />
      </Cat>
      {!alert && <Dreams x={136} y={1} />}
    </g>
  );
}

export function CurledCat() {
  return (
    <>
      <Cat face={<ClosedEyes />} pose="translate(7 0) rotate(14 50 60) scale(.73)">
        <path
          className="breath"
          d="M60 68C69 -4 192 -23 210 60C226 129 85 116 24 106C9 103 10 89 24 87L65 82C98 93 156 94 171 80Q120 88 60 68Z"
        />
      </Cat>
      <Dreams x={-33} y={10} />
    </>
  );
}

// Lean out past the ledge to bat the hanging cable.
export function CrouchingCat() {
  return (
    <Cat pose="translate(27 -18) rotate(-12 45 55) scale(.71)">
      <path d="M76 44Q99 45 123 25C156 -1 192 14 199 48C209 76 174 78 91 73Z" />
      <path className="high-tail" d="M180 38C239 63 230 -9 249 -10C267 -11 244 93 176 68Z" />
      <path className="bat" d="M107 54C87 111 11 126 1 99Q-4 84 17 85Q53 89 76 46Z" />
      <path d="M107 51L128 60L125 88C123 109 95 107 97 86Z" />
    </Cat>
  );
}

export function GuardCat() {
  return (
    <Cat face={<Rings wary />} pose="translate(2 54) rotate(-11 60 70) scale(.86)">
      <path d="M66 119C91 8 190 12 204 119Q211 170 231 218C239 240 207 242 198 227L168 176Q138 134 114 176L94 225C88 242 54 241 61 219Q74 186 66 119Z" />
      <path d="M173 83C227 42 193 11 231 1C256 -6 254 108 193 126Z" />
      <path d="M94 135Q17 185 -3 111C-8 88 -39 94 -36 117Q-23 199 88 180Z" />
    </Cat>
  );
}

// Each leg pivots at the centre of its round end, nine units above the ground.
const foreleg = 'M-10 -47H15C13 -30 9 -15 9 0C9 5 6 9 0 9S-9 5 -9 0C-9 -15 -8 -30 -10 -47Z';
const hindleg = 'M-22 -49H7C11 -30 10 -16 10 0C10 5 6 9 0 9S-10 5 -10 0C-10 -13 -22 -24 -22 -49Z';
const legs = [
  ['far-front', 57, foreleg],
  ['near-hind', 139, hindleg],
  ['near-front', 55, foreleg],
  ['far-hind', 143, hindleg],
] as const;

function Legs() {
  return legs.map(([name, x, shape]) => (
    <g key={name} transform={`translate(${x} 103)`}>
      <path className={`stride ${name}`} d={shape} />
    </g>
  ));
}

export function WalkingCat() {
  return (
    <g className="direction">
      <Cat pose="translate(2 -2) rotate(-5 45 46) scale(.59)" movement="nod">
        <Legs />
        <g className="stroll">
          <path d="M40 51C56 24 138 13 152 43Q169 78 136 82Q108 73 77 81Q39 89 40 51Z" />
          <path
            className="stride-tail"
            d="M134 40C179 44 172 -13 197 -15Q210 -14 200 -3C188 13 189 65 143 61Z"
          />
        </g>
      </Cat>
    </g>
  );
}
