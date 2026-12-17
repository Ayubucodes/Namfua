import { useEffect, useState } from "react";
import { NAV_LINKS } from "./NavLinks";
import { usePath } from "../lib/router";

/** Mobile-only floating action button that fans the site links up as animated pills. */
export default function FabMenu() {
  const [open, setOpen] = useState(false);
  const path = usePath();

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const items = [...NAV_LINKS, { label: "Donate Now", href: "#donate" }];
  const n = items.length;

  return (
    <div className={`fab ${open ? "is-open" : ""}`}>
      <div className="fab-backdrop" onClick={() => setOpen(false)} />
      <nav className="fab-items" aria-label="Quick menu" aria-hidden={!open}>
        {items.map((l, i) => (
          <a
            key={l.label}
            href={l.href}
            tabIndex={open ? 0 : -1}
            className={l.href === "#donate" ? "fab-donate" : undefined}
            style={{ ["--i" as string]: n - 1 - i }}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <button className="fab-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
    </div>
  );
}
