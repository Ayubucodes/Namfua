import { useEffect } from "react";

/** Adds `.is-in` to every `.reveal` element as it scrolls into view. */
export function useReveal(version: unknown = 0) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const el = en.target as HTMLElement;
            el.classList.add("is-in");
            // drop the stagger delay once revealed so hover effects respond instantly
            window.setTimeout(() => (el.style.transitionDelay = "0ms"), 1200);
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [version]);
}
