import { useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router";
import { MotionConfig } from "motion/react";
import { Footer } from "./components/Footer";
import { InstallProvider } from "./components/InstallDialog";
import { Nav } from "./components/Nav";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { SkillPage } from "./pages/SkillPage";

/** New page → top; a #hash → that section, once it has rendered. The first load keeps the browser's own position. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else if (!first.current) {
      window.scrollTo(0, 0);
    }
    first.current = false;
  }, [pathname, hash]);
  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <InstallProvider>
        <ScrollManager />
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/skills/:id" element={<SkillPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </InstallProvider>
    </MotionConfig>
  );
}
