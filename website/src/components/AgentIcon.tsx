import { asset, type Agent } from "../catalog";

/**
 * An agent's mark, drawn as a mask so the site picks its colour. The source
 * files are filled for different backgrounds: two of them are white.
 */
export function AgentIcon({ agent, size = 20 }: { agent: Agent; size?: number }) {
  const mask = `url("${asset(`icons/${agent.id}.svg`)}") center / contain no-repeat`;
  return (
    <span
      aria-hidden="true"
      className="block flex-none"
      style={{
        width: size,
        height: size,
        backgroundColor: agent.color ?? "currentColor",
        mask,
        WebkitMask: mask,
        scale: agent.scale,
      }}
    />
  );
}
