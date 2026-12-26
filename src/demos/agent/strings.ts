const es = {
  limit: 'Límite de vueltas',
  goal: '**Objetivo:** que las pruebas vuelvan a pasar',
  phases: ['Decide', 'Ejecuta', 'Mira'],
  rounds: [
    ['Correr las pruebas', 'npm test', 'Falla una: el total con descuento'],
    ['Leer el archivo del carrito', 'read cart.js', 'El descuento se resta dos veces'],
    ['Corregir esa línea', 'edit cart.js', 'Cambio guardado'],
    ['Comprobar el arreglo', 'npm test', 'Pasan todas'],
  ],
  round: 'Vuelta',
  next: 'Dar un paso',
  reset: 'Reiniciar',
  working: [
    'Elige qué hacer con lo que sabe hasta ahora.',
    'Usa una herramienta para hacerlo.',
    'Lee el resultado y ve si falta algo.',
  ],
  done: 'Listo: las pruebas pasan, así que el ciclo termina.',
  stopped: (n: number) =>
    `Frenó en el límite de ${n}. La tarea quedó a medias, pero no siguió gastando sin control. Sube el límite para que continúe.`,
};

const en: typeof es = {
  limit: 'Round limit',
  goal: '**Goal:** get the tests passing again',
  phases: ['Decide', 'Act', 'Look'],
  rounds: [
    ['Run the tests', 'npm test', 'One fails: the total with a discount'],
    ['Read the cart file', 'read cart.js', 'The discount is subtracted twice'],
    ['Fix that line', 'edit cart.js', 'Change saved'],
    ['Check the fix', 'npm test', 'All of them pass'],
  ],
  round: 'Round',
  next: 'Take a step',
  reset: 'Reset',
  working: [
    'It picks what to do with what it knows so far.',
    'It uses a tool to do it.',
    'It reads the result and checks if anything is missing.',
  ],
  done: 'Done: the tests pass, so the loop ends.',
  stopped: (n: number) =>
    `It stopped at the limit of ${n}. The task is half done, but it did not keep spending unchecked. Raise the limit to let it continue.`,
};

export const strings = { es, en };
