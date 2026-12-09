import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { NAV_LINKS } from "./NavLinks";
import { usePath } from "../lib/router";

/** Hamburger button + slide-down menu, shown only on small screens (see .menu-btn in index.css). */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const path = usePath();

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button className={`menu-btn ${open ? "is-open" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      {open && createPortal(
        <div className="mobile-menu" role="dialog" aria-label="Menu" onClick={() => setOpen(false)}>
          <nav onClick={(e) => e.stopPropagation()}>
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            ))}
            <a className="mobile-donate" href="#donate" onClick={() => setOpen(false)}>Donate Now</a>
          </nav>
        </div>,
        document.body
      )}
    </>
  );
}
