import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import { MotionConfig } from "motion/react";
import { Footer } from "./components/Footer";
import { InstallProvider } from "./components/InstallDialog";
import { Nav } from "./components/Nav";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { SkillPage } from "./pages/SkillPage";

/** New page → top; a #hash → that section, once it has rendered. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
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
    </BrowserRouter>
  );
}
