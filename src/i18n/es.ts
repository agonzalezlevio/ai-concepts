export const es = {
  title: '15 conceptos de IA',
  brand: 'Conceptos de IA',
  navLabel: 'Partes',
  menu: 'Conceptos',
  close: 'Cerrar',
  tried: 'probado',
  progress: (done: number, total: number) =>
    done ? `Probaste ${done} de ${total}` : 'Toca un concepto para empezar',
  switchLang: 'English',
  heroTitle: '15 conceptos de IA que puedes probar',
  heroText:
    'Cada concepto trae una explicación corta y una demo. Empieza por la idea que sostiene a todas las demás: un modelo de lenguaje escribe eligiendo un trozo de texto a la vez.',
  tip: 'En la práctica',
  source: 'Fuente',
  sources: 'Fuentes',
  part: 'Parte',
  quizNav: 'Repaso',
  simulated:
    'Las demos son simulaciones con datos de ejemplo y funcionan en tu navegador. La única pieza real es el tokenizador del concepto 2.',
  code: 'Código en GitHub',
  parts: {
    model: ['El modelo', 'Qué es y cómo escribe'],
    context: ['El contexto', 'Qué alcanza a ver'],
    actions: ['Las acciones', 'Cómo pasa del texto a los hechos'],
    system: ['El sistema', 'Qué se construye a su alrededor'],
    safety: ['La seguridad', 'Qué puede salir mal y cómo frenarlo'],
  },
  concepts: {
    llm: {
      name: 'LLM',
      alt: 'Modelo de lenguaje grande',
      body: [
        'Un LLM recibe un texto y calcula ==qué trozo puede venir después==. Elige uno, lo agrega y repite hasta cerrar la respuesta. De esa tarea, aprendida con enormes cantidades de texto, salen el código, las traducciones y las conversaciones.',
        'La temperatura regula cuánto se arriesga al elegir. Si es baja, casi siempre gana la opción más probable. Si es alta, las raras tienen más oportunidades.',
      ],
      tip: 'Si tu modelo permite ajustarla, usa una temperatura baja para extraer datos y una más alta para buscar ideas.',
    },
    token: {
      name: 'Token',
      alt: 'La unidad de texto',
      body: [
        'El modelo lee tokens: ==trozos de texto== que pueden ser una palabra entera, media palabra o un signo. Cada trozo tiene un número, y el modelo trabaja con esos números.',
        'El límite de contexto y el precio de las API se miden en tokens, tanto los que envías como los que recibes. Cada familia de modelos corta el texto a su manera.',
      ],
      tip: 'Mide con el tokenizador de tu modelo antes de calcular costos.',
    },
    hallucination: {
      name: 'Alucinación',
      alt: 'Hallucination',
      body: [
        'El modelo genera texto probable, y ==lo probable a veces es falso==. Por eso puede darte una cita, una fecha o un enlace que no existe con la misma seguridad que uno verdadero.',
        'Darle la fuente y permitirle responder «no lo sé» reduce el problema, pero no lo elimina.',
      ],
      tip: 'Abre cada enlace y busca cada cita antes de publicarlos.',
    },
    window: {
      name: 'Ventana de contexto',
      alt: 'Context window',
      body: [
        'Es todo lo que el modelo ve al responder: instrucciones, conversación, archivos y lo que va escribiendo. ==Lo que no entra no existe para él==.',
        'Como tiene un límite de tokens, en una charla larga muchas aplicaciones descartan o resumen lo más viejo. Además, que un dato entre no garantiza que lo use bien, sobre todo si quedó en el medio de un texto muy largo.',
      ],
      tip: 'Repite los datos críticos cerca de tu pregunta, o empieza una conversación nueva.',
    },
    embeddings: {
      name: 'Embeddings',
      alt: 'Vectores de significado',
      body: [
        'Un embedding convierte un texto en una lista de números que representa su significado. Dos frases que quieren decir algo parecido ==quedan cerca==, aunque no compartan palabras.',
        'Con esa distancia se puede buscar por significado, agrupar textos o recomendar contenido similar.',
      ],
      tip: 'Combina la búsqueda por significado con la de palabras exactas: los códigos y nombres propios suelen necesitar la segunda.',
    },
    rag: {
      name: 'RAG',
      alt: 'Generación aumentada por recuperación',
      body: [
        'Antes de responder, el sistema busca información relevante y ==la pone en el contexto==. Así el modelo puede contestar sobre documentos que nunca vio al entrenarse.',
        'La calidad depende de la búsqueda. Si trae el fragmento equivocado, la respuesta sale mal aunque el modelo sea excelente.',
      ],
      tip: 'Cuando falle, mira primero qué fragmentos se recuperaron y después el prompt.',
    },
    tools: {
      name: 'Tool calling',
      alt: 'Llamada a herramientas',
      body: [
        'El modelo no ejecuta nada por sí mismo. Escribe un pedido con el nombre de una función y sus datos, ==tu programa la ejecuta== y le devuelve el resultado.',
        'Tú defines qué herramientas existen y qué recibe cada una. El modelo decide cuándo usarlas.',
      ],
      tip: 'Dale solo las herramientas que la tarea necesita y valida los datos antes de ejecutar.',
    },
    mcp: {
      name: 'MCP',
      alt: 'Model Context Protocol',
      body: [
        'Es un protocolo abierto para conectar aplicaciones de IA con herramientas y datos. Sin un estándar, cada aplicación necesita una integración distinta con cada servicio.',
        'Con MCP, ==cada servicio se conecta una sola vez== y sirve para cualquier aplicación compatible.',
      ],
      tip: 'Instala solo servidores MCP en los que confíes: pueden leer datos y ejecutar acciones.',
    },
    agent: {
      name: 'Agente',
      alt: 'Agent',
      body: [
        'Un agente es un LLM con herramientas que ==trabaja en un ciclo==: decide un paso, lo ejecuta, mira el resultado y elige el siguiente hasta cumplir el objetivo.',
        'Tú le das la meta y él arma el camino. Como no siempre sabe cuándo parar, necesita un límite de pasos, tiempo o dinero.',
      ],
      tip: 'Dale una forma de comprobar su trabajo, como una prueba que deba pasar.',
    },
    curation: {
      name: 'Context engineering',
      alt: 'Ingeniería de contexto',
      body: [
        'Consiste en decidir ==qué entra en el contexto== en cada paso y qué se queda afuera: instrucciones, archivos, resultados, memoria.',
        'Más información no siempre ayuda. El material viejo o irrelevante ocupa espacio, distrae y puede contradecir lo importante.',
      ],
      tip: 'En tareas largas, guarda notas aparte y trae cada dato cuando haga falta.',
    },
    harness: {
      name: 'Harness',
      alt: 'Lo que envuelve al modelo',
      body: [
        'Es el código que rodea al modelo: el ciclo, las herramientas, los permisos, los reintentos y el manejo del contexto. Claude Code y Codex son dos ejemplos.',
        'Por eso ==el mismo modelo== puede rendir muy distinto en dos productos.',
      ],
      tip: 'Si un agente falla, revisa el harness antes de cambiar de modelo.',
    },
    evals: {
      name: 'Evals',
      alt: 'Evaluaciones',
      body: [
        'Son pruebas que miden si tu sistema responde bien. Sin ellas, cambias un prompt y ==no sabes si mejoró o empeoró==.',
        'Se arma un conjunto de casos reales, se define qué se espera en cada uno y se corren todos con cada cambio. Cuando no hay una sola respuesta correcta, otro modelo puede hacer de juez.',
      ],
      tip: 'Empieza con pocos casos sacados de errores reales y suma uno por cada fallo nuevo.',
    },
    injection: {
      name: 'Inyección de prompts',
      alt: 'Prompt injection',
      body: [
        'El modelo recibe tus instrucciones y el contenido que lee como un mismo texto. Un atacante aprovecha eso y ==esconde órdenes en un correo, una web o un archivo== para que el asistente las obedezca.',
        'El riesgo grave aparece cuando se juntan tres cosas: contenido de desconocidos, acceso a datos privados y una forma de enviarlos afuera. Pedirle al modelo que no haga caso ayuda, pero no es una garantía.',
      ],
      tip: 'Quita al menos una de las tres. Es más confiable que cualquier frase en el prompt.',
    },
    guardrails: {
      name: 'Guardrails',
      alt: 'Barreras de protección',
      body: [
        'Son controles que revisan lo que entra al modelo y lo que sale de él. Pueden ser reglas simples, un clasificador u otro modelo.',
        'Todo filtro se equivoca hacia un lado o hacia el otro: ==si es estricto molesta a gente legítima, si es laxo deja pasar ataques==.',
      ],
      tip: 'Ajusta el umbral con ejemplos reales y no dependas de una sola barrera.',
    },
    approval: {
      name: 'Aprobación humana',
      alt: 'Human in the loop',
      body: [
        'El sistema se detiene y pide permiso antes de ciertas acciones. La decisión de diseño es ==cuándo preguntar==.',
        'Si pregunta por todo, la gente termina aceptando sin leer. Si no pregunta nunca, un error puede no tener vuelta atrás.',
      ],
      tip: 'Pide aprobación para lo irreversible: borrar, pagar, publicar o enviar.',
    },
  },
};

export type Texts = typeof es;
