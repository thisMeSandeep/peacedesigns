import { Link, useParams } from "react-router";
import { demoUrl, installCommand, loopUrl, repo, skillPath, skills } from "../catalog";
import { Command } from "../components/Command";
import { CopyButton } from "../components/CopyButton";
import { Coverflow } from "../components/Coverflow";
import { useInstall } from "../components/InstallDialog";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Github, Terminal } from "../components/Icons";
import { useTitle } from "../lib/useTitle";
import { notFoundTitle, skillTitle } from "../seo";
import { NotFound } from "./NotFound";

export function SkillPage() {
  const { id } = useParams();
  const index = skills.findIndex((s) => s.id === id);
  const skill = skills[index];
  useTitle(skill ? skillTitle(skill) : notFoundTitle);
  const install = useInstall();
  if (!skill) return <NotFound />;

  const prev = skills[(index - 1 + skills.length) % skills.length];
  const next = skills[(index + 1) % skills.length];
  const demo = demoUrl(skill);

  return (
    <main>
      <div className="q-container pt-8">
        <Link to="/#skills" className="q-link q-link--plain text-sm">
          <ArrowLeft className="q-icon size-3.5" /> All skills
        </Link>
        <div className="q-head mt-10 mb-10! sm:mt-12">
          <span className="q-eyebrow">{skill.category}</span>
          <h1 className="q-display">{skill.name}</h1>
          <p className="q-lead">{skill.description}</p>
        </div>
      </div>

      <Coverflow key={skill.id} skill={skill} />

      <div className="q-container">
        {/* Full-width install bar, as in the sketch. */}
        <div className="mx-auto mt-14 flex max-w-[960px] flex-col gap-2 sm:flex-row sm:items-center">
          <Command command={installCommand({ skill: skill.id })} className="min-h-11 flex-1 text-sm" />
          <button type="button" className="q-btn q-btn--lg q-btn--outline" onClick={() => install(skill.id)}>
            <Terminal /> More options
          </button>
        </div>

        <div className="mx-auto mt-16 grid max-w-[960px] gap-12 md:grid-cols-[minmax(0,1fr)_280px]">
          <div className="flex flex-col gap-10">
            <section className="flex flex-col gap-4">
              <h2 className="q-h2">About this skill</h2>
              {skill.about.map((p) => (
                <p key={p.slice(0, 24)} className="q-body text-base">
                  {p}
                </p>
              ))}
            </section>
            <section className="flex flex-col gap-4">
              <h2 className="q-h3">What your agent can build</h2>
              <ul className="m-0 grid list-none gap-x-6 gap-y-2.5 p-0 sm:grid-cols-2">
                {skill.builds.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-q-text-2">
                    <Check className="q-icon mt-0.5 size-3.5 text-q-success" />
                    {b}
                  </li>
                ))}
              </ul>
            </section>
            <section className="q-panel flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <h2 className="q-h4">Try it in your agent</h2>
                <CopyButton text={skill.prompt} label="Copy prompt" />
              </div>
              <p className="q-body">“{skill.prompt}”</p>
            </section>
          </div>

          <aside className="flex flex-col gap-3 md:sticky md:top-20 md:self-start">
            <dl className="q-card m-0 flex flex-col p-0">
              {[
                ["Category", skill.category],
                ["Works with", skill.stack.join(", ")],
                ["Agents", "Any Agent Skills reader"],
                ["License", "MIT"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 border-t border-q-line px-4 py-3 first:border-t-0">
                  <dt className="q-small">{k}</dt>
                  <dd className="m-0 text-right text-[13px] font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <a href={demo} className="q-btn q-btn--outline q-btn--block">
              Open live demo <ArrowUpRight />
            </a>
            <a href={`${repo}/tree/main/skills/${skill.id}`} className="q-btn q-btn--ghost q-btn--block">
              <Github /> View source
            </a>
          </aside>
        </div>

        <section className="mx-auto mt-20 max-w-[1100px]" aria-labelledby="live-title">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 id="live-title" className="q-h3">
                Live example
              </h2>
              <p className="q-desc">Built only with this skill. Click around, it’s real.</p>
            </div>
            <a href={demo} className="q-link q-link--plain text-sm">
              Full screen <ArrowUpRight className="q-icon size-3.5" />
            </a>
          </div>
          <div className="q-frame">
            <iframe
              title={`${skill.name} live example`}
              src={loopUrl(skill)}
              loading="lazy"
              className="block h-[min(720px,80vh)] w-full rounded-[14px] border border-q-line bg-q-surface"
            />
          </div>
        </section>

        <nav aria-label="More skills" className="mx-auto mt-20 grid max-w-[1100px] gap-3 sm:grid-cols-2">
          {[
            { s: prev, label: "Previous", end: false },
            { s: next, label: "Next", end: true },
          ].map(({ s, label, end }) => (
            <Link
              key={label}
              to={skillPath(s)}
              className={"q-card q-card--interactive flex flex-col gap-1 no-underline " + (end ? "sm:items-end sm:text-right" : "")}
            >
              <span className="q-micro">{label}</span>
              <span className="q-h3 inline-flex items-center gap-1.5 text-q-text">
                {!end && <ArrowLeft className="q-icon" />}
                {s.name}
                {end && <ArrowRight className="q-icon" />}
              </span>
              <span className="q-desc">{s.description}</span>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
