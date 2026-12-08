import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { fetchContent, trackVisit } from "../lib/api";
import {
  programs as defaultPrograms, testimonials as defaultTestimonials,
  partners as defaultPartners, news as defaultNews,
  type Program,
} from "../data/content";
import { slides as defaultSlides, type Slide } from "../data/slides";

export type Testimonial = { quote: string; who: string; where: string; image?: string };
export type Partner = { name: string; logo: string; url?: string };
export type NewsItem = { slug?: string; tag: string; date: string; title: string; text: string; image?: string };

type Site = {
  loaded: boolean;
  slides: Slide[];
  programs: Program[];
  testimonials: Testimonial[];
  partners: Partner[];
  news: NewsItem[];
};

const fallback: Site = {
  loaded: false,
  slides: defaultSlides,
  programs: defaultPrograms,
  testimonials: defaultTestimonials,
  partners: defaultPartners,
  news: defaultNews,
};

const Ctx = createContext<Site>(fallback);
export const useSiteContent = () => useContext(Ctx);

const GRADIENTS = defaultSlides.map((s) => s.fallback);

/** Uses content from the admin portal when it has some; otherwise the built-in sample content. */
export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [site, setSite] = useState<Site>(fallback);

  useEffect(() => {
    trackVisit();
    fetchContent().then((c) => {
      if (!c) return setSite({ ...fallback, loaded: true });
      setSite({
        loaded: true,
        slides: c.hero.length
          ? c.hero.map((h, i) => ({
              id: `api-${h.id}`,
              image: h.image || defaultSlides[i % defaultSlides.length].image,
              fallback: GRADIENTS[i % GRADIENTS.length],
              line1: h.line1,
              line2: h.line2,
              text: h.text,
              cards: defaultSlides[i % defaultSlides.length].cards,
            }))
          : defaultSlides,
        programs: c.programs.length
          ? c.programs.map((p) => ({
              badge: p.badge === "Coming soon" ? "Coming soon" : "Now open",
              title: p.title,
              text: p.text,
              image: p.image || undefined,
              href: p.link || "#join",
            }))
          : defaultPrograms,
        testimonials: c.testimonials.length
          ? c.testimonials.map((t) => ({ quote: t.quote, who: t.who, where: t.place, image: t.image || undefined }))
          : defaultTestimonials,
        partners: c.partners.length
          ? c.partners.filter((p) => p.image).map((p) => ({ name: p.name, logo: p.image as string, url: p.url || undefined }))
          : defaultPartners,
        news: c.news.length
          ? c.news.map((n) => ({ tag: n.tag, date: n.published_at, title: n.title, text: n.summary, image: n.image || undefined }))
          : defaultNews,
      });
    });
  }, []);

  const value = useMemo(() => site, [site]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
