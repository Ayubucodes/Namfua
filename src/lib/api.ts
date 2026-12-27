/** Talks to the Namfua Worker API. Set VITE_API_URL in .env (see .env.example). */
export const API_URL = ((import.meta.env.VITE_API_URL as string | undefined) || "http://localhost:8787").replace(/\/$/, "");

export type ApiContent = {
  hero: { id: number; line1: string; line2: string; text: string; image: string | null }[];
  programs: { id: number; title: string; text: string; badge: string; link: string; image: string | null }[];
  testimonials: { id: number; quote: string; who: string; place: string; image: string | null }[];
  partners: { id: number; name: string; url: string; image: string | null }[];
  news: { id: number; title: string; tag: string; summary: string; body?: string; image: string | null; published_at: string }[];
};

export async function fetchContent(): Promise<ApiContent | null> {
  try {
    const res = await fetch(`${API_URL}/api/public/content`);
    return res.ok ? ((await res.json()) as ApiContent) : null;
  } catch {
    return null;
  }
}

export async function subscribe(email: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(`${API_URL}/api/public/subscribe`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json().catch(() => ({}));
    return res.ok ? { ok: true } : { ok: false, error: (data as { error?: string }).error || "Something went wrong" };
  } catch {
    return { ok: false, error: "Could not connect. Please try again later." };
  }
}

/** Counts one page view per page load, tagged with an anonymous id kept in this browser. */
export function trackVisit() {
  try {
    let id = localStorage.getItem("namfua_visitor");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("namfua_visitor", id);
    }
    fetch(`${API_URL}/api/public/visit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitor: id, path: window.location.pathname }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* tracking must never break the site */
  }
}
