const es = {
  change: 'Cambios al prompt',
  edits: ['«Cita el documento»', '«Responde en una frase»', '«Di “no sé” si falta el dato»'],
  run: 'Correr los 10 casos',
  version: 'Versión',
  cases: 'Los mismos 10 casos',
  pass: 'Bien',
  names: [
    'saludo',
    'devolución con fotos',
    'plazo de garantía',
    'cambio de talla',
    'costo de envío',
    'horario',
    'resumen de un pedido',
    'queja larga',
    'producto que no existe',
    'despedida',
  ],
  first: 'Esta es la línea de base. Activa un cambio y corre los casos otra vez.',
  pending: 'Cambiaste el prompt. Todavía no sabes si mejoró: corre los casos.',
  diff: (fixed: string, broken: string) =>
    [fixed && `Arregló: ${fixed}.`, broken && `Rompió: ${broken}.`].filter(Boolean).join(' ') ||
    'Ningún caso cambió.',
};

const en: typeof es = {
  change: 'Prompt changes',
  edits: [
    '“Quote the document”',
    '“Answer in one sentence”',
    '“Say ‘I don’t know’ if the fact is missing”',
  ],
  run: 'Run the 10 cases',
  version: 'Version',
  cases: 'The same 10 cases',
  pass: 'Passed',
  names: [
    'greeting',
    'return with photos',
    'warranty period',
    'size exchange',
    'shipping cost',
    'opening hours',
    'order summary',
    'long complaint',
    'product that does not exist',
    'goodbye',
  ],
  first: 'This is the baseline. Turn on a change and run the cases again.',
  pending: 'You changed the prompt. You cannot tell if it got better yet: run the cases.',
  diff: (fixed: string, broken: string) =>
    [fixed && `Fixed: ${fixed}.`, broken && `Broke: ${broken}.`].filter(Boolean).join(' ') ||
    'No case changed.',
};

export const strings = { es, en };
