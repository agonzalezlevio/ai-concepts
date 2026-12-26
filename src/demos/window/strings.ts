const es = {
  size: 'Tamaño de la ventana',
  summarize: 'Resumir lo que no entra',
  outside: 'Quedó afuera',
  inside: 'Lo que el modelo ve',
  system: ['Instrucciones', 'Responde corto y con amabilidad.'],
  summary: ['Resumen', 'Tiene alergia al maní. Compartió su agenda.'],
  you: 'Tú',
  model: 'Modelo',
  chat: [
    'Tengo alergia al maní.',
    'Anotado, lo tendré en cuenta.',
    'Te paso mi agenda de la semana.',
    'Tienes libre el jueves por la noche.',
    'Quiero cenar algo tailandés.',
    'El jueves a las 8, entonces.',
    '¿Qué plato me recomiendas?',
  ],
  safe: 'Respuesta: «Curry verde, sin maní». El dato de la alergia sigue a la vista.',
  unsafe:
    'Respuesta: «Pad thai con maní tostado». La alergia quedó fuera de la ventana y el modelo no lo sabe.',
  note: (used: number, size: number) => `${used} de ${size} tokens`,
};

const en: typeof es = {
  size: 'Window size',
  summarize: 'Summarize what does not fit',
  outside: 'Left outside',
  inside: 'What the model sees',
  system: ['Instructions', 'Answer briefly and kindly.'],
  summary: ['Summary', 'Has a peanut allergy. Shared a calendar.'],
  you: 'You',
  model: 'Model',
  chat: [
    'I am allergic to peanuts.',
    'Noted, I will keep it in mind.',
    'Here is my calendar for the week.',
    'You are free on Thursday night.',
    'I want Thai food for dinner.',
    'Thursday at 8, then.',
    'Which dish do you recommend?',
  ],
  safe: 'Answer: “Green curry, no peanuts.” The allergy is still in view.',
  unsafe:
    'Answer: “Pad thai with roasted peanuts.” The allergy fell out of the window and the model does not know.',
  note: (used: number, size: number) => `${used} of ${size} tokens`,
};

export const strings = { es, en };
