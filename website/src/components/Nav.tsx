import { useEffect, useState } from "react";
import { Link } from "react-router";
import { repo } from "../catalog";
import { Github } from "./Icons";
import { Logo } from "./Logo";
import { useInstall } from "./InstallDialog";

export function Nav() {
  const install = useInstall();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={"q-nav" + (scrolled ? " is-scrolled" : "")}>
      <div className="q-container q-nav__inner">
        <Link to="/" className="q-brand">
          <Logo />
          Peace Designs
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          <Link to="/#skills" className="q-navlink">
            Skills
          </Link>
          <a href={repo} className="q-navlink">
            <Github className="q-icon size-3.5" />
            <span className="max-sm:hidden">GitHub</span>
            <span className="q-sr sm:hidden">GitHub</span>
          </a>
        </nav>
        <span className="flex-1" />
        <button type="button" className="q-btn q-btn--sm q-btn--primary" onClick={() => install()}>
          Install
        </button>
      </div>
    </header>
  );
}
