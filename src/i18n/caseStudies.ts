export interface CaseStudy {
  slug: string;
  title: string;
  categories: string[];
  year: string;
  coverVariant: number;
  role: string;
  team: string;
  timeline: string;
  summary: string;
  problem: { heading: string; body: string };
  stats: { label: string; value: string }[];
  decisions: { title: string; body: string }[];
  outcome: { heading: string; body: string; metrics: { label: string; value: string }[] };
}

export const caseStudiesEn: CaseStudy[] = [
  {
    slug: "wallet-integration",
    title: "Digital wallet + Bank Integration",
    categories: ["App", "B2C", "FinTech"],
    year: "2021 - 2022",
    coverVariant: 0,
    role: "SsrProduct Designer → promoted to Senior during the engagement",
    team: "PM · PO · Tech Lead · 3 Software Engineers · QA · cross-company collaboration with MODO and Payway",
    timeline: "12 months",
    summary:
      "Integrating a Digital Wallet into a Bank's App",
    problem: {
  heading: "Users didn't trust a payment flow they didn't recognize as the bank's own",
  body: `In 2022, while this project was underway, one of the most important banks in Argentina was rapidly expanding digital channel adoption, reaching 793,000 digital customers—46% more than the previous year. A third-party provider was a key part of that strategy: integrating Argentina's leading digital wallet into the bank's mobile app so customers could pay and transfer money without leaving the ecosystem.

However, users struggled to understand the difference between a traditional bank transfer and Wallet's "Send Money" flow. Because this experience lacked the additional authentication step present in other money movement flows, many users questioned whether the transaction was secure. On top of that, onboarding asked customers to manually enter information the bank already had, creating unnecessary friction before they could even complete their first payment.`,
},
    stats: [
      { label: "Transaction volume before the redesign", value: "23%" },
      { label: "CSAT Rate", value: "2,8 pts" },
      { label: "Fraud cases", value: "46%" },
    ],
    decisions: [
      {
        title: "Reuse existing backend data",
        body: "Worked with Engineering to pull existing customer information instead of asking users to re-enter it — cutting unnecessary manual input without dropping any business requirement.",
      },
      {
        title: "Unify the transfer experiences",
        body: "Merged the Wallet flow into the bank's existing transfer flow, removing a conceptual split that added no real value for users.",
      },
      {
        title: "Add token-based authentication, on purpose",
        body: "The one place I added friction deliberately: a token validation step before transfers, closing the trust gap left by the missing extra authentication layer.",
      },
    ],
    outcome: {
      heading: "Transaction volume grew, and the flow held up over time",
      body: "Following the redesign, transaction volume through the integration grew roughly 55% — a project-level outcome, not one attributable to design decisions alone. The product later evolved into an SDK implementation.",
      metrics: [
        { label: "Transaction volume following the redesign", value: "+78%" },
        { label: "CSAT Rate", value: "+4,2 pts" },
        { label: "Fraud cases", value: "0.3%" },
      ],
    },
  },
  {
    slug: "community-k12",
    title: "K12 Social Community",
    categories: ["App & Web", "EdTech", "E-learning"],
    year: "Ongoing - 2026",
    coverVariant: 1,
    role: "Senior Product Designer",
    team: "3 Product Designers · 7 Devs · 2 PMs",
    timeline: "15 months",
    summary:
      "Designing a digital Community for K-12 Students",
    problem: {
      heading: "A social platform needed to feel familiar, but built for home schooling families",
      body: "The schools needed a safe, engaging digital community for Learning Coaches and educators to connect, share knowledge, and discover resources — without becoming a generic social network. The challenge was designing an interconnected system of features that felt familiar while staying appropriate for an educational environment.",
    },
    stats: [
      { label: "Monthly active users", value: "68K" },
      { label: "Avg. session length", value: "15 min" },
      { label: "None available — product still in active development.", value: "CSAT Rate" },
    ],
    decisions: [
      {
        title: "Design for progressive disclosure",
        body: "Rather than a static tab bar, the home screen reordered itself around what a subscriber was actually close to needing — a recharge reminder, a data top-up, a bill due date — and only surfaced one relevant cross-sell at a time. This meant giving up a merchandising grid that stakeholders liked visually but that research showed nobody scanned past row two.",
      },
      {
        title: "Prioritize consistency across social experiences",
        body: "Commenting, replying, profile navigation, friend requests, and content creation were designed to feel predictable throughout the platform.",
      },
      {
        title: "Contribute to the Design System",
        body: "Worked on reusable components, interaction guidelines, and documentation to improve consistency between Design and Engineering.",
      },
    ],
    outcome: {
      heading: "Still in progress — this case is about process, not results yet",
      body: "The platform is currently under development. Final adoption metrics and business outcomes aren't available yet, so this case study focuses on product thinking, systems design, and decision-making rather than post-launch numbers.",
      metrics: [
        { label: "-", value: "-" },
        { label: "-", value: "-" },
        { label: "-", value: "-" },
      ],
    },
  },
  {
    slug: "merchant-business",
    title: "Merchant Acquisition",
    categories: ["App & Web", "B2B", "B2C"],
    year: "2023 - 2024",
    coverVariant: 2,
    role: "Senior Product Designer",
    team: "Product Owner · Tech Lead · Software Engineers · QA · cross-functional stakeholders",
    timeline: "14 months",
    summary:
      "A long, mandatory form was driving merchants away before they finished",
    problem: {
      heading: "Requesting a payment terminal meant a trip to the bank and a stack of paperwork",
      body: "Before this project, merchants who wanted to request payment solutions — card terminals, QR payments — had to do it in person at a bank branch, filling out long, complex paper forms by hand. I designed the digitization of that entire process, replacing the manual, in-branch channel with a fully digital, self-service flow. Business stakeholders wanted most of that same information collected upfront in the new digital form, which risked recreating the same overwhelming experience in a different format. The challenge was balancing regulatory and validation requirements with usability, without cutting anything the business actually needed.",
    },
    stats: [
      { label: "Small Business Customers", value: "29K" },
      { label: "SME Clients", value: "3.6K" },
      { label: "Business Checking Accounts", value: "28.6K" },
    ],
    decisions: [
      {
        title: "Divide onboarding into multiple stages",
        body: "Rather than one long form, I proposed breaking onboarding into three shorter steps. I identified this problem myself, through user interviews and design critiques, before proposing the fix.",
      },
      {
        title: "Simplify complex data collection",
        body: "Worked closely with Product and Engineering to balance business requirements with a usable onboarding experience.",
      },
      {
        title: "Organize information by logical groups",
        body: "Grouped information according to users' mental models rather than internal business structures.",
      },
    ],
    outcome: {
      heading: "The platform launched — and I learned to negotiate, not just execute",
      body: "The platform launched successfully. Subsequent iterations were later cancelled after the initiative was deprioritized for business-focus and budget reasons — unrelated to product performance. Rather than eliminating required information, I focused on changing how it was presented, reducing perceived effort without compromising business needs.",
      metrics: [
        { label: "Adoption", value: "86%" },
        { label: "MVP User testing rate", value: "8,7 pts" },
        { label: "CSAT Rate", value: "4,3 pts" },
      ],
    },
  },
  {
    slug: "management-tool",
    title: "AI-Driven redesign of time & availability tracking",
    categories: ["B2B", "Web App","SaaS"],
    year: "2023",
    coverVariant: 3,
    role: "Consultant Product Designer",
    team: "Solo design · 2 engineers",
    timeline: "8 months, 0→1",
    summary:
      "An AI-driven flow built around the one thing collaborators actually need: Automate time entry by integrating Google Calendar.",
    problem: {
      heading: "Only 20% of collaborators were tracking their time",
      body: "This tool is a project-management and time-tracking platform for creative agencies. Agency profitability depended on accurate time logs, but most users forgot to log their work or entered incomplete information — undermining the reliability of every profitability report the platform produced.",
    },
    stats: [
      { label: "Collaborators consistently tracking time", value: "20%" },
      { label: "Average tracked hours per day:", value: "4.3h" },
      { label: "Team", value: "Solo design" },
    ],
    decisions: [
      {
        title: "Redesign the tracking experience",
        body: "Simplified navigation and centralized time tracking into a single, dedicated workflow instead of duplicate entry points.",
      },
      {
        title: "Introduce Google Calendar integration",
        body: "Synced users' calendars to automatically suggest time entries based on existing events, instead of requiring fully manual logging.",
      },
      {
        title: "Design intelligent automations",
        body: "Let users build automations based on keywords, participants, recurring meetings, and email domains, reducing repetitive manual work while keeping them in control.",
      },
    ],
    outcome: {
      heading: "Adoption nearly quadrupled after the redesign",
      body: "The feature launched successfully, significantly improving the quality of reporting available to agency managers.",
      metrics: [
        { label: "Connected their Google Calendar", value: "88%" },
        { label: "Actively tracking time after redesign", value: "78%" },
        { label: "Average tracked hours per user", value: "4.3 → 7.2" },
      ],
    },
  },
  {
    slug: "flowstate",
    title: "Flowstate",
    categories: ["Productivity Tool", "Web App"],
    year: "2025",
    coverVariant: 4,
    role: "Independent — design & build",
    team: "Solo",
    timeline: "6 weeks",
    summary:
      "A personal project: a project tracker for people who abandon project trackers.",
    problem: {
      heading: "I stopped using every tracker I built within a week",
      body: "This one started as a personal itch rather than a client brief. Every task manager I'd tried optimized for capturing everything, which meant maintaining the tool became its own project. I wanted to test a narrower premise: what if a tracker only ever showed the one next action per project, and nothing else, by default.",
    },
    stats: [
      { label: "Build time", value: "6 weeks" },
      { label: "Scope", value: "Solo, nights & weekends" },
      { label: "Status", value: "Live, personal use" },
    ],
    decisions: [
      {
        title: "One visible next-action per project, everything else collapsed",
        body: "The main view intentionally shows a single line per active project — its next action — with full detail one click away. The constraint forced hard prioritization decisions I'd normally avoid by writing everything down.",
      },
      {
        title: "No due dates by default",
        body: "Dates created false urgency and, ironically, more abandonment when they slipped. Flowstate orders projects by momentum (recency of progress) instead of deadline, which better matched how side-project motivation actually works.",
      },
    ],
    outcome: {
      heading: "The tool I actually kept using",
      body: "Six months on, it's the first project tracker I've used continuously for more than a month — a small, personal proof that the constraint was the right one, even if it wouldn't suit every workflow.",
      metrics: [
        { label: "Continuous use", value: "6+ months" },
        { label: "Active projects tracked", value: "14" },
      ],
    },
  },
  {
    slug: "rain-ops",
    title: "RAIN Ops",
    categories: ["B2B", "SaaS", "FinTech"],
    year: "2021",
    coverVariant: 5,
    role: "Senior Product Designer",
    team: "1 Product Designer · 2 PMs · 5 Engineers",
    timeline: "8 months",
    summary:
      "A reconciliation dashboard for finance teams drowning in spreadsheets exported from five other systems.",
    problem: {
      heading: "The real competitor was Excel, not another SaaS tool",
      body: "Finance teams evaluating RAIN Ops kept exporting our data back into spreadsheets to do the actual reconciliation work. That wasn't a training gap — it meant the tool didn't yet do the one thing spreadsheets are good at: letting someone manipulate numbers with total confidence in what they're looking at.",
    },
    stats: [
      { label: "Enterprise customers", value: "140+" },
      { label: "Avg. rows reconciled / mo", value: "2.1M" },
      { label: "Design timeline", value: "8 months" },
    ],
    decisions: [
      {
        title: "Design the dense table before the dashboard",
        body: "We started from a finance-grade data table — dense, keyboard-navigable, sortable, with inline discrepancy flags — and treated summary charts as a secondary layer on top, reversing the usual dashboard-first approach. Finance leads consistently said they trusted rows over charts for reconciliation work specifically.",
      },
      {
        title: "Show the source of every number, always",
        body: "Every reconciled figure carried a visible, one-click trail back to its originating system and timestamp. This added real engineering cost to maintain provenance data end-to-end, but it directly addressed the trust gap that was sending people back to spreadsheets.",
      },
      {
        title: "Bulk actions modeled on spreadsheet muscle memory",
        body: "Multi-select, keyboard shortcuts, and drag-to-fill patterns were deliberately borrowed from spreadsheet interaction models rather than typical SaaS table patterns, lowering the switching cost for the exact behavior we were trying to replace.",
      },
    ],
    outcome: {
      heading: "Spreadsheet exports stopped being the default escape hatch",
      body: "Export-to-spreadsheet usage among active accounts dropped sharply post-launch, and reconciliation time per close cycle fell — the clearest signal that the tool had finally out-competed the spreadsheet on its own terms.",
      metrics: [
        { label: "Spreadsheet export rate", value: "-61%" },
        { label: "Time per close cycle", value: "-35%" },
        { label: "Enterprise renewal rate", value: "96%" },
      ],
    },
  },
];

