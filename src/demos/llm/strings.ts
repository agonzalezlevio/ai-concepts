const es = {
  prompt: 'El cielo es…',
  temperature: 'Temperatura',
  words: ['azul', 'gris', 'inmenso', 'hermoso', 'queso'],
  run: 'Generar 20 veces',
  times: 'veces',
  cold: 'Sin riesgo: con temperatura 0 siempre gana «azul».',
  low: 'Poco riesgo: «azul» gana casi siempre.',
  mid: 'Equilibrio: «azul» domina, pero las otras opciones aparecen.',
  high: 'Mucho riesgo: las opciones se emparejan y hasta «queso» tiene su oportunidad.',
};

const en: typeof es = {
  prompt: 'The sky is…',
  temperature: 'Temperature',
  words: ['blue', 'grey', 'endless', 'beautiful', 'cheese'],
  run: 'Generate 20 times',
  times: 'times',
  cold: 'No risk: at temperature 0, “blue” always wins.',
  low: 'Low risk: “blue” wins almost every time.',
  mid: 'Balanced: “blue” leads, but the other options show up.',
  high: 'High risk: the options even out and even “cheese” gets a chance.',
};

export const strings = { es, en };
