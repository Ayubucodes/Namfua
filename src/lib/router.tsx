import { useEffect, useState } from "react";

/** Tiny History-API router: normal <a href="/stories"> links navigate without a page reload. */

const NAV_EVENT = "namfua:navigate";

function scrollToHash(hash: string) {
  if (hash && hash !== "#donate") {
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
  }
  if (!hash) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}

export function navigate(to: string) {
  const url = new URL(to, window.location.href);
  const samePath = url.pathname === window.location.pathname;
  history.pushState(null, "", url.pathname + url.search + url.hash);
  window.dispatchEvent(new Event(NAV_EVENT));
  // let the new page render before scrolling to an in-page anchor
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (samePath && !url.hash) window.scrollTo({ top: 0, behavior: "smooth" });
    else scrollToHash(url.hash);
  }));
  if (url.hash === "#donate") window.dispatchEvent(new HashChangeEvent("hashchange"));
}

export function usePath(): string {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const sync = () => setPath(window.location.pathname);
    window.addEventListener(NAV_EVENT, sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener(NAV_EVENT, sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);
  return path.replace(/\/+$/, "") || "/";
}

/** Install once: turns clicks on same-origin path links ("/x", "/#y") into client-side navigation. */
export function useLinkInterceptor() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      e.preventDefault();
      navigate(href);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}
