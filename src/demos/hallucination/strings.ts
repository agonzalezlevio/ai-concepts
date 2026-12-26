const es = {
  title: '¿Cuáles de estas publicaciones existen?',
  real: 'Existe',
  fake: 'Inventada',
  right: 'Acertaste.',
  wrong: 'No era así.',
  isReal: 'Existe de verdad.',
  isFake: 'La inventamos para esta demo.',
  open: 'Abrir',
  again: 'Volver a jugar',
  progress: (done: number, total: number) => `Respondiste ${done} de ${total}.`,
  end: (hits: number, total: number) =>
    `Acertaste ${hits} de ${total}. Las dos que suenan absurdas son reales y las dos que suenan serias son falsas: sonar bien no prueba nada.`,
};

const en: typeof es = {
  title: 'Which of these publications exist?',
  real: 'It exists',
  fake: 'Made up',
  right: 'Correct.',
  wrong: 'Not quite.',
  isReal: 'It really exists.',
  isFake: 'We made it up for this demo.',
  open: 'Open',
  again: 'Play again',
  progress: (done: number, total: number) => `You answered ${done} of ${total}.`,
  end: (hits: number, total: number) =>
    `You got ${hits} of ${total}. The two that sound absurd are real and the two that sound serious are fake: sounding right proves nothing.`,
};

export const strings = { es, en };