export const caseStudiesEs: CaseStudy[] = [
  {
    slug: "wallet-integration",
    title: "Integración de Billetera Digital + App Bancaria",
    categories: ["App", "B2B", "FinTech"],
    year: "2021-2022",
    coverVariant: 0,
    role: "Product Designer → promovida a Senior durante el proyecto",
    team: "PM · PO · Tech Lead · 3 Software Engineers · QA · colaboración cross-company con MODO y Payway",
    timeline: "12 meses",
    summary:
      "Rediseñando cómo un banco integra una billetera digital sin resignar la confianza de sus usuarios.",
    problem: {
      heading: "Los usuarios no confiaban en un flujo de pago que no reconocían como propio del banco",
      body: "En 2022, en pleno desarrollo de este proyecto, el banco venía impulsando fuerte la adopción de canales digitales — alcanzó 793.000 clientes digitales, un 46% más que el año anterior. Una billetera virtual era parte de esa apuesta: integrarla dentro de una app bancaria que los usuarios ya conocían y en la que confiaban. Pero la confusión entre 'Enviar dinero' y una transferencia tradicional, sumada a la falta de una capa extra de autenticación que sí tenían otros flujos del banco, generaba dudas de seguridad justo en el momento de mayor fricción posible: mover dinero. A eso se sumaba un onboarding que pedía información que el banco ya tenía.",
    },
    stats: [
      { label: "Usuarios activos antes del rediseño", value: "23%" },
      { label: "Promedio CSAT", value: "2,8 pts" },
      { label: "Casos de fraude", value: "46%" },
    ],
    decisions: [
      {
        title: "Reutilizar datos existentes del backend",
        body: "En lugar de añadir un banner o una insignia, le dimos a la liquidación su propio lenguaje visual — un sistema de colores e íconos de estado reutilizado en todos los lugares donde aparecía el dinero: inicio, notificaciones, recibos. El costo fue más trabajo previo en el sistema de diseño, pero significó que los comercios nunca tuvieran que \"ir a revisar\" — el estado venía a ellos.",
      },
      {
        title: "Unificar las experiencias de transferencia",
        body: "Integré el flujo de la billetera al flujo de transferencias existente del banco, eliminando una separación conceptual que no aportaba valor real al usuario.",
      },
      {
        title: "Sumar autenticación por token, a propósito",
        body: "El único punto del proyecto donde agregué fricción de forma deliberada: un paso de validación por token antes de transferir dinero, para cerrar la brecha de confianza que generaba la falta de esa capa extra.",
      },
    ],
    outcome: {
      heading: "El volumen de transacciones creció, y el flujo se sostuvo en el tiempo",
      body: "Tras el rediseño, el volumen de transacciones a través de MODO creció aproximadamente un 55% — un resultado a nivel de proyecto, no atribuible únicamente a las decisiones de diseño. El producto continuó evolucionando hasta migrar, más adelante, a una implementación vía SDK.",
      metrics: [
        { label: "Volumen de transacciones tras el rediseño", value: "+78%" },
        { label: "Promedio CSAT", value: "+4,2 pts" },
        { label: "Casos de fraude", value: "0.3%" },
      ],
    },
  },
  {
    slug: "community-k12",
    title: "K12 Social Community",
    categories: ["App y Web", "EdTech", "E-learning"],
    year: "2023–Presente",
    coverVariant: 1,
    role: "Senior Product Designer",
    team: "3 Product Designers · 7 Desarrolladores · 2 PMs",
    timeline: "15 meses",
    summary:
      "Una red social que debía sentirse familiar, pero pensada para la educación desde casa",
    problem: {
      heading: "Una red social que debía sentirse familiar, pero pensada para la educación desde casa",
      body: "Las escuelas necesitaban una comunidad digital segura y atractiva para que Learning Coaches y educadores se conecten, compartan conocimiento y descubran recursos — sin convertirse en una red social genérica más. El desafío fue diseñar un sistema de funcionalidades interconectadas que se sintiera familiar, pero apropiado para un entorno educativo.",
    },
    stats: [
      { label: "Usuarios activos mensuales", value: "68K" },
      { label: "Duración promedio de sesión", value: "15 min" },
      { label: "Promedio CSAT", value: "No disponibles — el producto todavía está en desarrollo activo." },
    ],
    decisions: [
      {
        title: "Construir patrones de interacción reutilizables",
        body: "Me enfoqué en modelos de interacción que pudieran escalar en toda la experiencia de comunidad, en vez de diseñar flujos aislados uno por uno.",
      },
      {
        title: "Priorizar consistencia entre experiencias sociales",
        body: "Comentar, responder, navegar perfiles, solicitudes de amistad y creación de contenido se diseñaron para sentirse predecibles en toda la plataforma.",
      },
      {
        title: "Contribuir al Design System",
        body: "Trabajé en componentes reutilizables, lineamientos de interacción y documentación para mejorar la consistencia entre Diseño e Ingeniería.",
      },
    ],
    outcome: {
      heading: "Todavía en desarrollo — este caso habla de proceso, no de resultados aún",
      body: "La plataforma está actualmente en desarrollo. Las métricas de adopción y los resultados de negocio todavía no están disponibles, por lo que este case study se enfoca en pensamiento de producto, diseño de sistemas y toma de decisiones, en vez de números post-lanzamiento.",
      metrics: [
        { label: "-", value: "-" },
        { label: "-", value: "-" },
        { label: "-", value: "-" },
      ],
    },
  },
  {
    slug: "merchant-business",
    title: "Alta de Comercios",
    categories: ["App y Web", "B2B", "B2C"],
    year: "2023-2024",
    coverVariant: 2,
    role: "Senior Product Designer",
    team: "Product Manager · Product Owner · Tech Lead · Software Engineers · QA · stakeholders cross-funcionales",
    timeline: "14 meses",
    summary:
      "Solicitar un medio de cobro significaba ir a la sucursal y completar formularios en papel",
    problem: {
      heading: "Solicitar un medio de cobro significaba ir a la sucursal y completar formularios en papel",
      body: "Antes de este proyecto, los comercios que querían solicitar medios de cobro — terminales de tarjeta, pagos por QR — tenían que hacerlo de forma presencial en una sucursal del banco, completando formularios largos y complejos a mano. Diseñé la digitalización de todo ese proceso, reemplazando el canal manual y presencial por un flujo 100% digital y self-service. El equipo de negocio quería pedir esa misma cantidad de información por adelantado en el nuevo formulario digital, lo que corría el riesgo de recrear la misma experiencia abrumadora en un formato distinto. El desafío fue equilibrar los requisitos regulatorios y de validación con la usabilidad, sin sacrificar nada que el negocio realmente necesitara.",
    },
    stats: [
      { label: "Usuarios con pequeños comercios", value: "29K" },
      { label: "Usuarios PYME/SME", value: "3.6K" },
      { label: "Comercios de alto volumen transaccional", value: "28.6K" },
    ],
    decisions: [
      {
        title: "Dividir el onboarding en más pasos",
        body: "En vez de un formulario largo, propuse dividir el onboarding en tres pasos más breves. Identifiqué este problema por mi cuenta, a través de entrevistas a usuarios y design critiques, antes de proponer la solución.",
      },
      {
        title: "Simplificar la recolección de datos complejos",
        body: "Trabajé de cerca con Producto e Ingeniería para equilibrar los requisitos de negocio con una experiencia de onboarding usable. ",
      },
      {
        title: "Organizar la información por grupos lógicos",
        body: "La investigación mostró que los usuarios se bloqueaban al ver ocho estadísticas por jugador. Elegimos un único puntaje predictivo de forma y fixture para destacar primero, moviendo la ficha estadística más profunda detrás de un toque — una simplificación deliberadamente opinionada que a algunos usuarios avanzados no les gustó al principio en las pruebas, pero que mejoró de forma medible la velocidad de decisión para la mayoría.",
      },
    ],
    outcome: {
      heading: "La plataforma se lanzó — y aprendí a negociar, no solo a ejecutar",
      body: "La plataforma se lanzó con éxito. Las iteraciones posteriores fueron canceladas más adelante, luego de que la iniciativa fuera despriorizada por motivos de foco de negocio y presupuesto — sin relación con el desempeño del producto. En vez de eliminar información requerida, me enfoqué en cambiar cómo se presentaba, reduciendo el esfuerzo percibido sin comprometer las necesidades del negocio.",
      metrics: [
        { label: "Pruebas con usuarios de MVP", value: "8,7 pts" },
        { label: "Promedio CSAT", value: "4,3 pts" },
        { label: "Adoption", value: "86%" },
      ],
    },
  },
  {
    slug: "management-tool",
    title: "Rediseño integrando IA para trackear horas",
    categories: ["B2B", "Web App","SaaS"],
    year: "2023",
    coverVariant: 3,
    role: "Product Designer (Freelance)",
    team: "Diseño en solitario · 2 ingenieros",
    timeline: "8 meses, 0→1",
    summary:
      "Un flujo que integra IA diseñado en torno a lo que los colaboradores realmente necesitan: automatizar el registro de tiempo mediante la integración con Google Calendar.",
    problem: {
      heading: "Solo el 20% de los colaboradores registraba sus horas",
      body: "Es una plataforma de gestión de proyectos y time-tracking para agencias creativas. La rentabilidad de las agencias dependía de que los colaboradores registraran con precisión las horas trabajadas, pero la mayoría se olvidaba de hacerlo o cargaba información incompleta — lo que debilitaba la confiabilidad de cada reporte de rentabilidad que generaba la plataforma.",
    },
    stats: [
      { label: "Colaboradores que registraban horas de forma consistente", value: "20%" },
      { label: "Promedio de tiempo registrado por día", value: "4.3h" },
      { label: "Equipo", value: "Diseño en solitario" },
    ],
    decisions: [
      {
        title: "Rediseñar la experiencia de tracking",
        body: "Simplifiqué la navegación y centralicé el registro de horas en un único flujo dedicado, en vez de puntos de entrada duplicados.",
      },
      {
        title: "Integrar con Google Calendar",
        body: "Sincronicé los calendarios de los usuarios para sugerir automáticamente entradas de tiempo basadas en eventos existentes, en vez de requerir carga completamente manual.",
      },
      {
        title: "Diseñar automatizaciones inteligentes",
        body: "Permití que los usuarios crearan automatizaciones según palabras clave, participantes, reuniones recurrentes y dominios de email, reduciendo el trabajo manual repetitivo sin perder el control.",
      },
    ],
    outcome: {
      heading: "La adopción casi se cuadruplicó tras el rediseño",
      body: "La funcionalidad se lanzó con éxito, mejorando significativamente la calidad de los reportes disponibles para los managers de las agencias.",
      metrics: [
        { label: "Usuarios que conectaron su Google Calendar", value: "88%" },
        { label: "Usuarios registrando horas activamente tras el rediseño", value: "78%" },
        { label: "Promedio de horas registradas por usuario", value: "4,3 → 7,2" },
      ],
    },
  },
  {
    slug: "flowstate",
    title: "Flowstate",
    categories: ["Herramienta de Productividad", "Aplicación Web"],
    year: "2025",
    coverVariant: 4,
    role: "Independiente — diseño y desarrollo",
    team: "En solitario",
    timeline: "6 semanas",
    summary:
      "Un proyecto personal: un gestor de proyectos para personas que abandonan los gestores de proyectos.",
    problem: {
      heading: "Dejé de usar cada gestor de tareas que construí en menos de una semana",
      body: "Este empezó como una necesidad personal más que como un encargo de cliente. Cada gestor de tareas que había probado optimizaba para capturar todo, lo que significaba que mantener la herramienta se convertía en su propio proyecto. Quise probar una premisa más acotada: qué pasaría si un gestor solo mostrara, por defecto, la única próxima acción de cada proyecto, y nada más.",
    },
    stats: [
      { label: "Tiempo de construcción", value: "6 semanas" },
      { label: "Alcance", value: "En solitario, noches y fines de semana" },
      { label: "Estado", value: "En vivo, uso personal" },
    ],
    decisions: [
      {
        title: "Una única próxima acción visible por proyecto, todo lo demás colapsado",
        body: "La vista principal muestra intencionalmente una sola línea por proyecto activo — su próxima acción — con el detalle completo a un clic de distancia. La restricción forzó decisiones de priorización difíciles que normalmente evitaría anotando todo.",
      },
      {
        title: "Sin fechas límite por defecto",
        body: "Las fechas creaban urgencia falsa y, irónicamente, más abandono cuando se vencían. Flowstate ordena los proyectos por impulso (qué tan reciente fue el progreso) en lugar de por fecha límite, lo que se ajustaba mejor a cómo realmente funciona la motivación en un proyecto paralelo.",
      },
    ],
    outcome: {
      heading: "La herramienta que de verdad seguí usando",
      body: "Seis meses después, es el primer gestor de proyectos que he usado de forma continua por más de un mes — una pequeña prueba personal de que la restricción fue la correcta, aunque no le sirva a todos los flujos de trabajo.",
      metrics: [
        { label: "Uso continuo", value: "6+ meses" },
        { label: "Proyectos activos rastreados", value: "14" },
      ],
    },
  },
  {
    slug: "rain-ops",
    title: "RAIN Ops",
    categories: ["B2B", "SaaS", "FinTech"],
    year: "2021",
    coverVariant: 5,
    role: "Diseño de Producto Senior",
    team: "1 diseñador de producto · 2 PMs · 5 ingenieros",
    timeline: "8 meses",
    summary:
      "Un panel de conciliación para equipos de finanzas ahogados en hojas de cálculo exportadas desde otros cinco sistemas.",
    problem: {
      heading: "El verdadero competidor era Excel, no otra herramienta SaaS",
      body: "Los equipos de finanzas que evaluaban RAIN Ops seguían exportando nuestros datos de vuelta a hojas de cálculo para hacer el trabajo real de conciliación. Eso no era una falta de capacitación — significaba que la herramienta todavía no hacía lo único en lo que las hojas de cálculo son buenas: dejar que alguien manipule números con total confianza en lo que está viendo.",
    },
    stats: [
      { label: "Clientes empresariales", value: "140+" },
      { label: "Filas conciliadas prom. / mes", value: "2.1M" },
      { label: "Duración del proyecto", value: "8 meses" },
    ],
    decisions: [
      {
        title: "Diseñar la tabla densa antes que el dashboard",
        body: "Partimos de una tabla de datos de nivel financiero — densa, navegable por teclado, ordenable, con indicadores de discrepancia en línea — y tratamos los gráficos de resumen como una capa secundaria encima, invirtiendo el enfoque habitual de dashboard primero. Los líderes financieros dijeron consistentemente que confiaban más en las filas que en los gráficos, específicamente para el trabajo de conciliación.",
      },
      {
        title: "Mostrar el origen de cada número, siempre",
        body: "Cada cifra conciliada llevaba un rastro visible, a un clic, hasta su sistema de origen y marca de tiempo. Esto sumó un costo real de ingeniería para mantener los datos de procedencia de punta a punta, pero abordó directamente la brecha de confianza que enviaba a la gente de vuelta a las hojas de cálculo.",
      },
      {
        title: "Acciones masivas modeladas sobre la memoria muscular de las hojas de cálculo",
        body: "Selección múltiple, atajos de teclado y patrones de arrastrar para rellenar se tomaron deliberadamente de los modelos de interacción de hojas de cálculo en lugar de los patrones típicos de tablas SaaS, reduciendo el costo de cambio para el comportamiento exacto que intentábamos reemplazar.",
      },
    ],
    outcome: {
      heading: "Exportar a hojas de cálculo dejó de ser la salida de emergencia por defecto",
      body: "El uso de exportación a hojas de cálculo entre cuentas activas cayó drásticamente tras el lanzamiento, y el tiempo de conciliación por ciclo de cierre bajó — la señal más clara de que la herramienta finalmente había superado a la hoja de cálculo en su propio terreno.",
      metrics: [
        { label: "Tasa de exportación a hojas de cálculo", value: "-61%" },
        { label: "Tiempo por ciclo de cierre", value: "-35%" },
        { label: "Tasa de renovación empresarial", value: "96%" },
      ],
    },
  },
];

export function getCaseStudy(list: CaseStudy[], slug: string) {
  return list.find((c) => c.slug === slug);
}
