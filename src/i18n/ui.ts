export interface HeroToken {
  text: string;
  tone: "ink" | "faint";
}

export interface UiStrings {
  openMenu: string;
  closeMenu: string;
  languageSwitchLabel: string;
  themeSwitchToDark: string;
  themeSwitchToLight: string;
  scheduleCall: string;
  connect: string;
  hero: {
    greetingPrefix: string;
    headlineTokens: HeroToken[];
    subline: string;
    previouslyDesignedAt: string;
  };
  interestedHeadline: [string, string];
  works: {
    myLatest: string;
    selectedWorks: string;
  };
  caseStudy: {
    allWorks: string;
    timeline: string;
    role: string;
    team: string;
    theProblem: string;
    keyDecisions: string;
    keyDecisionsSubtext: string;
    outcome: string;
    wantDeeperWalkthrough: string;
    letsTalkSpecifics: string;
    nextProject: string;
  };
  about: {
    kicker: string;
    headline: string;
    bio: (name: string, years: string) => string[];
    experienceKicker: string;
    waysOfWorkingKicker: string;
  };
  sandbox: {
    headline: string;
    subcopy: string;
  };
  notFound: {
    headline: string;
    body: string;
    backToHome: string;
  };
  actions: {
    skipToContent: string;
    copyEmail: string;
    emailCopied: string;
    backToTop: string;
    viewCase: string;
    viewWork: string;
    before: string;
    after: string;
    flowTitle: string;
    flowNote: string;
    process: string;
    enlarge: string;
    zoom: string;
  };
  footer: {
    builtWithCare: string;
  };
}

export const uiEn: UiStrings = {
  openMenu: "Open menu",
  closeMenu: "Close",
  languageSwitchLabel: "Switch language",
  themeSwitchToDark: "Switch to dark theme",
  themeSwitchToLight: "Switch to light theme",
  scheduleCall: "Schedule a call",
  connect: "Connect",
  hero: {
    greetingPrefix: "Hello! I’m",
    headlineTokens: [
      { text: "Designing complex products with", tone: "ink" },
      { text: "clarity, strategy,", tone: "faint" },
      { text: "and measurable impact.", tone: "ink" },
    ],
    subline:
      "Senior Product Designer with 6+ years of experience across FinTech, EdTech, B2B SaaS, and AI-powered platforms. From 0-to-1 discovery to scaling products, I turn complex business requirements into intuitive experiences.",
    previouslyDesignedAt: "Selected work:",
  },
  interestedHeadline: ["Interested in", "my work?"],
  works: {
    myLatest: "My latest",
    selectedWorks: "Selected works",
  },
  caseStudy: {
    allWorks: "All works",
    timeline: "Timeline",
    role: "Role",
    team: "Team",
    theProblem: "The problem",
    keyDecisions: "Key decisions",
    keyDecisionsSubtext:
      "The two or three calls that actually shaped the outcome — and the tradeoffs behind them.",
    outcome: "Outcome",
    wantDeeperWalkthrough: "Want the deeper walkthrough?",
    letsTalkSpecifics: "Let’s talk specifics.",
    nextProject: "Next project",
  },
  about: {
    kicker: "About",
    headline: "Complex products deserve simple decisions.",
    bio: (name, years) => [
      `I'm ${name}, a senior product designer with ${years} years designing 0→1 and scale-stage products — across FinTech, EdTech, B2B SaaS, and AI-driven workflows, where a confusing screen has a real cost.`,
      `My favorite problems aren't about adding a feature — they're about finding the one decision that unlocks everything else: a status nobody could see, a form nobody finished, a moment of trust nobody designed for. I work closest with product and engineering, and I care more about what shipped and changed than what shipped and looked nice in a deck.`,
      `Outside client and full-time work, I build small, sharp personal tools — partly to stay hands-on with code, partly because constraints are more fun when nobody assigned them to you.`,
    ],
    experienceKicker: "Experience",
    waysOfWorkingKicker: "Ways of working",
  },
  sandbox: {
    headline: "Small experiments, built for their own sake.",
    subcopy:
      "Not every idea needs a client or a deadline. This is where the smaller, rougher things live — prototypes, tools, and one-off explorations.",
  },
  notFound: {
    headline: "This page wandered off.",
    body: "The page you're looking for doesn't exist, or has moved.",
    backToHome: "Back to home",
  },
  actions: {
    skipToContent: "Skip to content",
    copyEmail: "Copy email",
    emailCopied: "Email copied",
    backToTop: "Back to top",
    viewCase: "View case study",
    viewWork: "View selected work",
    before: "Before",
    after: "After",
    flowTitle: "What changed",
    process: "Inside the process",
    enlarge: "Enlarge",
    zoom: "Zoom",
    flowNote: "A simplified view of the flow. Switch to compare.",
  },
  footer: {
    builtWithCare: "Built with care.",
  },
};

