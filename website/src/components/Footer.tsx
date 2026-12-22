import { Link } from "react-router";
import { repo, skillPath, skills } from "../catalog";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="q-footer mt-[var(--q-section)]">
      <div className="q-container">
        <div className="q-footer__grid">
          <div className="flex flex-col gap-3">
            <Link to="/" className="q-brand">
              <Logo />
              Peace Designs
            </Link>
            <p className="q-desc">
              Free, open design skills for developers and vibecoders. Works with Claude Code, Cursor, Codex and any
              agent that reads Agent Skills.
            </p>
          </div>
          <div>
            <h2>Skills</h2>
            <ul>
              {skills.map((s) => (
                <li key={s.id}>
                  <Link to={skillPath(s)}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Project</h2>
            <ul>
              <li><a href={repo}>GitHub</a></li>
              <li><a href={repo + "/releases"}>Releases</a></li>
              <li><a href={repo + "/blob/main/CONTRIBUTING.md"}>Contributing</a></li>
            </ul>
          </div>
          <div>
            <h2>License</h2>
            <ul>
              <li><a href={repo + "/blob/main/LICENSE"}>MIT, free forever</a></li>
              <li><span className="text-q-text-3">No attribution required</span></li>
            </ul>
          </div>
        </div>

        {/* The wordmark plate from the sketch: a sunken box holding the name. */}
        <div
          className="logo-turn mt-14 overflow-hidden rounded-q-2xl border border-q-line bg-q-sunken px-6 py-[clamp(28px,4.5vw,64px)] select-none"
          aria-hidden="true"
        >
          <div className="flex items-center justify-center gap-[0.18em] whitespace-nowrap text-[length:clamp(36px,8.4vw,128px)] leading-none font-semibold tracking-[-0.05em] text-q-text">
            <Logo size="0.74em" />
            Peace Designs
          </div>
        </div>

        <div className="q-footer__base">
          <span suppressHydrationWarning>© {new Date().getFullYear()} Peace Designs</span>
          <span>
            Made with <span role="img" aria-label="love">❤️</span> by{" "}
            <a href="https://x.com/DevSandeepSingh" className="border-b border-q-line-2 pb-0.5 hover:border-current" aria-label="@DevSandeepSingh on X">@DevSandeepSingh</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
