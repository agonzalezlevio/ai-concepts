const es = {
  model: 'El mismo modelo',
  hint: 'Apaga piezas y mira qué cambia.',
  pieces: [
    ['Ciclo', 'Sigue trabajando hasta terminar.', 'Da un solo paso y se detiene.'],
    [
      'Herramientas',
      'Lee archivos y corre pruebas.',
      'Solo puede sugerir código para que lo pegues.',
    ],
    ['Permisos', 'Pregunta antes de borrar algo.', 'Borra una carpeta sin avisar.'],
    ['Reintentos', 'Si la red falla, prueba otra vez.', 'Un corte de red tira todo el trabajo.'],
    ['Límites', 'Frena si gasta demasiado.', 'Puede dar vueltas toda la noche.'],
    [
      'Manejo del contexto',
      'Resume lo viejo y conserva lo importante.',
      'En tareas largas olvida lo que le pediste.',
    ],
  ],
  all: 'Harness completo. El agente hace la tarea y se deja supervisar.',
  some: (n: number) =>
    `${n === 1 ? 'Una pieza apagada' : `${n} piezas apagadas`}. El modelo no cambió, el resultado sí.`,
  none: 'Sin harness queda un modelo que recibe texto y devuelve texto.',
};

const en: typeof es = {
  model: 'The same model',
  hint: 'Turn pieces off and see what changes.',
  pieces: [
    ['Loop', 'Keeps working until it is done.', 'Takes a single step and stops.'],
    ['Tools', 'Reads files and runs tests.', 'Can only suggest code for you to paste.'],
    ['Permissions', 'Asks before deleting anything.', 'Deletes a folder without warning.'],
    ['Retries', 'Tries again if the network fails.', 'One network drop loses all the work.'],
    ['Limits', 'Stops if it spends too much.', 'It can go in circles all night.'],
    [
      'Context handling',
      'Summarizes the old and keeps what matters.',
      'On long tasks it forgets what you asked for.',
    ],
  ],
  all: 'Full harness. The agent does the task and can be supervised.',
  some: (n: number) =>
    `${n === 1 ? 'One piece is off' : `${n} pieces are off`}. The model did not change, the result did.`,
  none: 'With no harness, you have a model that takes text and returns text.',
};

export const strings = { es, en };
