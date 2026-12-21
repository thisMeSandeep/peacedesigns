/** The PeaceDesigns flower: twelve petals, shared with the design-discovery demo. */
export function Logo({ size = 22 }: { size?: number | string }) {
  return (
    <svg
      style={{ width: size, height: size, flex: "none" }}
      viewBox="-16 -16 32 32"
      fill="currentColor"
      aria-hidden="true"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} rx="2.3" ry="8.4" cy="-7.4" transform={`rotate(${i * 30})`} />
      ))}
    </svg>
  );
}
