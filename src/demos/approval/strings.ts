const es = {
  question: '¿Cuándo pregunta el agente?',
  modes: { always: 'Siempre', risky: 'Solo en lo irreversible', never: 'Nunca' },
  actions: [
    'Leer el informe de ventas',
    'Buscar en la documentación',
    'Editar un borrador',
    'Enviar un correo a 2000 clientes',
    'Correr las pruebas',
    'Borrar la copia de seguridad',
    'Crear una rama nueva',
    'Pagar una factura de $340',
  ],
  ask: 'Pregunta',
  auto: 'Sigue solo',
  danger: 'Lo hace sin preguntar',
  say: {
    always:
      'Te interrumpe **8** veces, 5 de ellas por cosas que se pueden deshacer. A la quinta, muchos aceptan sin leer.',
    risky: 'Te interrumpe **3** veces, justo donde un error no se puede deshacer.',
    never: 'No te interrumpe, pero **3** acciones irreversibles ocurren sin que nadie las vea.',
  },
};

const en: typeof es = {
  question: 'When does the agent ask?',
  modes: { always: 'Always', risky: 'Only if it can’t be undone', never: 'Never' },
  actions: [
    'Read the sales report',
    'Search the documentation',
    'Edit a draft',
    'Email 2,000 customers',
    'Run the tests',
    'Delete the backup',
    'Create a new branch',
    'Pay a $340 invoice',
  ],
  ask: 'Asks',
  auto: 'Goes ahead',
  danger: 'Does it without asking',
  say: {
    always:
      'It interrupts you **8** times, 5 of them for things that can be undone. By the fifth, many people accept without reading.',
    risky: 'It interrupts you **3** times, exactly where a mistake cannot be undone.',
    never: 'It never interrupts you, but **3** irreversible actions happen with nobody watching.',
  },
};

export const strings = { es, en };
