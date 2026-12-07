import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  /** dark = ink pill, glass = frosted pill + arrow (hero), link = underlined text,
   *  green / yellow = solid pills, outline = bordered pill. */
  variant?: "dark" | "glass" | "link" | "green" | "yellow" | "outline" | "light";
  type?: "button" | "submit";
};

const Arrow = () => (
  <span className="btn-arrow" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

export default function Button({ children, href = "#", variant = "dark", type }: Props) {
  const withArrow = variant === "glass" || variant === "green" || variant === "yellow";
  const inner = (
    <>
      <span>{children}</span>
      {withArrow && <Arrow />}
    </>
  );
  if (type) {
    return (
      <button type={type} className={`btn btn-${variant}`}>
        {inner}
      </button>
    );
  }
  return (
    <a href={href} className={`btn btn-${variant}`}>
      {inner}
    </a>
  );
}
