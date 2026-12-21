import { agents } from "../catalog";
import { AgentIcon } from "./AgentIcon";

/** The agents the skills work with, as a quiet row of marks. */
export function AgentStrip() {
  return (
    <div className="flex flex-col items-center gap-5">
      <p className="q-small m-0">Works with your coding agent</p>
      <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-[clamp(28px,11vw,80px)] gap-y-5 p-0 text-q-text">
        {agents.map((a) => (
          <li key={a.id} title={a.name}>
            <AgentIcon agent={a} size={28} />
            <span className="q-sr">{a.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
