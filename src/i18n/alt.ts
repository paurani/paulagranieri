import { useLanguage } from "@/context/LanguageContext";

/** Describes what each image shows. Update when an image is replaced. */
const ALT: Record<string, { en: string; es: string }> = {
  "wallet-integration": {
    en: "Two phones showing the bank app: account home with a transfer shortcut, and the unified money transfer screen with MODO",
    es: "Dos celulares con la app del banco: inicio con acceso a transferencias y la pantalla unificada para transferir dinero con MODO",
  },
  "community-k12": {
    en: "Two phones showing the K-12 community: welcome screen and a feed with a poll and posts",
    es: "Dos celulares con la comunidad K-12: pantalla de bienvenida y un feed con una encuesta y publicaciones",
  },
  "merchant-business": {
    en: "Tablet showing the merchant sign-up landing page with QR and card terminal payment options",
    es: "Tablet con la página de alta de comercios y las opciones de cobro con QR y terminales",
  },
  "management-tool": {
    en: "Time tracking web app with a dialog to create automations from calendar events",
    es: "App web de registro de horas con un diálogo para crear automatizaciones a partir de eventos del calendario",
  },
  portrait: { en: "Portrait of Paula G. Ranieri", es: "Retrato de Paula G. Ranieri" },
  "greenhouse-rebrand": {
    en: "Amalur plant nursery website: a greenhouse full of plants under the headline Bring Nature Home",
    es: "Sitio del vivero Amalur: un invernadero lleno de plantas con el título Bring Nature Home",
  },
  "habit-tracker": {
    en: "Habit tracker dashboard with a single input field, a weekly checklist and a progress ring",
    es: "Panel de hábitos con un solo campo de entrada, una lista semanal y un anillo de progreso",
  },
  "gnz-design-system": {
    en: "GNZ logistics design system: shipment tracking screen, color palette, typography, buttons and icons",
    es: "Sistema de diseño de GNZ Logística: seguimiento de envíos, paleta de colores, tipografía, botones e íconos",
  },
  "tinto-social-club": {
    en: "Tinto Social Club branding and mobile reservation screen in a dark wine-club style",
    es: "Identidad de Tinto Social Club y pantalla móvil de reservas con estética de club de vino",
  },
};

export function useImageAlt(key: string, fallback: string) {
  const { locale } = useLanguage();
  return ALT[key]?.[locale] ?? fallback;
}
