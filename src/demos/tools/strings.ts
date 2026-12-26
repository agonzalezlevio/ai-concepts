const es = {
  available: 'Herramientas que le das',
  tools: ['Clima', 'Calculadora', 'Mensajes'],
  questions: [
    '¿Llevo paraguas hoy en Bogotá?',
    '¿Cuánto es el 18 % de 2450?',
    'Avísale a Marta que llego tarde',
  ],
  you: 'Tú',
  model: 'Modelo',
  program: 'Tu programa',
  next: 'Siguiente paso',
  again: 'Ver de nuevo',
  answers: ['Sí, llévalo: hay lluvia y 14 °C.', 'Son 441.', 'Listo, Marta ya tiene tu mensaje.'],
  missing: [
    'No tengo cómo consultar el clima de hoy.',
    'Puedo estimarlo, pero sin calculadora podría equivocarme.',
    'No puedo enviar mensajes. Te dejo un borrador para copiar.',
  ],
  messageText: 'Llego tarde',
  say: [
    'Llega tu pregunta.',
    'El modelo escribe un pedido. Todavía no pasó nada.',
    'Tu programa ejecuta la función y devuelve el resultado.',
    'El modelo lee el resultado y te contesta.',
  ],
  without: 'Sin esa herramienta, el modelo solo puede escribir texto.',
};

const en: typeof es = {
  available: 'Tools you give it',
  tools: ['Weather', 'Calculator', 'Messages'],
  questions: [
    'Do I need an umbrella in Bogotá today?',
    'What is 18% of 2450?',
    'Tell Marta I am running late',
  ],
  you: 'You',
  model: 'Model',
  program: 'Your program',
  next: 'Next step',
  again: 'Watch again',
  answers: [
    'Yes, take it: it is raining and 14 °C.',
    'It is 441.',
    'Done, Marta has your message.',
  ],
  missing: [
    'I have no way to check today’s weather.',
    'I can estimate it, but without a calculator I could be wrong.',
    'I cannot send messages. Here is a draft you can copy.',
  ],
  messageText: 'Running late',
  say: [
    'Your question comes in.',
    'The model writes a request. Nothing has happened yet.',
    'Your program runs the function and returns the result.',
    'The model reads the result and answers you.',
  ],
  without: 'Without that tool, all the model can do is write text.',
};

export const strings = { es, en };
