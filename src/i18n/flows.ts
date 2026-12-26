import type { Locale } from "@/context/LanguageContext";

/** Simplified before/after flows. Every step restates something already written in the case study. */
type Flow = { before: string[]; after: string[] };

export const flows: Record<string, Record<Locale, Flow>> = {
  "wallet-integration": {
    en: {
      before: ["Onboarding asks for data the bank already has", "Wallet “Send Money” and bank transfer live apart", "No extra authentication before sending money"],
      after: ["Onboarding in one step, using existing bank data", "One unified transfer flow", "Token validation before transferring"],
    },
    es: {
      before: ["El onboarding pide datos que el banco ya tiene", "“Enviar dinero” y transferencia están separados", "Sin autenticación extra antes de enviar dinero"],
      after: ["Onboarding en un paso, con datos existentes", "Un único flujo de transferencia", "Validación por token antes de transferir"],
    },
  },
  "merchant-business": {
    en: {
      before: ["Visit a bank branch", "Fill out long, complex paper forms by hand"],
      after: ["Start a digital, self-service request", "Complete three shorter steps", "Information grouped the way merchants think about it"],
    },
    es: {
      before: ["Ir a una sucursal del banco", "Completar a mano formularios largos en papel"],
      after: ["Iniciar una solicitud digital y self-service", "Completar tres pasos más cortos", "Información agrupada como la piensa el comercio"],
    },
  },
  "management-tool": {
    en: {
      before: ["Remember to log time", "Choose between duplicate entry points", "Type every entry by hand"],
      after: ["Connect Google Calendar", "Review time entries suggested from events", "Set automations for recurring work"],
    },
    es: {
      before: ["Acordarse de registrar las horas", "Elegir entre puntos de entrada duplicados", "Cargar cada registro a mano"],
      after: ["Conectar Google Calendar", "Revisar registros sugeridos según los eventos", "Crear automatizaciones para lo recurrente"],
    },
  },
};
