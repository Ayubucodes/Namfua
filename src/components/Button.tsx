import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** "dark" = black pill (navbar). "glass" = frosted pill with teal arrow circle (hero). */
  variant?: "dark" | "glass" | "link";
};

/** Links are intentionally not wired up yet: clicks do nothing. */
export default function Button({ children, variant = "dark" }: Props) {
  return (
    <a
      href="#"
      className={`btn btn-${variant}`}
      onClick={(e) => e.preventDefault()}
    >
      <span>{children}</span>
      {variant === "glass" && (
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
      )}
    </a>
  );
}
