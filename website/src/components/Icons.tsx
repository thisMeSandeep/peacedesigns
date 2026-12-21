import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const Svg = ({ d, ...p }: P & { d: string }) => (
  <svg viewBox="0 0 24 24" className="q-icon" aria-hidden="true" {...p}>
    <path d={d} />
  </svg>
);

export const ArrowRight = (p: P) => <Svg d="M5 12h14M13 6l6 6-6 6" {...p} />;
export const ArrowLeft = (p: P) => <Svg d="M19 12H5M11 6l-6 6 6 6" {...p} />;
export const ArrowUpRight = (p: P) => <Svg d="M7 17 17 7M8 7h9v9" {...p} />;
export const ChevronLeft = (p: P) => <Svg d="m15 6-6 6 6 6" {...p} />;
export const ChevronRight = (p: P) => <Svg d="m9 6 6 6-6 6" {...p} />;
export const Check = (p: P) => <Svg d="M5 12.5l4.5 4.5L19 7.5" {...p} />;
export const Copy = (p: P) => (
  <Svg d="M9 9h10v10H9zM5 15V5h10" {...p} />
);
export const Pause = (p: P) => <Svg d="M9 6v12M15 6v12" {...p} />;
export const Play = (p: P) => <Svg d="M8 5.5v13l10.5-6.5z" {...p} />;
export const Close = (p: P) => <Svg d="M6 6l12 12M18 6 6 18" {...p} />;
export const Terminal = (p: P) => <Svg d="m5 7 5 5-5 5M12 17h7" {...p} />;
export const Github = (p: P) => (
  <svg viewBox="0 0 24 24" className="q-icon" aria-hidden="true" {...p}>
    <path
      fill="currentColor"
      stroke="none"
      d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
    />
  </svg>
);
