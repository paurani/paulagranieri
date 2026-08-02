import { Routes, Route } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Home } from "@/pages/Home";
import { Works } from "@/pages/Works";
import { CaseStudy } from "@/pages/CaseStudy";
import { About } from "@/pages/About";
import { Sandbox } from "@/pages/Sandbox";
import { NotFound } from "@/pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="work" element={<Works />} />
        <Route path="work/:slug" element={<CaseStudy />} />
        <Route path="about" element={<About />} />
        <Route path="sandbox" element={<Sandbox />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
