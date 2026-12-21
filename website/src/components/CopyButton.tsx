import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "./Icons";

type State = "idle" | "copied" | "failed";

/**
 * A copy button whose result is visible where you clicked: the icon turns
 * into a check and the label reads "Copied". Both labels share one grid cell
 * so the button never changes width.
 */
export function CopyButton({
  text,
  label = "Copy",
  className = "q-btn q-btn--sm q-btn--outline",
  onFail,
  compact = false,
}: {
  text: string;
  label?: string;
  className?: string;
  onFail?: () => void;
  /** Icon only on phones, to leave room for the text beside it. */
  compact?: boolean;
}) {
  const [state, setState] = useState<State>("idle");
  const timer = useRef<number>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  // A new command means the old confirmation no longer applies.
  useEffect(() => setState("idle"), [text]);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
      onFail?.();
    }
    timer.current = window.setTimeout(() => setState("idle"), 1800);
  }

  const done = state === "copied";
  return (
    <>
      <button type="button" className={className + (compact ? " max-sm:w-[var(--_h)] max-sm:px-0" : "")} onClick={copy} aria-label={compact ? label : undefined}>
        <span className="relative grid size-3.5 place-items-center">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={done ? "check" : "copy"}
              className="col-start-1 row-start-1 grid"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
            >
              {done ? <Check className="q-icon size-3.5 text-q-success" /> : <Copy className="q-icon size-3.5" />}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className={"grid" + (compact ? " max-sm:hidden" : "")}>
          <span className={"col-start-1 row-start-1 " + (done ? "invisible" : "")}>{label}</span>
          <span className={"col-start-1 row-start-1 " + (done ? "" : "invisible")} aria-hidden="true">
            Copied
          </span>
        </span>
      </button>
      <span role="status" className="q-sr">
        {done ? "Copied to clipboard" : state === "failed" ? "Couldn’t copy. Select the text and copy it manually." : ""}
      </span>
    </>
  );
}
