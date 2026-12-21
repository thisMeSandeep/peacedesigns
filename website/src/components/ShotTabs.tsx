import { useRef, type KeyboardEvent } from "react";
import type { Skill } from "../catalog";

/** Segmented tabs that pick one of a skill's three frames. Arrow keys move between them. */
export function ShotTabs({
  skill,
  index,
  onChange,
  panelId,
  size = "sm",
}: {
  skill: Skill;
  index: number;
  onChange: (i: number) => void;
  panelId: string;
  size?: "sm" | "md";
}) {
  const list = useRef<HTMLDivElement>(null);
  function onKeyDown(e: KeyboardEvent) {
    const n = skill.shots.length;
    const next =
      e.key === "ArrowRight" ? (index + 1) % n : e.key === "ArrowLeft" ? (index - 1 + n) % n : null;
    if (next === null) return;
    e.preventDefault();
    onChange(next);
    list.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  }
  return (
    <div
      ref={list}
      role="tablist"
      aria-label={`${skill.name} examples`}
      className={"q-seg" + (size === "sm" ? " q-seg--sm" : "")}
      onKeyDown={onKeyDown}
    >
      {skill.shots.map((shot, i) => (
        <button
          key={shot.label}
          type="button"
          role="tab"
          aria-selected={i === index}
          aria-controls={panelId}
          tabIndex={i === index ? 0 : -1}
          onClick={() => onChange(i)}
        >
          {shot.label}
        </button>
      ))}
    </div>
  );
}
