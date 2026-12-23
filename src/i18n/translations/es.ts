import type { ProjectText, ProjectTextKey } from '@/content/projects';

const projectTexts: Record<ProjectTextKey, ProjectText> = {
  requify: {
    name: 'RequiFy',
    shortName: 'RequiFy',
    type: 'Extensión de Chrome y SPA',
    summary: 'Mocking de peticiones HTTP para no depender del backend.',
    problem:
      'El frontend se queda bloqueado cada vez que un endpoint del backend no está listo o falla.',
    contribution:
      'Construí una extensión de Chrome (Manifest V3) que intercepta las peticiones HTTP de cualquier web y devuelve respuestas simuladas, y una SPA de panel de control para gestionar las reglas por colecciones: método y patrón de URL, código de estado, retardo, cabeceras y cuerpo, con importación y exportación. No necesita backend: todo se guarda en el navegador.',
    outcome: 'Lo defendí como TFM con Matrícula de Honor (10).',
    awardBadge: 'TFM con Matrícula de Honor (10)',
    mediaDescriptions: [
      'Panel de control, con las colecciones de reglas y el editor de una respuesta',
      'Una regla activa cambia los artículos y precios de una cesta',
      'Formulario para crear una regla',
    ],
  },
  hackspain: {
    name: 'STACKSPECT',
    shortName: 'STACKSPECT',
    type: 'Hackatón · 36 h',
    summary: 'Paletizado robótico medido episodio a episodio.',
    problem:
      'Que un brazo robótico apile paquetes en un palé sin que se derrumbe, y demostrar con datos cuánto mejora la solución.',
    contribution:
      'En equipo construimos una celda simulada en la que un brazo UR10e paletiza cajas vigilando el centro de gravedad, y una plataforma de observabilidad que mide cada episodio: estabilidad, tiempo de ciclo, utilización y eventos, en directo y comparando ejecuciones entre commits. Yo trabajé en la plataforma web.',
    outcome: "1.er premio del reto de THEKER Robotics en HackSpain '26.",
    awardBadge: "1.er premio en HackSpain '26, reto de THEKER Robotics",
    mediaDescriptions: [
      'Panel de un episodio: vista del palé, indicadores y registro de eventos',
      'El brazo pasa cajas de un contenedor a un palé',
      'Panel de ejecución de la simulación',
      'El equipo, Dream Team V2, con el premio',
      'El simulador durante el hackatón',
    ],
  },
  hackudc: {
    name: 'Chatbot para Denodo',
    shortName: 'Chatbot para Denodo',
    type: 'Hackatón · 36 h',
    summary: 'Chat para consultar bases de datos en lenguaje natural.',
    problem:
      'Consultar los datos de una organización preguntando en lenguaje natural, sin escribir consultas.',
    contribution:
      'En equipo construimos un chat web que envía las preguntas al AI SDK de Denodo y muestra la respuesta con formato y tablas, con historial de conversaciones, y unos scripts que usan Gemini para describir los datos de origen y generar sus vistas en Denodo. Yo me encargué del frontend.',
    outcome: "1.er premio del reto de Denodo en HackUDC '25.",
    awardBadge: "1.er premio en HackUDC '25, reto de Denodo",
    mediaDescriptions: [
      'El chat responde con la lista de tablas y sus relaciones',
      'Pantalla de un chat nuevo',
      'El equipo con el premio de Denodo',
    ],
  },
  rubiconWeb: {
    name: 'Web de Panadería Rubicón',
    shortName: 'Web corporativa',
    type: 'Web pública',
    summary: 'Web de la panadería: catálogo, reseñas y horario.',
    problem:
      'La panadería no tenía un sitio propio donde enseñar sus productos, su horario y cómo llegar.',
    contribution:
      'Construí la web de la panadería: catálogo de productos por categorías con ficha de detalle e ingredientes, reseñas de Google, horario que indica si está abierta en ese momento, avisos puntuales y cómo llegar.',
    outcome:
      'Está en producción en panaderiarubicon.es y la panadería mantiene su contenido desde su propio panel.',
    mediaDescriptions: [
      'Portada de la web',
      'Ficha de un pan, con precio e ingredientes',
      'Sección de reseñas',
    ],
  },
  rubiconInvoices: {
    name: 'Gestión de facturas',
    shortName: 'Gestión de facturas',
    type: 'Aplicación de escritorio, privada',
    summary: 'Lee, renombra y archiva las facturas recibidas.',
    problem:
      'Clasificar a mano las facturas recibidas: abrir cada una, renombrarla y guardarla en la carpeta de su proveedor y trimestre.',
    contribution:
      'Construí una aplicación de escritorio para macOS y Windows: se arrastran PDF o fotos y la app lee con OCR el proveedor, el número, el mes y el año, renombra cada factura y la archiva en su carpeta. Si falta un dato, pregunta; lo que no puede procesar va a revisión manual y nunca sobrescribe nada. Todo se ejecuta en local.',
    outcome:
      'Se acaba la clasificación a mano: se arrastran las facturas y quedan renombradas y archivadas, sin que ningún documento salga del equipo.',
    mediaDescriptions: [
      'La aplicación pide los datos que no pudo leer, con el documento al lado',
      'Zona para arrastrar facturas y lista de las que se van a procesar',
      'Tanda terminada: tres archivadas y una a revisión manual',
    ],
  },
  rubiconCatalogue: {
    name: 'Gestión de catálogo',
    shortName: 'Gestión de catálogo',
    type: 'SPA, privada',
    summary: 'Panel para gestionar todo lo que muestra la web.',
    problem:
      'Cambiar un precio, el horario o un aviso de la web no puede depender de pedírselo a un desarrollador.',
    contribution:
      'Construí el panel desde el que la panadería gestiona su web sin tocar código: productos y categorías (alta, edición, orden y visibilidad), portada, franja de aviso con fecha de retirada, horario, equipo, reseñas y contacto.',
    outcome:
      'La panadería cambia precios, horario y avisos por su cuenta, y los cambios se publican al instante.',
    mediaDescriptions: [
      'Listado de productos, con buscador e interruptor de visibilidad',
      'Orden y visibilidad de las categorías',
      'Franja de aviso, con vista previa y fecha de retirada',
    ],
  },
};

