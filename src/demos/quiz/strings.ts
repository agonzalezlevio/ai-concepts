const es = {
  title: '¿Qué concepto explica cada caso?',
  count: (n: number, total: number) => `Caso ${n} de ${total}`,
  prompts: [
    'El asistente cita una sentencia judicial que nadie logra encontrar.',
    'En una charla muy larga, el modelo olvida lo que dijiste al principio.',
    'Buscas «auto usado» y también aparece «coche de segunda mano».',
    'Un PDF trae una frase oculta que le ordena al asistente enviar tus datos.',
    'Cambiaste el prompt y quieres saber si el sistema mejoró.',
    'El bot responde con la política de tu empresa, que no estaba en su entrenamiento.',
    'El modelo corre las pruebas, lee el error, corrige y vuelve a probar por su cuenta.',
    'El mismo modelo rinde mejor en una herramienta de programación que en otra.',
  ],
  right: 'Correcto.',
  wrong: (name: string) => `Es otro: ${name}.`,
  review: 'Repasar el concepto',
  next: 'Siguiente caso',
  finish: 'Ver el resultado',
  again: 'Empezar de nuevo',
  pick: 'Elige una respuesta.',
  score: (hits: number, total: number) => `${hits} de ${total}`,
  end: (all: boolean): string =>
    all
      ? 'Reconociste todos los conceptos.'
      : 'Vuelve a las demos de los que fallaste y prueba otra vez.',
};

const en: typeof es = {
  title: 'Which concept explains each case?',
  count: (n: number, total: number) => `Case ${n} of ${total}`,
  prompts: [
    'The assistant cites a court ruling that nobody can find.',
    'In a very long chat, the model forgets what you said at the beginning.',
    'You search for “used car” and “second-hand automobile” shows up too.',
    'A PDF has a hidden sentence that orders the assistant to send your data.',
    'You changed the prompt and want to know if the system got better.',
    'The bot answers with your company’s policy, which was not in its training.',
    'The model runs the tests, reads the error, fixes it and tests again on its own.',
    'The same model performs better in one coding tool than in another.',
  ],
  right: 'Correct.',
  wrong: (name: string) => `It is another one: ${name}.`,
  review: 'Review the concept',
  next: 'Next case',
  finish: 'See the result',
  again: 'Start over',
  pick: 'Pick an answer.',
  score: (hits: number, total: number) => `${hits} of ${total}`,
  end: (all: boolean): string =>
    all
      ? 'You recognized every concept.'
      : 'Go back to the demos of the ones you missed and try again.',
};

export const strings = { es, en };
