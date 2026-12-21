import { useRef } from "react";
import { CopyButton } from "./CopyButton";

/** An install command in mono with its copy button. */
export function Command({ command, className = "" }: { command: string; className?: string }) {
  const code = useRef<HTMLElement>(null);
  // If the clipboard is blocked, select the command so it can be copied by hand.
  const selectCommand = () => {
    if (!code.current) return;
    const range = document.createRange();
    range.selectNodeContents(code.current);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
  };
  return (
    <div className={"q-command " + className}>
      {/* Wraps between words rather than scrolling, so the --skill part is never hidden. */}
      <code ref={code} className="whitespace-normal!">
        {command.split(" ").map((word, i) => (
          <span key={i}>
            {i > 0 && " "}
            <span className="whitespace-nowrap">{word}</span>
          </span>
        ))}
      </code>
      <CopyButton text={command} onFail={selectCommand} compact />
    </div>
  );
}