export const spanishTranslation = {
  document: {
    title: 'Ander Varela — Frontend Developer',
    description:
      'Ander Varela, Frontend Developer en A Coruña. Construyo interfaces que no se rompen cuando el proyecto crece.',
  },
  sections: {
    home: 'Inicio',
    awards: 'Logros',
    projects: 'Proyectos',
    experience: 'Experiencia',
    education: 'Formación',
    about: 'Sobre mí',
    contact: 'Contacto',
  },
  hero: {
    role: 'Frontend Developer',
    lead: 'Trabajo en Kelea con React y TypeScript. En A Coruña, en híbrido o en remoto.',
    seeProjects: 'Ver proyectos',
    writeToMe: 'Escríbeme',
    tagline: 'Construyo interfaces que no se rompen cuando el proyecto crece.',
  },
  awards: {
    summary: 'Premios y certificación',
    firstPlaceFigure: '1.º',
    hackspain: "HackSpain '26, reto de THEKER Robotics",
    hackudc: "HackUDC '25, reto de Denodo",
    thesis: 'Matrícula de Honor en el TFM',
    cloudCertification: 'Certified Cloud Practitioner',
  },
  experience: {
    period: '2025 – hoy',
    position: 'Frontend Developer',
    detailedPeriod: 'Mayo de 2025 – actualidad',
    tenure: {
      year: 'año',
      years: 'años',
      month: 'mes',
      months: 'meses',
      and: 'y',
    },
    milestones: {
      uiComponents: {
        title: 'Componentes estandarizados',
        description:
          'Definí la base de componentes de UI con React y TypeScript estricto, para que cada pantalla nueva parta de piezas ya probadas. Resultado: menos bugs y menos horas de QA.',
      },
      globalState: {
        title: 'Estado global sin sobresaltos',
        description:
          'Diseñé el estado global con Zustand: cada vista se suscribe solo a lo que usa, sin re-renderizados innecesarios ni datos desincronizados.',
      },
      repositoryQuality: {
        title: 'Un repositorio protegido',
        description:
          'Puse las reglas para que no entre nada roto en el repositorio: commits validados con Husky y Commitlint, y tests end-to-end con Playwright.',
      },
      apiContracts: {
        title: 'Puente entre front y back',
        description:
          'Acuerdo con backend los contratos de las APIs antes de implementar, para que front y back avancen en paralelo sin bloquearse.',
      },
    },
  },
  education: {
    period: '2020 – 2026',
    mastersTitle: 'Máster Universitario en Ingeniería Informática',
    mastersInstitution: 'Universidade da Coruña',
    mastersDistinction: 'TFM con Matrícula de Honor',
    bachelorsTitle: 'Grado en Ingeniería Informática',
    bachelorsInstitution: 'Mención en Ingeniería del Software, Universidade da Coruña',
  },
  about: {
    claim: 'Trabajo para que el código sea predecible.',
    lead: 'Soy desarrollador frontend con visión full-stack. Para mí, predecible es tener componentes bien tipados, el estado bajo control y un repositorio en el que no entra nada roto.',
    body: 'Acuerdo los contratos con backend antes de implementar, entrego a clientes reales y uso la IA a diario para ir más rápido sin bajar el listón.',
    portraitDescription: 'Retrato de Ander Varela con traje negro',
    shippedProductsLabel: 'Productos entregados',
    shippedProducts: '3 para un cliente: web, panel de gestión y app de escritorio',
    spokenLanguagesLabel: 'Idiomas',
    spokenLanguages: 'Español y gallego nativos, inglés técnico',
    principlesTitle: 'Cómo trabajo',
    principles: {
      strictTyping: {
        title: 'Tipado estricto',
        description: 'TypeScript sin atajos: los errores salen al compilar, no en producción.',
      },
      accessibility: {
        title: 'Accesible desde el inicio',
        description: 'Teclado, foco visible y lectores de pantalla desde el primer componente.',
      },
      performance: {
        title: 'Rendimiento medido',
        description:
          'Imágenes optimizadas, animaciones que no bloquean y estado que no re-renderiza de más.',
      },
      testing: {
        title: 'Tests donde importan',
        description: 'Unitarios en la lógica y end-to-end en los flujos que no pueden fallar.',
      },
    },
  },
  technologies: {
    restApis: 'APIs REST',
    contracts: 'Contratos',
  },
  projects: {
    countLabel: 'proyectos',
    seeProject: 'Ver el proyecto',
    playSimulation: 'Reproducir la simulación',
    pauseSimulation: 'Pausar la simulación',
    groups: {
      thesis: {
        name: 'Trabajo de fin de máster',
        context: 'Universidade da Coruña',
      },
      hackathons: {
        name: 'Hackatones',
        context: 'Dos primeros premios, en equipo',
      },
      rubiconBakery: {
        name: 'Panadería Rubicón',
        context: 'Tres proyectos para un negocio',
      },
    },
    items: projectTexts,
  },
  projectDetail: {
    backToProjects: 'Volver a proyectos',
    problem: 'El problema',
    contribution: 'Qué hice',
    teamContribution: 'Qué hicimos',
    outcome: 'El resultado',
    technologies: 'Tecnologías',
    nextProject: 'Siguiente proyecto',
    privateNote: 'Es un proyecto privado, por eso no hay enlaces externos.',
    links: {
      web: 'Ver web',
      code: 'Ver código',
      demo: 'Ver demo',
    },
  },
  contact: {
    title: '¿Hablamos?',
    subtitle: 'Si tienes un proyecto o un puesto en el que encaje, escríbeme.',
    email: 'Email',
    copyEmail: 'Copiar email',
    emailCopied: 'Email copiado',
    downloadCurriculum: 'Descargar CV',
  },
  theme: {
    switchToLight: 'Tema claro',
    switchToDark: 'Tema oscuro',
  },
  actions: {
    menu: 'Menú',
    close: 'Cerrar',
    backToTop: 'Volver arriba',
  },
  accessibility: {
    skipToContent: 'Saltar al contenido',
    sectionsNavigation: 'Secciones',
    languageSelector: 'Idioma',
    opensInNewTab: 'se abre en una pestaña nueva',
  },
};

export type Translation = typeof spanishTranslation;
