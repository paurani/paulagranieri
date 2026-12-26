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
  highlight?: string;
  problem: { heading: string; body: string };
  stats: { label: string; value: string }[];
  decisions: { title: string; body: string }[];
  outcome: { heading: string; body: string; metrics: { label: string; value: string }[] };
}

export const caseStudiesEn: CaseStudy[] = [
  {
    slug: "wallet-integration",
    highlight: "+78% transaction volume after the redesign",
    title: "Digital wallet + Bank Integration",
    categories: ["App", "B2C", "FinTech"],
    year: "2021 - 2022",
    coverVariant: 0,
    role: "Product Designer → promoted to Senior during the engagement",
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
      { label: "Active users before the redesign", value: "23%" },
      { label: "CSAT Rate", value: "2,8 pts" },
      { label: "Fraud cases", value: "46%" },
    ],
    decisions: [
      {
        title: "Reuse existing backend data",
        body: "Worked with Engineering to pull existing customer information instead of asking users to re-enter it, taking onboarding from three steps to one without dropping any business requirement.",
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
      body: "Following the redesign, transaction volume through the integration grew 78% — a project-level outcome, not one attributable to design decisions alone. The product later evolved into an SDK implementation.",
      metrics: [
        { label: "Transaction volume following the redesign", value: "+78%" },
        { label: "CSAT Rate", value: "+4,2 pts" },
        { label: "Fraud cases", value: "0.3%" },
      ],
    },
  },
  {
    slug: "community-k12",
    highlight: "0→1 community platform, in development",
    title: "K12 Social Community",
    categories: ["App & Web", "EdTech", "E-learning"],
    year: "2025 — Present",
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
      { label: "CSAT: not available yet, product in active development", value: "—" },
    ],
    decisions: [
      {
        title: "Build reusable interaction patterns",
        body: "Focused on interaction models that could scale across the whole community experience, instead of designing isolated flows one by one.",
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
      metrics: [],
    },
  },
  {
    slug: "merchant-business",
    highlight: "Branch paperwork to self-service, 86% adoption",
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
    highlight: "Active time tracking from 20% to 78%",
    title: "AI-Driven redesign of time & availability tracking",
    categories: ["B2B", "Web App","SaaS"],
    year: "2023",
    coverVariant: 3,
    role: "Senior Product Designer (Freelance)",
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
];

export const caseStudiesEs: CaseStudy[] = [
  {
    slug: "wallet-integration",
    highlight: "+78% en volumen de transacciones tras el rediseño",
    title: "Integración de Billetera Digital + App Bancaria",
    categories: ["App", "B2C", "FinTech"],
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
        body: "Trabajé con Ingeniería para traer la información que el banco ya tenía en vez de pedirle al usuario que la cargara otra vez, reduciendo el onboarding de tres pasos a uno sin resignar ningún requisito de negocio.",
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
      body: "Tras el rediseño, el volumen de transacciones a través de MODO creció un 78% — un resultado a nivel de proyecto, no atribuible únicamente a las decisiones de diseño. El producto continuó evolucionando hasta migrar, más adelante, a una implementación vía SDK.",
      metrics: [
        { label: "Volumen de transacciones tras el rediseño", value: "+78%" },
        { label: "Promedio CSAT", value: "+4,2 pts" },
        { label: "Casos de fraude", value: "0.3%" },
      ],
    },
  },
  {
    slug: "community-k12",
    highlight: "Plataforma de comunidad 0→1, en desarrollo",
    title: "K12 Social Community",
    categories: ["App y Web", "EdTech", "E-learning"],
    year: "2025 — Presente",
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
      { label: "CSAT: todavía no disponible, producto en desarrollo", value: "—" },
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
      metrics: [],
    },
  },
  {
    slug: "merchant-business",
    highlight: "Del papel en sucursal al autoservicio, 86% de adopción",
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
        body: "Agrupé la información según los modelos mentales de los usuarios y no según la estructura interna del negocio.",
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
    highlight: "Registro activo de horas: del 20% al 78%",
    title: "Rediseño integrando IA para trackear horas",
    categories: ["B2B", "Web App","SaaS"],
    year: "2023",
    coverVariant: 3,
    role: "Senior Product Designer (Freelance)",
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
];

export function getCaseStudy(list: CaseStudy[], slug: string) {
  return list.find((c) => c.slug === slug);
}
