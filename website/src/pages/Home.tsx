import type { CSSProperties } from "react";
import { skills } from "../catalog";
import { AgentStrip } from "../components/AgentStrip";
import { useInstall } from "../components/InstallDialog";
import { Logo } from "../components/Logo";
import { RingCarousel } from "../components/RingCarousel";
import { SkillCard } from "../components/SkillCard";
import { useTitle } from "../lib/useTitle";

export function Home() {
  useTitle("Peace Designs: design skills for developers and vibecoders");
  const install = useInstall();

  return (
    <main>
      <section className="q-hero pt-[clamp(48px,7vw,88px)]! pb-0!">
        <div className="q-glow" style={{ "--_c": "var(--q-c2)" } as CSSProperties} />
        <div className="q-container">
          <div className="q-hero__inner max-w-[1000px]!">
            <span className="q-eyebrow">
              <Logo size={13} />
              Peace Designs
            </span>
            <h1 className="q-display">
              Design skills for developers <br className="max-md:hidden" />
              and vibecoders
            </h1>
            <p className="q-lead">
              Seven open-source skills that teach your coding agent to design: calm interfaces, tactile controls,
              readable docs, fitting backgrounds, product illustrations and motion with a purpose.
            </p>
            <div className="q-row">
              <button type="button" className="q-btn q-btn--lg q-btn--primary" onClick={() => install()}>
                Install skills
              </button>
              <a href="#skills" className="q-btn q-btn--lg q-btn--outline">
                Browse the collection
              </a>
            </div>
          </div>
          <div className="relative mt-12 text-left sm:mt-14">
            <RingCarousel />
          </div>
          <div className="relative mt-10 sm:mt-16">
            <AgentStrip />
          </div>
        </div>
      </section>

      <section id="skills" className="q-section">
        <div className="q-container">
          <div className="q-head q-head--split mb-16! md:mb-24!">
            <div className="flex flex-col items-start gap-3.5">
              <span className="q-eyebrow">The collection</span>
              <h2 className="q-h1">Seven skills, one calm way to build</h2>
            </div>
            <p className="q-lead">
              Each skill teaches your agent one way of designing. Pick a style for the interface, then add
              discovery, backgrounds, illustration or motion on top. Works with Claude Code, Cursor, Codex and more.
            </p>
          </div>
          <div className="flex flex-col gap-16 md:gap-24">
            {skills.map((s, i) => (
              <SkillCard key={s.id} skill={s} number={i + 1} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
