const es = {
  task: '**Tarea:** corregir el cálculo del impuesto en la factura',
  pieces: [
    'El archivo que calcula la factura',
    'La regla de impuestos vigente',
    'La prueba que falla',
    'El chat completo de ayer',
    'El manual entero de la empresa',
    'La regla de impuestos de 2019',
  ],
  used: (n: number, max: number) => `${n} de ${max} tokens`,
  over: 'No entra. Algo tiene que quedar afuera.',
  empty: 'El modelo no tiene nada con qué trabajar.',
  conflict: 'Hay dos reglas de impuestos que se contradicen y el modelo puede usar la vieja.',
  missing: (list: string) => `Le falta: ${list}. Va a tener que adivinar.`,
  noise: 'Tiene lo necesario, pero el resto lo distrae y se paga igual.',
  good: 'Justo lo necesario: el archivo, la regla y la prueba para comprobar el arreglo.',
};

const en: typeof es = {
  task: '**Task:** fix the tax calculation on the invoice',
  pieces: [
    'The file that calculates the invoice',
    'The current tax rule',
    'The failing test',
    'Yesterday’s whole chat',
    'The entire company manual',
    'The 2019 tax rule',
  ],
  used: (n: number, max: number) => `${n} of ${max} tokens`,
  over: 'It does not fit. Something has to stay out.',
  empty: 'The model has nothing to work with.',
  conflict:
    'There are two tax rules that contradict each other, and the model may use the old one.',
  missing: (list: string) => `Missing: ${list}. It will have to guess.`,
  noise: 'It has what it needs, but the rest distracts it and still costs money.',
  good: 'Exactly what it needs: the file, the rule and the test to check the fix.',
};

export const strings = { es, en };
