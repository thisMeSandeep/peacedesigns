import type { CSSProperties } from "react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { agents, installCommand, repo, skills } from "../catalog";
import { AgentIcon } from "./AgentIcon";
import { Command } from "./Command";
import { CopyButton } from "./CopyButton";
import { ArrowUpRight, Close } from "./Icons";

const InstallContext = createContext<(skillId?: string) => void>(() => {});
export const useInstall = () => useContext(InstallContext);

/** Selected is an ink outline, not an ink fill, so the marks keep their own colour. */
const agentTile =
  "inline-flex h-11 cursor-pointer items-center justify-center rounded-q-md border border-q-line bg-q-surface text-q-text " +
  "transition-[border-color,box-shadow,background-color] duration-150 ease-q hover:border-q-line-2 hover:bg-q-sunken " +
  "aria-pressed:border-q-primary aria-pressed:shadow-[inset_0_0_0_1px_var(--q-primary)]";

/** Provides `useInstall()(skillId)` to open the setup dialog from anywhere. */
export function InstallProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [skill, setSkill] = useState("");
  const [agent, setAgent] = useState("");
  const [global, setGlobal] = useState(false);

  const open = useCallback((skillId = "") => {
    setSkill(skillId);
    dialog.current?.showModal();
  }, []);

  // Close when the backdrop (the dialog element itself) is clicked.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClick = (e: MouseEvent) => e.target === d && d.close();
    d.addEventListener("click", onClick);
    return () => d.removeEventListener("click", onClick);
  }, []);

  const selected = skills.find((s) => s.id === skill);
  const agentName = agents.find((a) => a.id === agent)?.name ?? "chosen in the terminal";
  const command = installCommand({ skill, agent, global });

  return (
    <InstallContext.Provider value={open}>
      {children}
      <dialog ref={dialog} className="q-dialog m-auto w-[min(560px,calc(100vw-32px))]" aria-labelledby="install-title">
        <div className="q-dialog__body flex flex-col gap-5 pb-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 id="install-title" className="q-h3">
                Install a skill
              </h2>
              <p className="q-desc">With Node.js 18 or newer, run this in your project.</p>
            </div>
            <button
              type="button"
              className="q-btn q-btn--sm q-btn--ghost q-btn--icon -mr-1.5 -mt-1"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <Close />
            </button>
          </div>

          <div>
            <label className="q-label" htmlFor="install-skill">
              Skill
            </label>
            <select
              id="install-skill"
              className="q-field q-select"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
            >
              <option value="">Choose in the terminal</option>
              {skills.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="m-0 border-0 p-0">
            <legend className="q-label">
              Agent <span className="font-normal text-q-text-3">· {agentName}</span>
            </legend>
            <div className="q-row" style={{ "--gap": "6px" } as CSSProperties}>
              <button type="button" className={agentTile + " px-2.5 text-[13px] sm:px-3.5"} aria-pressed={agent === ""} onClick={() => setAgent("")}>
                Ask me
              </button>
              {agents.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  className={agentTile + " w-10 sm:w-11"}
                  aria-label={a.name}
                  title={a.name}
                  aria-pressed={agent === a.id}
                  onClick={() => setAgent(a.id)}
                >
                  <AgentIcon agent={a} />
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <span className="q-label" id="install-scope">
              Install for
            </span>
            <div className="q-seg" role="radiogroup" aria-labelledby="install-scope">
              <button type="button" role="radio" aria-checked={!global} onClick={() => setGlobal(false)}>
                This project
              </button>
              <button type="button" role="radio" aria-checked={global} onClick={() => setGlobal(true)}>
                All my projects
              </button>
            </div>
          </div>

          <Command command={command} />

          {selected && (
            <div className="q-panel flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="q-h4">Then try this in your agent</h3>
                <CopyButton text={selected.prompt} label="Copy prompt" />
              </div>
              <p className="q-desc">“{selected.prompt}”</p>
            </div>
          )}

          <a className="q-link q-link--plain w-fit text-[13px]" href={repo + "/releases"}>
            Using Claude’s apps? Download the .skill files <ArrowUpRight className="q-icon size-3.5" />
          </a>
        </div>
      </dialog>
    </InstallContext.Provider>
  );
}
