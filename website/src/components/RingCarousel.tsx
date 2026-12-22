import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useNavigate } from "react-router";
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "motion/react";
import { shotUrl, skillPath, skills, type Skill } from "../catalog";
import { useReducedMotion } from "../lib/useReducedMotion";

type Item = { skill: Skill; shot: number };

// Two frames per skill, interleaved so neighbours always belong to different skills.
const items: Item[] = [0, 1].flatMap((shot) => skills.map((skill) => ({ skill, shot })));
const N = items.length;
const STEP = 360 / N;
const TILT = -7; // camera slightly above the ring: back cards rise, front cards sink
const SPIN = 0.006; // auto-rotation in degrees per ms (a full turn a minute)
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const mod = (n: number, m: number) => ((n % m) + m) % m;
const frontOf = (rotation: number) => mod(Math.round(-rotation / STEP), N);

export function RingCarousel() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { margin: "100px" });

  // Size everything from the stage width so the ring fits phones and desktops.
  const [width, setWidth] = useState(1100);
  useLayoutEffect(() => {
    const el = stage.current!;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const cardW = Math.round(Math.min(400, Math.max(180, width * 0.34)));
  const cardH = Math.round(cardW * 0.625); // screenshots are 16:10
  const radius = Math.round((cardW / (2 * Math.tan(Math.PI / N))) * 1.1);

  // One motion value drives the ring; React only re-renders when the front card changes.
  const rotation = useMotionValue(0);
  const ringTransform = useTransform(
    rotation,
    (r) => `translateZ(${-radius}px) rotateX(${TILT}deg) rotateY(${r}deg)`,
  );
  const [front, setFront] = useState(0);
  useMotionValueEvent(rotation, "change", (r) => {
    const f = frontOf(r);
    setFront((prev) => (prev === f ? prev : f));
  });

  const [paused, setPaused] = useState(false); // stopped by touch, for good
  const [holding, setHolding] = useState(false); // hover or keyboard focus
  const drag = useRef<{ x: number; start: number; moved: boolean; index: number | null } | null>(null);
  const settling = useRef<AnimationPlaybackControls | null>(null);

  useAnimationFrame((_, delta) => {
    if (paused || holding || reduce || !inView || drag.current || settling.current) return;
    rotation.set(rotation.get() - Math.min(delta, 50) * SPIN);
  });

  const stop = () => {
    settling.current?.stop();
    settling.current = null;
  };
  const run = (controls: AnimationPlaybackControls) => {
    settling.current = controls;
    controls.finished.then(() => {
      if (settling.current === controls) settling.current = null;
    });
  };

  /** Turn the shortest way until card `index` faces the viewer. */
  function goTo(index: number) {
    stop();
    const r = rotation.get();
    const delta = mod(-index * STEP - r + 180, 360) - 180;
    if (reduce) return rotation.set(r + delta);
    run(animate(rotation, r + delta, { duration: 0.55, ease: EASE_OUT }));
  }

  function onPointerDown(e: PointerEvent) {
    if (e.button !== 0) return;
    stop();
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-index]");
    drag.current = {
      x: e.clientX,
      start: rotation.get(),
      moved: false,
      index: card ? Number(card.dataset.index) : null,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: PointerEvent) {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    // Arc length → angle, so the front card stays under the pointer.
    if (d.moved) rotation.set(d.start + ((dx / radius) * 180) / Math.PI);
  }

  function onPointerUp(e: PointerEvent) {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    // Touch has no hover to pause with, so a tap or swipe stops the rotation.
    // A cancelled pointer is only the page scrolling past.
    if (e.type === "pointerup" && e.pointerType !== "mouse") setPaused(true);
    if (!d.moved) {
      if (d.index === null) return;
      const item = items[d.index];
      if (d.index === frontOf(rotation.get())) navigate(skillPath(item.skill));
      else goTo(d.index);
      return;
    }
    // Coast in the direction of the flick, then come to rest with a card at the front.
    const snap = (t: number) => Math.round(t / STEP) * STEP;
    const velocity = rotation.getVelocity(); // degrees per second
    const target = snap(rotation.get() + velocity * 0.25);
    if (reduce) return rotation.set(snap(rotation.get()));
    run(animate(rotation, target, { type: "spring", velocity, bounce: 0, visualDuration: 0.5 }));
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowRight") goTo(front + 1);
    else if (e.key === "ArrowLeft") goTo(front - 1);
    else if (e.key === "Enter") navigate(skillPath(items[front].skill));
    else return;
    e.preventDefault();
  }

  // Pause while the pointer rests on the ring or focus is on it.
  useEffect(() => {
    const el = stage.current!;
    const sync = () =>
      requestAnimationFrame(() =>
        setHolding(el.matches(":hover") || el.contains(document.activeElement)),
      );
    const events = ["pointerenter", "pointerleave", "focusin", "focusout"] as const;
    events.forEach((t) => el.addEventListener(t, sync));
    return () => events.forEach((t) => el.removeEventListener(t, sync));
  }, []);

  const current = items[front];
  const spinning = !paused && !reduce;

  return (
    <div
      ref={stage}
      role="region"
      aria-roledescription="carousel"
      aria-label="Skill demos. Use the arrow keys to turn, Enter to open."
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="relative cursor-grab touch-pan-y select-none rounded-q-lg active:cursor-grabbing"
      // The same sums in CSS (card height + 0.22 radius + 56px), so the prerendered page reserves the right space.
      style={{ height: "calc(clamp(180px, 34cqw, 400px) * 1.155 + 56px)" }}
    >
      {/* The edge fade lives on an inner layer: a mask would also hide the focus outline. */}
      <div className="ring-stage absolute inset-0 overflow-hidden" style={{ perspective: radius * 2.7 }}>
        <motion.div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 will-change-transform [transform-style:preserve-3d]"
          style={{
            width: cardW,
            height: cardH,
            marginLeft: -cardW / 2,
            marginTop: -cardH / 2 - cardH * 0.12,
            transform: ringTransform,
          }}
        >
          {items.map((item, i) => (
            <RingCard key={i} item={item} index={i} radius={radius} rotation={rotation} />
          ))}
        </motion.div>
      </div>
      {/* Announce the front card only when the visitor turns the ring, never during auto-rotation. */}
      <span className="q-sr" aria-live={spinning && !holding ? "off" : "polite"} aria-atomic="true">
        {current.skill.name}: {current.skill.shots[current.shot].caption}
      </span>
    </div>
  );
}

/**
 * One card on the ring, two faces: the front face hides when turned away and
 * the back face shows the same frame unmirrored. Cards fade into the page
 * tone as they travel to the back.
 */
function RingCard({
  item,
  index,
  radius,
  rotation,
}: {
  item: Item;
  index: number;
  radius: number;
  rotation: MotionValue<number>;
}) {
  const angle = index * STEP;
  const veil = useTransform(rotation, (r) => {
    const facing = Math.cos(((angle + r) * Math.PI) / 180); // 1 front, -1 back
    return 0.62 * ((1 - facing) / 2) ** 0.8;
  });
  const src = shotUrl(item.skill, item.shot);
  const face =
    "ring-card absolute inset-0 overflow-hidden rounded-[12px] border border-q-line";
  const background = item.skill.tone[1]; // shows until the image arrives
  return (
    <div
      data-index={index}
      className="absolute inset-0 [transform-style:preserve-3d]"
      style={{ transform: `rotateY(${angle}deg) translateZ(${radius}px)` }}
    >
      <div className={face} style={{ background }}>
        <img src={src} alt="" decoding="async" draggable={false} className="size-full object-cover object-top" />
        <motion.div className="absolute inset-0 bg-q-bg" style={{ opacity: veil }} />
      </div>
      <div className={face} style={{ background, transform: "rotateY(180deg)" }}>
        <img src={src} alt="" decoding="async" draggable={false} className="size-full object-cover object-top" />
        <motion.div className="absolute inset-0 bg-q-bg" style={{ opacity: veil }} />
      </div>
    </div>
  );
}
