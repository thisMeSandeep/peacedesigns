import type { CSSProperties } from "react";
import { useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { installCommand, shotSrcSet, shotUrl, skillPath, skills, type Skill } from "../catalog";
import { Command } from "./Command";
import { ArrowRight, Check } from "./Icons";
import { LiveShot } from "./LiveShot";
import { ShotTabs } from "./ShotTabs";

/**
 * A skill in the collection, laid out like the sketch: name, install command
 * and a described box with the demo button on one side, the example frames
 * on the other. Each frame carries the skill's own colour.
 */
export function SkillCard({ skill, number, flip }: { skill: Skill; number: number; flip: boolean }) {
  const [shot, setShot] = useState(0);
  const panelId = `${skill.id}-shot`;
  const titleId = `${skill.id}-title`;

  return (
    <article aria-labelledby={titleId} className={
        "grid gap-5 md:gap-12 " +
        (flip ? "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]")
      }>
      <div className={"flex min-w-0 flex-col gap-5 " + (flip ? "md:order-2" : "")}>
        <div className="flex items-center gap-2">
          <span className="q-badge">{skill.category}</span>
          <span className="q-micro tabular-nums">{String(number).padStart(2, "0")} / {String(skills.length).padStart(2, "0")}</span>
        </div>
        <h3 id={titleId} className="q-h2 text-[28px] leading-[1.1] tracking-[-0.03em] md:text-[40px]">
          <Link to={skillPath(skill)} className="text-inherit no-underline hover:underline decoration-q-line-2 underline-offset-4">
            {skill.name}
          </Link>
        </h3>
        <Command command={installCommand({ skill: skill.id })} />
        <div className="flex flex-1 flex-col gap-4 rounded-q-md border border-q-line p-4">
          <p className="q-body">{skill.description}</p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {skill.builds.slice(0, 3).map((b) => (
              <li key={b} className="q-desc flex items-start gap-2">
                <Check className="q-icon mt-0.5 size-3.5 text-q-text-3" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="q-row" style={{ "--gap": "4px" } as CSSProperties}>
              {skill.stack.map((s) => (
                <span key={s} className="q-badge q-badge--outline">
                  {s}
                </span>
              ))}
            </div>
            <Link to={skillPath(skill)} className="q-btn q-btn--primary">
              View demo <ArrowRight className="q-icon q-nudge" />
            </Link>
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-3 md:self-center">
        <div
          id={panelId}
          role="tabpanel"
          aria-label={skill.shots[shot].caption}
          className="relative aspect-[16/10] overflow-hidden rounded-q-lg"
          style={{ background: skill.tone[1] }}
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={shot}
              // Before src: Safari starts loading as soon as src is set.
              loading="lazy"
              sizes="(min-width: 768px) min(660px, 55vw), 92vw"
              srcSet={shotSrcSet(skill, shot)}
              src={shotUrl(skill, shot)}
              decoding="async"
              alt={skill.shots[shot].caption}
              draggable={false}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              className="absolute inset-0 size-full object-cover"
            />
          </AnimatePresence>
          {skill.live && shot === 0 && <LiveShot skill={skill} />}
        </div>
        <ShotTabs skill={skill} index={shot} onChange={setShot} panelId={panelId} />
      </div>
    </article>
  );
}
