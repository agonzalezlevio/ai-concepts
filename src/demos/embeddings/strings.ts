const es = {
  hint: 'Toca una frase para ver sus tres vecinas más cercanas.',
  similar: (phrase: string) => `Parecido con «${phrase}»`,
  say: (a: string, b: string) =>
    `Lo más cercano a «${a}» es «${b}», y no comparten ninguna palabra. El mapa es un ejemplo en 2 dimensiones; los reales usan cientos o miles.`,
  phrases: [
    'no puedo entrar a mi cuenta',
    'se me olvidó la contraseña',
    'el acceso está bloqueado',
    'receta de pan casero',
    'cómo hornear una pizza',
    '¿cuánto dura la levadura?',
    'vuelos baratos a Lima',
    'hotel cerca de la playa',
    '¿necesito pasaporte?',
  ],
};

const en: typeof es = {
  hint: 'Tap a phrase to see its three closest neighbours.',
  similar: (phrase: string) => `Similarity to “${phrase}”`,
  say: (a: string, b: string) =>
    `The closest to “${a}” is “${b}”, and they share no words. This map is a 2-dimensional example; real ones use hundreds or thousands.`,
  phrases: [
    'I can’t get into my account',
    'forgot the password',
    'login is blocked',
    'homemade bread recipe',
    'how to bake pizza',
    'does yeast expire?',
    'cheap flights to Lima',
    'hotel near the beach',
    'do I need a passport?',
  ],
};

export const strings = { es, en };