export const uiEs: UiStrings = {
  openMenu: "Abrir menú",
  closeMenu: "Cerrar",
  languageSwitchLabel: "Cambiar idioma",
  themeSwitchToDark: "Cambiar a tema oscuro",
  themeSwitchToLight: "Cambiar a tema claro",
  scheduleCall: "Agendar una llamada",
  connect: "Conectar",
  hero: {
    greetingPrefix: "¡Hola! Soy",
    headlineTokens: [
      { text: "Diseño productos complejos con", tone: "ink" },
      { text: "claridad, estrategia", tone: "faint" },
      { text: "e impacto medible.", tone: "ink" },
    ],
    subline:
      "Senior Product Designer con más de 6 años de experiencia en FinTech, EdTech, SaaS B2B y plataformas con IA. Del discovery 0→1 al escalado, convierto requisitos de negocio complejos en experiencias intuitivas.",
    previouslyDesignedAt: "Trabajos seleccionados:",
  },
  interestedHeadline: ["¿Interesado en", "mi trabajo?"],
  works: {
    myLatest: "Mis últimos",
    selectedWorks: "Trabajos seleccionados",
  },
  caseStudy: {
    allWorks: "Todos los trabajos",
    timeline: "Duración",
    role: "Rol",
    team: "Equipo",
    theProblem: "El problema",
    keyDecisions: "Decisiones clave",
    keyDecisionsSubtext:
      "Las dos o tres decisiones que realmente definieron el resultado — y las contrapartidas detrás de ellas.",
    outcome: "Resultado",
    wantDeeperWalkthrough: "¿Quieres el recorrido más a fondo?",
    letsTalkSpecifics: "Hablemos en detalle.",
    nextProject: "Siguiente proyecto",
  },
  about: {
    kicker: "Acerca de",
    headline: "Los productos complejos merecen decisiones simples.",
    bio: (name, years) => [
      `Soy ${name}, especialista en diseño de producto senior con ${years} años diseñando productos 0→1 escalables — en FinTech, EdTech, SaaS B2B y flujos con IA, donde una pantalla confusa tiene un costo real.`,
      `Mis problemas favoritos no son sobre añadir una función — son sobre encontrar la única decisión que desbloquea todo lo demás: un estado que nadie podía ver, un formulario que nadie terminaba, un momento de confianza que nadie diseñó. Trabajo más de cerca con producto e ingeniería, y me importa más lo que se lanzó y cambió que lo que se lanzó y se veía bien en una presentación.`,
      `Fuera del trabajo con clientes y a tiempo completo, construyo herramientas personales pequeñas y precisas — en parte para seguir con las manos en el código, en parte porque las restricciones son más divertidas cuando nadie te las asignó.`,
    ],
    experienceKicker: "Experiencia",
    waysOfWorkingKicker: "Formas de trabajar",
  },
  sandbox: {
    headline: "Pequeños experimentos, hechos por el gusto de hacerlos.",
    subcopy:
      "No toda idea necesita un cliente o una fecha límite. Aquí viven las cosas más pequeñas y menos pulidas — prototipos, herramientas y exploraciones puntuales.",
  },
  notFound: {
    headline: "Esta página se perdió por el camino.",
    body: "La página que buscas no existe, o se ha movido.",
    backToHome: "Volver al inicio",
  },
  actions: {
    skipToContent: "Saltar al contenido",
    copyEmail: "Copiar email",
    emailCopied: "Email copiado",
    backToTop: "Volver arriba",
    viewCase: "Ver caso",
    viewWork: "Ver trabajos",
    before: "Antes",
    after: "Después",
    flowTitle: "Qué cambió",
    process: "Dentro del proceso",
    enlarge: "Ampliar",
    zoom: "Zoom",
    flowNote: "Vista simplificada del flujo. Alterná para comparar.",
  },
  footer: {
    builtWithCare: "Hecho con cuidado.",
  },
};
