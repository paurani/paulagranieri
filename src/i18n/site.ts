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
  skills: string[];
}

export const siteEn: SiteContent = {
  name: "Paula G. Ranieri",
  role: "Senior Product Designer",
  yearsExperience: "7+",
  companies: [
    { name: "K12 Social Community", href: "#" },
    { name: "Digital Wallet", href: "#" },
    { name: "Merchant Platform", href: "#" },
    { name: "AI Driven task management.", href: "#" },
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
      period: "2025 — Present",
      note: "Designing a digital Community for K-12 Students.",
    },
    {
      company: "Supervielle Bank",
      role: "Ssr Product Designer",
      period: "2021 — 2024",
      note: "Led end-to-end product design for digital banking and payment integration initiatives.",
    },
    {
      company: "Project COR",
      role: "UI Designer",
      period: "Freelance, 2021 - 2023",
      note: "Design consultancy — Contributed to the evolution of design system and designed AI-powered task automation workflows.",
    },
    {
      company: "JPH Lions",
      role: "UI/UX Designer",
      period: "2020 — 2021",
      note: "Early career — brand, web, and early mobile product design.",
    },
  ],
  skills: [
    "Product strategy",
    "End-to-End design",
    "Design systems",
    "Accessibility Audit",
    "Prototyping",
    "User research",
    "Branding",
    "Design consulting",
  ],
};

export const siteEs: SiteContent = {
  name: "Paula G. Ranieri",
  role: "Senior Product Designer",
  yearsExperience: "7+",
  companies: [
    { name: "Red Social para K12", href: "#" },
    { name: "Billeteras Digitales", href: "#" },
    { name: "Banca para empresas", href: "#" },
    { name: "Gestión de tareas con AI", href: "#" },
  ],
  email: "paulagonzalezranieri@gmail.com",
  scheduleCallHref: "#",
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
      period: "2025 — Presente",
      note: "Diseño de producto para una comunidad digital enfocada en estudiantes de educación K–12.",
    },
    {
      company: "Banco Supervielle ",
      role: "Ssr Product Designer",
      period: "2021 — 2024",
      note: "Diseño de producto end-to-end para las iniciativas de banca digital e integraciones de pagos de Banco Supervielle.",
    },
    {
      company: "Project COR",
      role: "UI Designer",
      period: "Freelance, 2021 - 2023",
      note: "Consultora de diseño — Escalé el Design System de COR y diseñé experiencias de automatización de tareas con inteligencia artificial.",
    },
    {
      company: "JPH Lions",
      role: "Diseño UI/UX",
      period: "2020 — 2021",
      note: "Inicio de carrera — marca, web y primeros diseños de producto móvil.",
    },
  ],
  skills: [
    "Estrategia de producto",
    "Diseño End to End",
    "Sistemas de diseño",
    "Auditorías de Accesibilidad",
    "Prototipado",
    "Investigación de usuarios",
    "Diseño de motion",
    "Auditorías de diseño",
  ],
};
