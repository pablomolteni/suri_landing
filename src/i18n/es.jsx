// Spanish copy. en.jsx has the same shape. Titles may contain JSX for the gradient highlight.
// Inline links in plain strings use [text](/path).

const hl = text => <span className="gradient-text">{text}</span>

export default {
  ids: {
    servicios: 'servicios',
    proceso: 'proceso',
    audiencia: 'audiencia',
    contacto: 'contacto',
    faq: 'preguntas-frecuentes',
    comoFunciona: 'como-funciona',
    contactoDiag: 'contacto-diagnostico',
    queEs: 'que-es',
    modalidades: 'modalidades',
    equipo: 'equipo',
    escribinos: 'escribinos',
    suri: 'suri',
  },

  nav: {
    services: 'Servicios',
    how: 'Cómo trabajamos',
    forWhom: 'Para quién',
    diag: 'Diagnóstico',
    cta: 'Hablemos',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    switchLabel: 'EN',
    switchAria: 'Read this page in English',
  },

  footer: {
    tagline: 'Automatización de procesos e IA para empresas.',
    location: 'Buenos Aires, Argentina',
    servicesTitle: 'Servicios',
    services: {
      automatizacion: 'Automatización de procesos',
      capacitacion: 'Capacitación en IA',
      diagnostico: 'Diagnóstico de madurez digital',
    },
    about: 'Nosotros',
    contactTitle: 'Contacto',
    rights: 'Todos los derechos reservados.',
    motto: 'Hecho con intención, no solo con IA.',
  },

  faqDefault: {
    eyebrow: 'FAQ',
    title: <>Preguntas {hl('frecuentes')}</>,
  },

  contact: {
    eyebrow: '¿Listo para escalar?',
    title: 'Empecemos a trabajar juntos.',
    subtitle: 'Elegí cómo querés conectar con nosotros.',
    scheduleTitle: 'Agendá una reunión',
    scheduleText: 'Reservá un espacio en nuestra agenda para una llamada de 30 minutos. Sin compromiso, sin formularios.',
    scheduleBullets: ['30 minutos, sin compromiso', 'Te contamos cómo podemos ayudarte', 'Respondemos todas tus preguntas'],
    scheduleCta: 'Hablemos →',
    writeTitle: 'Escribinos',
    writeText: 'Te respondemos dentro de las 24 horas hábiles.',
    name: 'Nombre',
    namePh: 'Tu nombre',
    email: 'Correo electrónico',
    emailPh: 'tu@empresa.com',
    message: 'Comentario',
    messagePh: 'Contanos brevemente tu situación...',
    ok: '✓ Mensaje enviado. ¡Nos ponemos en contacto pronto!',
    error: 'Hubo un error al enviar. Intentá de nuevo o escribinos a ',
    sending: 'Enviando...',
    send: 'Enviar mensaje',
  },

  home: {
    hero: {
      tags: ['IA', 'AUTOMATIZACIÓN', 'PROCESOS'],
      title: 'Automatización inteligente para empresas que quieren escalar',
      subtitle: 'Convertimos procesos manuales en sistemas automáticos, eficientes y escalables. Sin complejidad técnica. Desde Buenos Aires, para empresas de todo el país y Latinoamérica.',
      primary: 'Hablemos',
      secondary: 'Ver servicios',
    },
    problem: {
      eyebrow: 'El problema',
      title: <>Las empresas crecen.<br />{hl('Los procesos no siempre acompañan.')}</>,
      subtitle: 'Tareas manuales, operación pesada y equipos sobrecargados terminan frenando el crecimiento que tu organización necesita.',
      items: [
        { title: 'Tiempo perdido', desc: 'Se pierden horas en tareas repetitivas que no aportan valor estratégico.' },
        { title: 'Operación costosa', desc: 'La operación consume más tiempo y recursos del que debería invertirse.' },
        { title: 'Información fragmentada', desc: 'Los datos viven en sistemas desconectados, dificultando la toma de decisiones.' },
        { title: 'Resistencia al cambio', desc: 'Adoptar nuevas formas de trabajar genera fricción interna que frena la transformación.' },
      ],
    },
    what: {
      eyebrow: '¿Para qué estamos?',
      title: hl('Acompañamos a las organizaciones a operar mejor.'),
      text: 'SURI ayuda a empresas a automatizar tareas repetitivas mediante flujos inteligentes e inteligencia artificial aplicada. La IA es un medio — poderoso cuando se aplica con criterio estratégico.',
      label: 'Procesos escalables',
      pillars: [
        { title: 'Simple', desc: 'Soluciones comprensibles y accesibles para todo el equipo.' },
        { title: 'Sin fricción', desc: 'Integración natural con tus sistemas, sin complejidad técnica.' },
        { title: 'Rápido', desc: 'Implementación ágil con resultados medibles desde el día uno.' },
      ],
    },
    services: {
      eyebrow: 'Servicios',
      title: <>¿En qué podemos {hl('ayudarte?')}</>,
      more: '↓ Ver más detalle',
      less: '↑ Menos detalle',
      items: [
        {
          title: 'Capacitación IA',
          tagline: 'Enseñamos haciendo, no explicando.',
          summary: 'Entrenamos a tu equipo con un enfoque 80% práctico, usando ejemplos de su propio día a día.',
          details: [
            { label: 'Curso general', desc: 'Fundamentos de IA aplicada para toda la organización.' },
            { label: 'Cursos ad-hoc', desc: 'Formación personalizada por área o equipo dentro de tu empresa.' },
            { label: 'Kit de recursos', desc: 'Consejos, herramientas e ideas que el equipo puede aplicar de inmediato.' },
          ],
          cta: 'Quiero capacitar a mi equipo',
        },
        {
          title: 'Implementación',
          tagline: 'Automatizaciones reales, funcionando en tu operación.',
          summary: 'Construimos e implementamos los flujos automáticos. También acompañamos a tu equipo si quieren desarrollarlos ellos mismos.',
          details: [
            { label: 'Desarrollo SURI', desc: 'Nosotros diseñamos, construimos e implementamos la automatización.' },
            { label: 'Mentoría técnica', desc: 'Tu equipo desarrolla la automatización y nosotros los acompañamos hora a hora.' },
            { label: 'Mantenimiento continuo', desc: 'Nos ocupamos de que las implementaciones realizadas por SURI sigan funcionando.' },
          ],
          cta: 'Quiero implementar',
        },
        {
          title: 'Diagnóstico y Evaluación',
          tagline: 'Entendemos tu operación antes de proponer cualquier cambio.',
          summary: 'Entrevistamos a tu equipo, medimos la penetración real de IA y automatización, e identificamos oportunidades con ROI concreto.',
          details: [
            { label: 'AI Readiness Score', desc: 'Medición del nivel actual de adopción de IA en tu organización.' },
            { label: 'Mapa de oportunidades', desc: 'Identificación de procesos automatizables con impacto estimado por proyecto.' },
            { label: 'Plan de implementación', desc: 'Hoja de ruta priorizada: nombre, descripción, ROI, tiempo y fecha sugerida de inicio.' },
            { label: 'Informe ejecutivo', desc: 'Documento con abstract, background, fortalezas, debilidades y recomendaciones accionables.' },
          ],
          cta: 'Quiero diagnosticar mi operación',
        },
      ],
    },
    how: {
      eyebrow: 'Metodología',
      title: <>¿Cómo {hl('trabajamos?')}</>,
      subtitle: 'Un proceso claro en tres pasos. Ordenado, medible y sin sorpresas.',
      steps: [
        { title: 'Identificamos tareas repetitivas', desc: 'Analizamos tu operación actual y mapeamos todos los procesos que consumen tiempo sin aportar valor diferencial.' },
        { title: 'Diseñamos flujos inteligentes', desc: 'Construimos la arquitectura de automatización: qué se automatiza, cómo se conecta y qué métricas vamos a medir.' },
        { title: 'Implementamos y escalamos con IA', desc: 'Ponemos a funcionar los flujos, medimos el impacto y escalamos lo que funciona. Cada entregable es tangible y evaluable.' },
      ],
      footerTitle: 'Claro · Ordenado · Medible',
      footerText: 'Cada proyecto tiene métricas definidas, plazos concretos y entregables tangibles que podés evaluar.',
    },
    forWhom: {
      eyebrow: 'Nuestro cliente',
      title: <>¿Para quién<br />{hl('es SURI?')}</>,
      text: 'Trabajamos con empresas que buscan modernizar su operación sin perder el foco en el negocio.',
      traits: [
        { title: 'Valoran el enfoque consultivo', desc: 'Prefieren un socio estratégico antes que un proveedor de tecnología.' },
        { title: 'Entienden que la eficiencia es estratégica', desc: 'Reconocen que optimizar la operación es clave para competir.' },
        { title: 'Quieren modernizar su operación', desc: 'Buscan actualizar procesos sin generar disrupción en el día a día.' },
        { title: 'Buscan optimizar presupuestos', desc: 'Necesitan hacer más con los recursos existentes.' },
        { title: 'Necesitan escalar su operación', desc: 'Quieren crecer sin incrementar costos fijos significativamente.' },
      ],
    },
    faq: {
      eyebrow: 'Preguntas frecuentes',
      title: <>Lo que más {hl('nos preguntan')}</>,
    },
  },

  diag: {
    hero: {
      tags: ['DIAGNÓSTICO', 'MADUREZ DIGITAL', 'PYMES'],
      title: '¿Qué tan preparada está tu empresa para el mundo digital?',
      subtitle: 'Nuestro diagnóstico de madurez digital evalúa 6 dimensiones clave de tu organización, mide la adopción real de tecnología e IA, y te entrega un plan de acción concreto para mejorar.',
      primary: 'Solicitar diagnóstico',
      secondary: 'Ver cómo funciona',
      imgAlt: 'Gráfico de araña con el puntaje de adopción tecnológica por dimensión',
    },
    queEs: {
      eyebrow: 'El diagnóstico',
      title: <>Un diagnóstico profesional,<br />{hl('con acciones concretas')}</>,
      subtitle: 'Evaluación integral que combina datos cuantitativos —cuestionario a múltiples niveles de la organización— con análisis cualitativo de nuestro equipo a través de entrevistas en profundidad.',
      dimensions: [
        'Operaciones y Ejecución',
        'Marketing y Ventas',
        'Administración de Recursos',
        'Madurez Digital y Disposición al Cambio',
        'Gestión del Conocimiento y Comunicación Interna',
        'Seguridad y Cumplimiento',
      ],
      note: 'Cada dimensión tiene un peso calibrado según su impacto real en PYMEs latinoamericanas.',
    },
    como: {
      eyebrow: 'Metodología',
      title: <>¿Cómo {hl('lo hacemos?')}</>,
      subtitle: 'Cuatro pasos claros, ordenados y sin sorpresas.',
      steps: [
        { title: 'Configuración', desc: 'Cargamos los datos de tu empresa y definimos quiénes participan del diagnóstico —dirección, mandos medios y operativos.' },
        { title: 'Relevamiento', desc: 'Cada participante completa un cuestionario online adaptado a su rol (15-20 min). El equipo de Suri realiza entrevistas en vivo con personas clave.' },
        { title: 'Análisis', desc: 'Procesamos las respuestas, calculamos el scoring por dimensión y nivel organizacional, y analizamos las brechas críticas.' },
        { title: 'Entrega', desc: 'Te entregamos un informe completo con diagnóstico, hallazgos y un roadmap priorizado de iniciativas de mejora.' },
      ],
      footerTitle: 'Claro · Ordenado · Medible',
      footerText: 'Cada etapa tiene responsables definidos y entregables concretos que podés evaluar.',
    },
    entregables: {
      eyebrow: 'El entregable',
      title: <>Qué vas a {hl('recibir')}</>,
      subtitle: 'Cada hallazgo viene con una recomendación concreta. No cerramos en diagnóstico negativo.',
      items: [
        { title: 'Puntaje global de adopción tecnológica', desc: 'Nivel 1 a 4, con descripción de lo que significa para tu organización.' },
        { title: 'Gráfico de araña por dimensión', desc: 'Visualización de scores en las 6 dimensiones evaluadas.' },
        { title: 'Análisis de brecha dirección-operativos', desc: 'Diferencias de percepción entre niveles jerárquicos.' },
        { title: 'Hallazgos cualitativos', desc: 'Voces anonimizadas de la organización que enriquecen el análisis.' },
        { title: 'Roadmap en 3 horizontes', desc: 'Iniciativas priorizadas para 0-3, 3-9 y 9-18 meses.' },
        { title: 'Plan de capacitaciones personalizado', desc: 'Recomendaciones ajustadas al perfil y brechas detectadas.' },
      ],
      cta: 'Solicitar diagnóstico',
      imgAlt: 'Informe de diagnóstico con el detalle del puntaje por dimensión',
    },
    auto: {
      eyebrow: 'Nuestro enfoque',
      title: <>Más que un {hl('autodiagnóstico')}</>,
      subtitle: 'Los cuestionarios de autodiagnóstico son un buen primer paso, pero tienen un límite: muestran cómo se percibe la empresa a sí misma, y esa percepción no siempre coincide con la realidad. Por eso nuestro diagnóstico combina tres miradas.',
      views: [
        { title: 'Cuestionario por rol', desc: 'Dirección, mandos medios y operativos responden por separado, y comparamos sus respuestas.' },
        { title: 'Entrevistas en profundidad', desc: 'Nuestro equipo conversa con personas clave para entender el porqué detrás de los números.' },
        { title: 'Análisis externo', desc: 'Cruzamos todo con nuestra experiencia para detectar brechas que desde adentro cuesta ver.' },
      ],
      closing: 'El resultado no es un puntaje para archivar, sino una hoja de ruta con iniciativas priorizadas.',
    },
    contact: {
      eyebrow: '¿Listo para medir?',
      title: '¿Listo para medir tu adopción tecnológica?',
      subtitle: 'Contactanos para coordinar el diagnóstico de tu empresa. En menos de un mes vamos a estar cambiando la forma de trabajar en tu empresa.',
      startTitle: 'Hacé el diagnóstico inicial',
      startText: 'Respondé las preguntas iniciales sobre tu empresa y obtené un mapa de tu adopción tecnológica en minutos. Sin reuniones, sin compromisos.',
      startBullets: ['Menos de 20 minutos', 'Resultados inmediatos y personalizados', 'Sin registrarse ni dar datos de pago'],
      startCta: 'Empezar diagnóstico →',
      messagePh: 'Contanos brevemente tu empresa y situación...',
      send: 'Solicitar diagnóstico',
    },
  },

  automatizacion: {
    hero: {
      tags: ['IMPLEMENTACIÓN'],
      title: 'Automatización de procesos con IA para pymes',
      subtitle: 'Convertimos las tareas manuales que frenan a tu equipo en flujos automáticos que funcionan solos. Vos definís qué querés resolver; lo diseñamos, lo construimos y lo dejamos funcionando.',
      primary: 'Quiero automatizar',
      secondary: 'Ver cómo trabajamos',
    },
    problem: {
      eyebrow: 'El problema',
      title: <>Tu equipo no debería estar {hl('copiando datos de un lado a otro')}</>,
      paragraphs: [
        'En la mayoría de las pymes hay horas que se van todos los días en tareas que no necesitan criterio humano: pasar pedidos de un sistema a otro, cargar facturas, responder siempre las mismas consultas, armar el mismo reporte cada lunes. Son tareas necesarias, pero no hacen crecer a la empresa.',
        'Automatizarlas no requiere cambiar todos tus sistemas ni contratar un equipo técnico. Requiere entender bien el proceso, elegir la herramienta correcta y conectarla con lo que ya usás.',
      ],
    },
    areas: {
      eyebrow: 'Qué automatizamos',
      title: <>Procesos que automatizamos en {hl('empresas como la tuya')}</>,
      items: [
        { title: 'Administración y facturación', desc: 'Carga de comprobantes, conciliaciones, recordatorios de cobro y reportes que hoy se arman a mano.' },
        { title: 'Ventas y CRM', desc: 'Registro automático de leads, seguimiento de oportunidades y asignación de consultas al vendedor que corresponde.' },
        { title: 'Atención al cliente', desc: 'Respuestas iniciales a consultas frecuentes, derivación al área correcta y asistentes con IA.' },
        { title: 'Operaciones', desc: 'Alertas de stock, actualización de planillas y sincronización entre sistemas que hoy no se hablan.' },
        { title: 'Documentos e información interna', desc: 'Clasificación de documentos, extracción de datos de PDFs y mails, y resúmenes automáticos con IA.' },
        { title: 'Reportes', desc: 'Tableros que se actualizan solos, en lugar de consolidar planillas cada semana.' },
      ],
      toolsLabel: 'Trabajamos con herramientas como',
    },
    modes: {
      eyebrow: 'Formas de trabajo',
      title: <>Lo hacemos nosotros, {hl('o acompañamos a tu equipo')}</>,
      items: [
        { title: 'Desarrollo SURI', desc: 'Nosotros diseñamos, construimos e implementamos la automatización de punta a punta. Te entregamos el flujo funcionando, documentado y medido.' },
        { title: 'Mentoría técnica', desc: 'Si tu empresa tiene gente con ganas de desarrollar sus propias automatizaciones, los acompañamos: revisamos el diseño, destrabamos problemas y transferimos el conocimiento para que el equipo gane autonomía.' },
        { title: 'Mantenimiento continuo', desc: 'Las automatizaciones necesitan ajustes cuando cambian los procesos o las herramientas. Nos ocupamos de que todo lo que implementamos siga funcionando.' },
      ],
    },
    steps: {
      eyebrow: 'Metodología',
      title: <>Un proceso claro {hl('en tres pasos')}</>,
      items: [
        { title: 'Identificamos tareas repetitivas', desc: 'Analizamos tu operación y mapeamos los procesos que consumen tiempo sin aportar valor diferencial. Priorizamos por impacto y facilidad de implementación.' },
        { title: 'Diseñamos flujos inteligentes', desc: 'Definimos qué se automatiza, cómo se conecta con tus sistemas actuales y qué métricas vamos a medir para saber si funcionó.' },
        { title: 'Implementamos y escalamos', desc: 'Ponemos los flujos en producción, medimos el impacto real y escalamos lo que funciona.' },
      ],
      footerTitle: 'Claro · Ordenado · Medible',
      footerText: 'Cada proyecto tiene métricas definidas, plazos concretos y entregables que podés evaluar.',
    },
    callout: {
      title: '¿No sabés por dónde empezar?',
      text: 'Si todavía no tenés claro qué conviene automatizar primero, el [Diagnóstico de madurez digital](/diagnostico) te da un mapa de oportunidades con el impacto estimado de cada una.',
    },
    contact: {
      eyebrow: '¿Empezamos?',
      title: 'Contanos qué tarea querés sacarle de encima a tu equipo',
      subtitle: 'Agendá una llamada de 30 minutos, sin compromiso, o escribinos y te respondemos dentro de las 24 horas hábiles.',
    },
  },

  capacitacion: {
    hero: {
      tags: ['CAPACITACIÓN IA'],
      title: 'Capacitación en inteligencia artificial para empresas',
      subtitle: 'Enseñamos haciendo, no explicando. Entrenamos a tu equipo para usar la IA en su trabajo de todos los días, con ejemplos reales de tu empresa.',
      primary: 'Quiero capacitar a mi equipo',
      secondary: 'Ver modalidades',
    },
    problem: {
      eyebrow: 'El problema',
      title: <>Todos hablan de IA. {hl('Pocos equipos saben usarla bien.')}</>,
      paragraphs: [
        'La mayoría de las personas ya probó ChatGPT u otra herramienta de IA, pero pocas la usan de forma consistente para trabajar mejor. Sin una guía, cada uno la prueba por su cuenta, los resultados son desparejos y la empresa no aprovecha lo que la IA ya puede hacer hoy.',
        'Una buena capacitación no es una charla sobre el futuro de la tecnología. Es una sesión de trabajo donde tu equipo sale sabiendo resolver tareas concretas más rápido.',
      ],
    },
    approach: {
      eyebrow: 'Nuestro enfoque',
      title: <>80% práctica, {hl('con tus propios casos')}</>,
      items: [
        { title: 'Ejemplos del día a día de tu equipo', desc: 'Antes de cada capacitación relevamos qué hace cada área, para practicar con tareas reales y no con ejemplos genéricos.' },
        { title: 'Herramientas que ya están a mano', desc: 'Trabajamos con asistentes de IA generativa de uso común, como ChatGPT y Claude.' },
        { title: 'Criterio, no solo trucos', desc: 'Enseñamos cuándo conviene usar IA, cuándo no, y cómo revisar lo que produce. Incluye buenas prácticas de privacidad y uso responsable de la información de la empresa.' },
        { title: 'Aplicación inmediata', desc: 'Cada participante se lleva ideas y recursos para usar al día siguiente.' },
      ],
    },
    formats: {
      eyebrow: 'Modalidades',
      title: <>Formatos de {hl('capacitación')}</>,
      subtitle: 'Presencial en Buenos Aires o virtual, según lo que necesite tu equipo. Grupos de hasta 15 personas para que todos practiquen.',
      items: [
        { title: 'Curso general de IA aplicada', desc: 'Fundamentos de inteligencia artificial para toda la organización: qué es, qué puede hacer hoy, cómo escribir buenas instrucciones y cómo integrarla al trabajo diario. El curso básico se dicta en 3 jornadas.' },
        { title: 'Cursos a medida por área', desc: 'Formación específica para un equipo o sector (administración, ventas, marketing, recursos humanos, operaciones), diseñada a partir de sus procesos y desafíos.' },
        { title: 'Kit de recursos', desc: 'Consejos, herramientas e ideas que el equipo puede aplicar de inmediato y consultar después de la capacitación.' },
      ],
    },
    forWhom: {
      eyebrow: 'Para quién es',
      title: <>Pensada para equipos {hl('que no son técnicos')}</>,
      text: 'No hace falta saber programar ni tener experiencia previa con IA. La capacitación está pensada para equipos de negocio, líderes que quieren entender cómo aplicar la IA en su área y empresas que quieren que la adopción sea ordenada y no improvisada.',
    },
    callout: {
      title: 'Después de la capacitación',
      text: 'Si durante la capacitación aparecen procesos que conviene automatizar, podemos ayudarte a [implementarlos](/automatizacion-de-procesos). Y si querés medir el punto de partida de toda la organización, el [Diagnóstico de madurez digital](/diagnostico) incluye un plan de capacitaciones personalizado.',
    },
    contact: {
      eyebrow: '¿Empezamos?',
      title: 'Capacitá a tu equipo para trabajar con IA',
      subtitle: 'Agendá una llamada de 30 minutos o escribinos y armamos una propuesta para tu equipo.',
    },
  },

  nosotros: {
    hero: {
      tags: ['NOSOTROS'],
      title: 'Quiénes somos',
      subtitle: 'SURI nace para que las empresas usen la inteligencia artificial con criterio: donde suma, medida y explicada para que el equipo la entienda.',
      primary: 'Hablemos',
      secondary: 'Conocé al equipo',
    },
    problem: {
      eyebrow: 'Por qué existe SURI',
      title: <>La IA es un medio, {hl('no un fin')}</>,
      paragraphs: [
        'SURI empezó en 2025 en Buenos Aires. Veíamos que muchas empresas querían usar IA pero no sabían por dónde empezar, o probaban herramientas sueltas que nunca terminaban de integrarse a su operación. Decidimos armar una consultora que primero entiende cómo trabaja cada equipo y después propone soluciones concretas y medibles.',
      ],
    },
    principles: {
      eyebrow: 'Cómo pensamos',
      title: <>Claro, ordenado {hl('y medible')}</>,
      items: [
        { title: 'Claro', desc: 'Explicamos qué vamos a hacer y por qué, sin jerga técnica.' },
        { title: 'Ordenado', desc: 'Cada proyecto tiene etapas, plazos y entregables definidos.' },
        { title: 'Medible', desc: 'Definimos desde el principio cómo vamos a saber si funcionó.' },
      ],
    },
    team: {
      eyebrow: 'Equipo',
      title: <>Quiénes están {hl('detrás')}</>,
    },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Hablamos?',
      subtitle: 'Contanos qué querés resolver y te decimos cómo te podemos ayudar.',
    },
  },
}
