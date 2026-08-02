export interface SandboxItem {
  slug: string;
  title: string;
  note: string;
  tag: string;
  variant: number;
}

export const sandboxEn: SandboxItem[] = [
  {
    slug: "greenhouse-rebrand",
    title: "Greenhouse website + rebranding",
    note: " A complete visual identity and website designed to make nature feel as premium online as it does in person. I built the website in 4 hours using Claude Code + Framer.",
    tag: "Vibe code",
    variant: 4,
  },
  {
    slug: "habit-tracker",
    title: "One-line habit tracker",
    note: "A weekend build testing whether a tracker with a single input field gets used longer than a full-featured one.",
    tag: "Prototype",
    variant: 1,
  },
  {
    slug: "gnz-design-system",
    title: "GNZ Logistics — Mobile Design System Exploration",
    note: "A design system created for a heavy logistics platform, exploring how modern mobile UX can simplify fleet operations through scalable components, mapping experiences, and cohesive visual language.",
    tag: "UI / Components",
    variant: 5,
  },
  {
    slug: "tinto-social-club",
    title: "Dinner reservations at Tinto Social Club",
    note: "A concept mobile experience that reimagines restaurant reservations as an invitation to a private wine club. The project combines refined editorial design, atmospheric storytelling, and a premium booking flow to create an experience that feels as memorable as the dinner itself.",
    tag: "Branding + vibe code",
    variant: 0,
  },
];

export const sandboxEs: SandboxItem[] = [
  {
    slug: "greenhouse-rebrand",
    title: "Rebranding + Website de vivero local",
    note: "Una identidad visual y un sitio web completos, diseñados para transmitir una sensación de exclusividad y calidad superior al vivir la naturaleza en línea, tal como se percibe en persona. Desarrollé el sitio web en 4 horas utilizando Claude Code y Framer.",
    tag: "Vibe code",
    variant: 4,
  },
  {
    slug: "habit-tracker",
    title: "Rastreador de hábitos de una línea",
    note: "Un desarrollo de fin de semana para probar si un rastreador con un solo campo de entrada se usa por más tiempo que uno con todas las funciones.",
    tag: "Prototipo",
    variant: 1,
  },
  {
    slug: "gnz-design-system",
    title: "GNZ Logistics - Exploración de Design System",
    note: "Un design system creado para una plataforma de logística pesada, que explora cómo la experiencia de usuario (UX) móvil moderna puede simplificar las operaciones de flota mediante componentes escalables, experiencias de mapeo y un lenguaje visual coherente.",
    tag: "Experimento",
    variant: 5,
  },
  {
    slug: "tinto-social-club",
    title: "App de reservas para Tinto Social Club",
    note: "Una experiencia mobile para reservas gastronómicas como la puerta de entrada a un exclusivo club de vino. El proyecto combina diseño editorial, una identidad visual sofisticada y una experiencia de reserva premium para que cada interacción se sienta tan especial como la cena misma.",
    tag: "Branding + vibe code",
    variant: 0,
  },
];
