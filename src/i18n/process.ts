import type { Locale } from "@/context/LanguageContext";

export interface ProcessImage {
  id: string;
  width: number;
  height: number;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
}

export const processImages: Record<string, ProcessImage[]> = {
  "wallet-integration": [
    {
      id: "wallet-old-flow", width: 2045, height: 640,
      title: { en: "The previous experience", es: "La experiencia anterior" },
      caption: {
        en: "MODO onboarding screens, contact picker, amount, reason and confirmation before the redesign.",
        es: "Pantallas de onboarding de MODO, elección de contacto, importe, motivo y confirmación antes del rediseño.",
      },
    },
    {
      id: "wallet-iterations", width: 818, height: 860,
      title: { en: "Ideas, benchmark and iterations", es: "Ideas, benchmark e iteraciones" },
      caption: {
        en: "Transfer history as a shortcut to pick a contact, a clear data check before sending, and several layouts explored for amount and receipt.",
        es: "El historial como atajo para elegir un contacto, una verificación clara de datos antes de enviar y varias alternativas para importe y comprobante.",
      },
    },
  ],
  "community-k12": [
    {
      id: "community-wireframes", width: 1377, height: 836,
      title: { en: "Timeline wireframes", es: "Wireframes del timeline" },
      caption: {
        en: "Post types, comment interactions and long-press menus, with open design questions noted alongside.",
        es: "Tipos de publicación, interacciones en comentarios y menús al mantener presionado, con preguntas de diseño anotadas al lado.",
      },
    },
    {
      id: "community-post-flow", width: 1268, height: 248,
      title: { en: "Creating a post and choosing its audience", es: "Crear una publicación y elegir la audiencia" },
      caption: {
        en: "Learning Coaches can share with the national community, friends, a group or specific people.",
        es: "Los Learning Coaches pueden compartir con la comunidad nacional, amigos, un grupo o personas específicas.",
      },
    },
  ],
  "management-tool": [
    {
      id: "tracking-old-patterns", width: 1386, height: 778,
      title: { en: "What was getting in the way", es: "Qué entorpecía el registro" },
      caption: {
        en: "Inaccessible colors that didn't show the time left, a modal where tasks couldn't be searched, and two controls doing the same thing.",
        es: "Colores poco accesibles que no mostraban el tiempo restante, un modal donde no se podían buscar tareas y dos controles que hacían lo mismo.",
      },
    },
    {
      id: "tracking-calendar", width: 956, height: 850,
      title: { en: "Calendar inside the workspace", es: "El calendario dentro del espacio de trabajo" },
      caption: {
        en: "Events sit next to the task list, each one a tap away from becoming a time entry.",
        es: "Los eventos conviven con la lista de tareas y cada uno se convierte en un registro de horas con un toque.",
      },
    },
  ],
};
