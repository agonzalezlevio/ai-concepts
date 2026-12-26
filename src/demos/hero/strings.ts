interface HeroStrings {
  question: string;
  auto: string;
  complete: string;
  stop: string;
  undo: string;
  restart: string;
  pick: string;
  done: string;
  start: string;
  opening: string[];
  next: Record<string, Record<string, number>>;
}

const es: HeroStrings = {
  question: '¿Qué viene después?',
  auto: 'Elegir uno',
  complete: 'Completar',
  stop: 'Pausar',
  undo: 'Quitar',
  restart: 'Reiniciar',
  pick: 'Elige un trozo. Las probabilidades son de ejemplo.',
  done: 'Frase terminada. El modelo nunca la planeó entera: la armó trozo a trozo.',
  start: 'El gato',
  opening: ['duerme', 'en'],
  // Keys are the last one or two pieces. "*" is the fallback.
  next: {
    'El gato': { duerme: 46, come: 28, salta: 19, programa: 7 },
    duerme: { en: 64, todo: 36 },
    come: { pescado: 58, galletas: 34, código: 8 },
    salta: { sobre: 57, por: 43 },
    programa: { en: 88, sobre: 12 },
    'programa en': { Python: 71, silencio: 29 },
    todo: { el: 99 },
    'todo el': { día: 93, invierno: 7 },
    en: { el: 52, mi: 31, la: 17 },
    sobre: { el: 49, mi: 33, la: 18 },
    por: { el: 47, la: 53 },
    el: { sofá: 48, teclado: 33, tejado: 19 },
    mi: { teclado: 51, sofá: 38, almohada: 11 },
    la: { mesa: 55, cama: 30, ventana: 15 },
    y: { ronca: 41, ronronea: 38, sueña: 21 },
    '*': { '.': 64, y: 36 },
  },
};

const en: HeroStrings = {
  question: 'What comes next?',
  auto: 'Pick one',
  complete: 'Finish',
  stop: 'Pause',
  undo: 'Undo',
  restart: 'Restart',
  pick: 'Pick a piece. The probabilities are examples.',
  done: 'Sentence finished. The model never planned all of it: it was built piece by piece.',
  start: 'The cat',
  opening: ['sleeps', 'on'],
  next: {
    'The cat': { sleeps: 46, eats: 28, jumps: 19, codes: 7 },
    sleeps: { on: 64, all: 36 },
    eats: { fish: 58, snacks: 34, code: 8 },
    jumps: { on: 57, over: 43 },
    codes: { in: 88, on: 12 },
    in: { Python: 71, silence: 29 },
    all: { day: 93, winter: 7 },
    on: { the: 69, my: 31 },
    over: { the: 64, my: 36 },
    the: { sofa: 48, keyboard: 33, roof: 19 },
    my: { keyboard: 51, sofa: 38, pillow: 11 },
    and: { snores: 41, purrs: 38, dreams: 21 },
    '*': { '.': 64, and: 36 },
  },
};

export const strings = { es, en };
