const es = {
  questions: ['¿Cuántos días tengo para devolver algo?', '¿Envían a las islas?'],
  modes: { none: 'Sin búsqueda', good: 'Con búsqueda', bad: 'Búsqueda equivocada' },
  docs: [
    ['Devoluciones', 'Se aceptan hasta 45 días después de la entrega.'],
    ['Envíos', 'Enviamos a las islas los martes. Tarda 6 días.'],
    ['Garantía', 'Los relojes tienen 2 años de garantía.'],
    ['Devoluciones, versión 2022', 'Se aceptan hasta 15 días después de la entrega.'],
  ],
  documents: 'Documentos de la tienda',
  context: 'Contexto que recibe el modelo',
  answer: 'Respuesta',
  asked: 'Pregunta',
  answers: {
    none: ['Normalmente tienes 30 días.', 'Sí, llega en 2 o 3 días.'],
    good: ['Tienes 45 días desde la entrega.', 'Sí, los martes. Tarda 6 días.'],
    bad: ['Tienes 15 días desde la entrega.', 'No encuentro información sobre envíos a las islas.'],
  },
  say: {
    none: 'Suena razonable, pero es un invento: el modelo nunca vio los documentos.',
    good: 'Correcto: el fragmento adecuado estaba en el contexto.',
    bad: 'El modelo leyó bien lo que recibió. El error estuvo en la búsqueda.',
  },
};

const en: typeof es = {
  questions: ['How many days do I have to return something?', 'Do you ship to the islands?'],
  modes: { none: 'No search', good: 'With search', bad: 'Wrong result' },
  docs: [
    ['Returns', 'Accepted up to 45 days after delivery.'],
    ['Shipping', 'We ship to the islands on Tuesdays. It takes 6 days.'],
    ['Warranty', 'Watches have a 2-year warranty.'],
    ['Returns, 2022 version', 'Accepted up to 15 days after delivery.'],
  ],
  documents: 'The shop’s documents',
  context: 'Context the model receives',
  answer: 'Answer',
  asked: 'Question',
  answers: {
    none: ['You usually have 30 days.', 'Yes, it arrives in 2 or 3 days.'],
    good: ['You have 45 days from delivery.', 'Yes, on Tuesdays. It takes 6 days.'],
    bad: [
      'You have 15 days from delivery.',
      'I can’t find anything about shipping to the islands.',
    ],
  },
  say: {
    none: 'It sounds reasonable but it is made up: the model never saw the documents.',
    good: 'Correct: the right passage was in the context.',
    bad: 'The model read what it was given correctly. The mistake was in the search.',
  },
};

export const strings = { es, en };
