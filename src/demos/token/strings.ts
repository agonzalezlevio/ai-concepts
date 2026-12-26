const es = {
  label: 'Escribe tu propio texto',
  samples: ['Español', 'Inglés', 'Código', 'Emojis'],
  ids: 'Ver los números',
  loading: 'Cargando el tokenizador (2 MB)…',
  error: 'No se pudo cargar el tokenizador. Revisa tu conexión y recarga la página.',
  count: (tokens: number, chars: number) =>
    `**${tokens}** tokens para **${chars}** caracteres. Cortado con o200k_base, el tokenizador de GPT-4o.`,
  partial: 'parte de un carácter',
};

const en: typeof es = {
  label: 'Write your own text',
  samples: ['Spanish', 'English', 'Code', 'Emojis'],
  ids: 'Show the numbers',
  loading: 'Loading the tokenizer (2 MB)…',
  error: 'The tokenizer could not be loaded. Check your connection and reload the page.',
  count: (tokens: number, chars: number) =>
    `**${tokens}** tokens for **${chars}** characters. Split with o200k_base, the GPT-4o tokenizer.`,
  partial: 'part of a character',
};

export const strings = { es, en };
