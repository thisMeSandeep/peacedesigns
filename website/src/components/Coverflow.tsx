import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { animate, motion, useMotionValue } from "motion/react";
import { shotSrcSet, shotUrl, type Skill } from "../catalog";
import { useReducedMotion } from "../lib/useReducedMotion";
import { ChevronLeft, ChevronRight } from "./Icons";
import { ShotTabs } from "./ShotTabs";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/**
 * The skill page gallery: the current frame large in the middle, its
 * neighbours smaller on either side. Neighbours are buttons that bring
 * themselves to the centre; a swipe follows the finger and commits past 60px.
 */
export function Coverflow({ skill }: { skill: Skill }) {
  const n = skill.shots.length;
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const dragX = useMotionValue(0);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const go = (i: number) => setIndex(((i % n) + n) % n);

  function onPointerDown(e: PointerEvent) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { x: e.clientX, moved: false };
  }
  function onPointerMove(e: PointerEvent) {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (d.moved) dragX.set(dx);
  }
  function onPointerUp() {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    const dx = dragX.get();
    if (dx < -60) go(index + 1);
    else if (dx > 60) go(index - 1);
    if (reduce) dragX.set(0);
    else animate(dragX, 0, { duration: 0.35, ease: EASE_OUT });
  }
  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowRight") go(index + 1);
    else if (e.key === "ArrowLeft") go(index - 1);
    else return;
    e.preventDefault();
  }

  const panelId = `${skill.id}-gallery`;
  return (
    <div className="flex flex-col items-center gap-5">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={`${skill.name} examples. Use the arrow keys to browse.`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative w-full touch-pan-y overflow-hidden py-2 select-none"
      >
        <motion.div
          id={panelId}
          className="relative mx-auto aspect-[16/10] w-[min(820px,80vw)]"
          style={{ x: dragX }}
        >
          {skill.shots.map((shot, i) => {
            // -1 left, 0 centre, 1 right; wraps so there's always a neighbour on each side.
            const offset = ((i - index + n + 1) % n) - 1;
            const centre = offset === 0;
            return (
              <motion.button
                key={shot.label}
                type="button"
                tabIndex={centre ? -1 : 0}
                aria-label={centre ? undefined : `Show ${shot.caption}`}
                disabled={centre}
                onClick={() => go(i)}
                initial={false}
                animate={{
                  x: `${offset * 94}%`,
                  scale: centre ? 1 : 0.74,
                  opacity: centre ? 1 : 0.5,
                }}
                transition={{ duration: reduce ? 0 : 0.42, ease: EASE_OUT }}
                style={{ zIndex: centre ? 2 : 1, background: skill.tone[1] }}
                className={
                  "absolute inset-0 overflow-hidden rounded-q-lg border border-q-line p-0 " +
                  (centre ? "cursor-default shadow-q-ambient" : "cursor-pointer hover:opacity-80")
                }
              >
                <img
                  sizes="min(820px, 80vw)"
                  srcSet={shotSrcSet(skill, i)}
                  src={shotUrl(skill, i)}
                  decoding="async"
                  alt={centre ? shot.caption : ""}
                  draggable={false}
                  className="pointer-events-none size-full object-cover object-top"
                />
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      <div className="flex w-full flex-wrap items-center justify-center gap-3">
        <button type="button" className="q-btn q-btn--outline q-btn--icon" aria-label="Previous example" onClick={() => go(index - 1)}>
          <ChevronLeft />
        </button>
        <ShotTabs skill={skill} index={index} onChange={go} panelId={panelId} size="md" />
        <button type="button" className="q-btn q-btn--outline q-btn--icon" aria-label="Next example" onClick={() => go(index + 1)}>
          <ChevronRight />
        </button>
      </div>
      <p className="q-small -mt-1" aria-live="polite">
        {skill.shots[index].caption} <span className="tabular-nums">· {index + 1} of {n}</span>
      </p>
    </div>
  );
}
