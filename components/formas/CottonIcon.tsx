import type { SVGProps } from "react";

export function CottonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      width="1.35em"
      height="1.35em"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M21 48a15 15 0 1 1-3-29 14.5 14.5 0 0 1 28 0 15 15 0 1 1-3 29" />
      <path d="M32 59V49Q20 49 20 39Q30 39 32 49Q34 39 44 39Q44 49 32 49" />
    </svg>
  );
}
