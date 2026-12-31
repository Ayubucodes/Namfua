import PageBanner from "../components/PageBanner";
import Button from "../components/Button";
import { useSiteContent } from "../hooks/useSiteContent";
import { programDetails, slugify } from "../data/content";
import { brand } from "../lib/brand";

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export function ProgramList() {
  const { programs } = useSiteContent();
  return (
    <>
      <PageBanner
        eyebrow="What we do" title="Programs that change lives"
        text="Namfua designs and runs programs that help women, young people and children grow into changemakers in their communities."
        image="/images/namfua/women-skills.jpg" crumbs={[{ label: "Our Work" }]}
      />
      <section className="section">
        <div className="container">
          <div className="card-grid">
            {programs.map((p) => (
              <a className={`pcard pop ${p.image ? "" : "pcard-plain"} ${p.badge === "Now open" ? "is-open" : ""}`} href={`/programs/${slugify(p.title)}`} key={p.title}>
                {p.image && <img className="pcard-img" src={p.image} alt="" loading="lazy" />}
                <span className="pcard-shade" aria-hidden="true" />
                <span className={`pbadge ${p.badge === "Now open" ? "pbadge-open" : ""}`}>{p.badge === "Now open" && <i aria-hidden="true" />}{p.badge}</span>
                <div className="pcard-body">
                  <h3>{brand(p.title)}</h3>
                  <p>{brand(p.text)}</p>
                  <span className="pcard-link">Learn more <Arrow /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ProgramDetailPage({ slug }: { slug: string }) {
  const { programs } = useSiteContent();
  const idx = programs.findIndex((p) => slugify(p.title) === slug);
  const p = programs[idx];

  if (!p) {
    return (
      <>
        <PageBanner title="Program not found" crumbs={[{ label: "Our Work", href: "/programs" }, { label: "Not found" }]} />
        <section className="section"><div className="container center-col">
          <p>We couldn't find that program.</p>
          <Button variant="green" href="/programs">Back to all programs</Button>
        </div></section>
      </>
    );
  }

  const d = programDetails[slug];
  const open = p.badge === "Now open";
  const others = programs.filter((_, i) => i !== idx);

  return (
    <>
      <PageBanner eyebrow={p.badge} title={p.title} text={p.text} image={p.image || "/images/namfua/group-2.jpg"} crumbs={[{ label: "Our Work", href: "/programs" }, { label: p.title }]} />
      <section className="section">
        <div className="container post-layout">
          <article className="article">
            {p.image && <img className="article-img" src={p.image} alt="" />}
            <h2 className="prog-h">About this program</h2>
            {(d?.overview ?? [p.text]).map((t, i) => <p key={i} className={i === 0 ? "lede" : ""}>{brand(t)}</p>)}

            {d && (
              <>
                <h2 className="prog-h">What it offers</h2>
                <div className="hl-grid">
                  {d.highlights.map((h, i) => (
                    <div className="hl" key={h.title}><span>{i + 1}</span><h3>{brand(h.title)}</h3><p>{brand(h.text)}</p></div>
                  ))}
                </div>
                <h2 className="prog-h">How it works</h2>
                <ol className="timeline">
                  {d.steps.map((s) => <li key={s}>{brand(s)}</li>)}
                </ol>
              </>
            )}
            <div className="article-foot"><a className="explore" href="/programs">← All programs</a></div>
          </article>

          <aside className="side">
            <div className="side-card">
              <span className={`status ${open ? "is-open" : ""}`}>{open && <i aria-hidden="true" />}{p.badge}</span>
              <dl className="facts">
                <div><dt>Who it's for</dt><dd>{d?.who ?? "Women, youth and children"}</dd></div>
                <div><dt>Where</dt><dd>{d?.where ?? "Across Tanzania"}</dd></div>
              </dl>
              <Button variant="green" href="/#join">{open ? "Get involved" : "Join the waiting list"}</Button>
            </div>
            <div className="side-card side-donate">
              <h3>Fund this program</h3>
              <p>Your gift goes directly into {p.title.toLowerCase()}.</p>
              <Button variant="yellow" href="#donate">Donate now</Button>
            </div>
            {others.length > 0 && (
              <div className="side-card">
                <h3>Other programs</h3>
                <ul className="side-list">
                  {others.map((o) => (
                    <li key={o.title}><a href={`/programs/${slugify(o.title)}`}>
                      {o.image ? <img src={o.image} alt="" loading="lazy" /> : <img src="/images/namfua/group-2.jpg" alt="" />}
                      <span><strong>{brand(o.title)}</strong><small>{o.badge}</small></span>
                    </a></li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
