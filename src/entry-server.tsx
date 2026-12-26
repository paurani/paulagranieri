import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";

export { getPageMeta, ROUTES, SITE_URL } from "@/seo/meta";

export function render(route: string, locale: "en" | "es") {
  const basename = locale === "es" ? "/es" : undefined;
  const location = locale === "es" ? `/es${route === "/" ? "" : route}` : route;
  return renderToString(
    <ThemeProvider>
      <LanguageProvider initialLocale={locale}>
        <StaticRouter basename={basename} location={location}>
          <App />
        </StaticRouter>
      </LanguageProvider>
    </ThemeProvider>,
  );
}
