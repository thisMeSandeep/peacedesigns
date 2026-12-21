/** Quiet UI's six content colours in hue order, one per skill: two petals each. */
const petals = ["--q-c3", "--q-c6", "--q-c4", "--q-c5", "--q-c1", "--q-c2"];

/** The Peace Designs flower: twelve petals around the colour wheel. Keep public/favicon.svg in step. */
export function Logo({ size = 22 }: { size?: number | string }) {
  return (
    <svg
      className="logo"
      style={{ width: size, height: size, flex: "none" }}
      viewBox="-16 -16 32 32"
      aria-hidden="true"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={i}
          rx="2.3"
          ry="8.4"
          cy="-7.4"
          transform={`rotate(${i * 30})`}
          style={{ fill: `var(${petals[Math.floor(i / 2)]})` }}
        />
      ))}
    </svg>
  );
}
