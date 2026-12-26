export interface ContactLink {
  label: string;
  href: string;
  /** Prompts a file download instead of opening the link. */
  download?: boolean;
}

export interface SiteContent {
  name: string;
  role: string;
  yearsExperience: string;
  companies: { name: string; href: string }[];
  email: string;
  scheduleCallHref: string;
  linkedinHref: string;
  contactLinks: ContactLink[];
  nav: { label: string; to: string }[];
  experience: { company: string; role: string; period: string; note: string }[];
  skillGroups: { title: string; items: string[] }[];
}

export const siteEn: SiteContent = {
  name: "Paula G. Ranieri",
  role: "Senior Product Designer",
  yearsExperience: "6+",
  companies: [
    { name: "K12 Social Community", href: "/work/community-k12" },
    { name: "Digital Wallet", href: "/work/wallet-integration" },
    { name: "Merchant Platform", href: "/work/merchant-business" },
    { name: "AI-driven time tracking", href: "/work/management-tool" },
  ],
  email: "paulagonzalezranieri@gmail.com",
  scheduleCallHref: "https://calendar.app.google/meoZyyGJ9xpNkko38",
  linkedinHref: "https://www.linkedin.com/in/paula-g-ranieri/",
  contactLinks: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/paula-g-ranieri/" },
    { label: "Email", href: "mailto:paulagonzalezranieri@gmail.com" },
    { label: "Download Résumé", href: "/resume/Resume-Paula-25.pdf", download: true },
  ],
  nav: [
    { label: "About", to: "/about" },
    { label: "Work", to: "/work" },
    { label: "Sandbox", to: "/sandbox" },
  ],
  experience: [
    {
      company: "Rootstrap",
      role: "Senior Product Designer",
      period: "Jan 2025 — Present",
      note: "Designing a digital Community for K-12 Students.",
    },
    {
      company: "Supervielle Bank",
      role: "Product Designer → Senior Product Designer",
      period: "Dec 2021 — Dec 2024",
      note: "Led end-to-end product design for digital banking and payment integration initiatives.",
    },
    {
      company: "Project COR",
      role: "Senior Product Designer",
      period: "Freelance, Jul 2022 — Sep 2023",
      note: "Design consultancy — Contributed to the evolution of design system and designed AI-powered task automation workflows.",
    },
    {
      company: "JPH Lions",
      role: "User Experience Designer",
      period: "Aug 2020 — Dec 2021",
      note: "Early career — brand, web, and early mobile product design.",
    },
  ],
  skillGroups: [
    { title: "Product & strategy", items: ["Product strategy", "Product discovery", "0→1 product design", "End-to-end ownership", "Business impact"] },
    { title: "Design & craft", items: ["Design systems", "Systems thinking", "Interaction design", "Information architecture", "User research", "Usability testing", "Rapid prototyping", "Accessibility"] },
    { title: "AI & technology", items: ["AI product design", "Workflow automation", "Human-in-the-loop workflows", "MCP (Model Context Protocol)", "Claude Code", "ChatGPT", "Figma & FigJam", "Webflow"] },
    { title: "Collaboration", items: ["Cross-functional collaboration", "Stakeholder management", "Design consulting"] },
  ],
};

export const siteEs: SiteContent = {
  name: "Paula G. Ranieri",
  role: "Senior Product Designer",
  yearsExperience: "6+",
  companies: [
    { name: "Red Social para K12", href: "/work/community-k12" },
    { name: "Billeteras Digitales", href: "/work/wallet-integration" },
    { name: "Banca para empresas", href: "/work/merchant-business" },
    { name: "Gestión de tareas con AI", href: "/work/management-tool" },
  ],
  email: "paulagonzalezranieri@gmail.com",
  scheduleCallHref: "https://calendar.app.google/meoZyyGJ9xpNkko38",
  linkedinHref: "https://www.linkedin.com/in/paula-g-ranieri/",
  contactLinks: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/paula-g-ranieri/" },
    { label: "Email", href: "mailto:paulagonzalezranieri@gmail.com" },
    { label: "Descargar CV", href: "/resume/Resume-Paula-25.pdf", download: true },
  ],
  nav: [
    { label: "Acerca de", to: "/about" },
    { label: "Trabajo", to: "/work" },
    { label: "Sandbox", to: "/sandbox" },
  ],
  experience: [
    {
      company: "Rootstrap",
      role: "Senior Product Designer",
      period: "Ene 2025 — Presente",
      note: "Diseño de producto para una comunidad digital enfocada en estudiantes de educación K–12.",
    },
    {
      company: "Banco Supervielle",
      role: "Product Designer → Senior Product Designer",
      period: "Dic 2021 — Dic 2024",
      note: "Diseño de producto end-to-end para las iniciativas de banca digital e integraciones de pagos de Banco Supervielle.",
    },
    {
      company: "Project COR",
      role: "Senior Product Designer",
      period: "Freelance, Jul 2022 — Sep 2023",
      note: "Consultora de diseño — Escalé el Design System de COR y diseñé experiencias de automatización de tareas con inteligencia artificial.",
    },
    {
      company: "JPH Lions",
      role: "User Experience Designer",
      period: "Ago 2020 — Dic 2021",
      note: "Inicio de carrera — marca, web y primeros diseños de producto móvil.",
    },
  ],
  skillGroups: [
    { title: "Producto y estrategia", items: ["Estrategia de producto", "Product discovery", "Diseño de producto 0→1", "Ownership end-to-end", "Impacto de negocio"] },
    { title: "Diseño y ejecución", items: ["Sistemas de diseño", "Pensamiento sistémico", "Diseño de interacción", "Arquitectura de información", "Investigación de usuarios", "Pruebas de usabilidad", "Prototipado rápido", "Accesibilidad"] },
    { title: "IA y tecnología", items: ["Diseño de productos con IA", "Automatización de flujos", "Flujos human-in-the-loop", "MCP (Model Context Protocol)", "Claude Code", "ChatGPT", "Figma y FigJam", "Webflow"] },
    { title: "Colaboración", items: ["Colaboración cross-functional", "Gestión de stakeholders", "Consultoría de diseño"] },
  ],
};
