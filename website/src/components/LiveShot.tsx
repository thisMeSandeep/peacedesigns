import { useLayoutEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { loopUrl, type Skill } from "../catalog";
import { useReducedMotion } from "../lib/useReducedMotion";

const WIDTH = 800; // the size the stills are captured at, so the two line up

/**
 * The real demo playing over its still. It only exists while on screen, never
 * under reduced motion, and can be paused, which leaves the still showing.
 */
export function LiveShot({ skill }: { skill: Skill }) {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / WIDTH));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const on = inView && playing && !reduce;
  if (!on && ready) setReady(false);

  return (
    <div ref={box} className="absolute inset-0">
      {on && (
        <iframe
          src={loopUrl(skill)}
          title={`${skill.name} preview`}
          tabIndex={-1}
          aria-hidden="true"
          onLoad={() => setReady(true)}
          className="pointer-events-none absolute left-0 top-0 h-[500px] w-[800px] origin-top-left border-0 transition-opacity duration-200"
          style={{ transform: `scale(${scale})`, opacity: ready ? 1 : 0 }}
        />
      )}
      {!reduce && (
        <button
          type="button"
          className="q-btn q-btn--outline q-btn--icon absolute bottom-3 right-3"
          aria-label={playing ? `Pause the ${skill.name} preview` : `Play the ${skill.name} preview`}
          onClick={() => setPlaying(!playing)}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"} />
          </svg>
        </button>
      )}
    </div>
  );
}
