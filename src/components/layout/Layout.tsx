import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion, MotionConfig } from "framer-motion";
import { useUiStrings } from "@/i18n/hooks";
import { BackToTop } from "@/components/BackToTop";
import { Seo } from "@/components/Seo";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function Layout() {
  const location = useLocation();
  const ui = useUiStrings();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-paper">
        <Seo />
        <a
          href="#main"
          className="sr-only rounded-full border border-ink bg-paper px-4 py-2 text-small text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
        >
          {ui.actions.skipToContent}
        </a>
        <Nav />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <Outlet />
          </motion.div>
        </main>
        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
