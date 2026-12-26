import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import "./index.css";

// Remounting on language change gives the router its new base path.
function LocalizedRouter() {
  const { locale } = useLanguage();
  return (
    <BrowserRouter key={locale} basename={locale === "es" ? "/es" : undefined}>
      <App />
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <LocalizedRouter />
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
);
