import { useCallback, useEffect, useState } from "react";
import PageBanner from "../components/PageBanner";
import { gallery, galleryYears } from "../data/features";
import { brand } from "../lib/brand";

const PAGE = 9;

export default function Gallery() {
  const [year, setYear] = useState(galleryYears[0]);
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);

  const items = gallery.filter((g) => g.year === year);
  const visible = items.slice(0, shown);

  const pick = (y: number) => { setYear(y); setShown(PAGE); };
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + visible.length) % visible.length)), [visible.length]);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open, step]);

  const cur = open !== null ? visible[open] : null;

  return (
    <>
      <PageBanner eyebrow="Gallery" title="Moments from our work" text="Photos from our work and the causes we stand for." image="/images/namfua/girls-education.jpg" crumbs={[{ label: "Gallery" }]} />
      <section className="section">
        <div className="container">
          <div className="filters gallery-tabs" role="tablist" aria-label="Gallery year">
            {galleryYears.map((y) => (
              <button key={y} role="tab" aria-selected={year === y} className={year === y ? "is-on" : ""} onClick={() => pick(y)}>{y}</button>
            ))}
          </div>
          <div className="gallery-grid">
            {visible.map((g, i) => (
              <button className="gallery-item" key={`${g.src}-${i}`} onClick={() => setOpen(i)} aria-label={`Open photo: ${g.caption}`}>
                <img src={g.src} alt={g.caption} loading="lazy" />
                <span>{brand(g.caption)}</span>
              </button>
            ))}
          </div>
          {shown < items.length && (
            <div className="center"><button className="btn btn-outline load-more" onClick={() => setShown((n) => n + PAGE)}><span>Load more</span></button></div>
          )}
        </div>
      </section>

      {cur && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setOpen(null)}>
          <button className="lb-close" aria-label="Close" onClick={() => setOpen(null)}>×</button>
          <button className="lb-nav lb-prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={cur.src} alt={cur.caption} />
            <figcaption>{brand(cur.caption)} <small>{open! + 1} / {visible.length}</small></figcaption>
          </figure>
          <button className="lb-nav lb-next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
        </div>
      )}
    </>
  );
}
