import { useEffect, useMemo, useState } from "react";
import PageBanner from "../components/PageBanner";
import Button from "../components/Button";
import { stories, newsPosts, type StoryItem } from "../data/content";
import { useSiteContent } from "../hooks/useSiteContent";
import { brand } from "../lib/brand";

export type Kind = "stories" | "news";

const CONFIG = {
  stories: {
    label: "Stories", base: "/stories", eyebrow: "Stories", title: "Stories from our communities",
    text: "Real people, real change. Read how women, young people and families are shaping their own development.",
    image: "/images/namfua/community-health.jpg", posts: stories as StoryItem[], cta: "Read the story",
  },
  news: {
    label: "News", base: "/news", eyebrow: "News & updates", title: "Latest news from Namfua",
    text: "Milestones, event recaps and announcements from across the Namfua community.",
    image: "/images/namfua/child-meal.jpg", posts: newsPosts as StoryItem[], cta: "Read the news",
  },
} as const;

/** News shows what was uploaded in the admin first, then the built-in articles that weren't. */
function usePosts(kind: Kind) {
  const { adminPosts, loaded } = useSiteContent();
  const posts: StoryItem[] = useMemo(() => {
    if (kind !== "news") return CONFIG[kind].posts;
    const taken = new Set(adminPosts.map((p) => p.slug));
    const all = [...(adminPosts as StoryItem[]), ...CONFIG.news.posts.filter((p) => !taken.has(p.slug))];
    // The main (large) story is always the first built-in article, with its picture from the project files.
    const lead = CONFIG.news.posts[0];
    const main = all.find((p) => p.slug === lead.slug) ?? lead;
    return [{ ...main, image: lead.image }, ...all.filter((p) => p.slug !== lead.slug)];
  }, [kind, adminPosts]);
  return { posts, loaded };
}

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

function PostCard({ p, base }: { p: StoryItem; base: string }) {
  return (
    <a className="card post-card pop" href={`${base}/${p.slug}`}>
      <div className="card-img">
        <img src={p.image} alt="" loading="lazy" />
        <span className="img-chip">{p.category}</span>
      </div>
      <div className="card-body">
        <div className="meta"><span className="meta-place">{p.place}</span><time>{p.date}</time></div>
        <h3>{brand(p.title)}</h3>
        <p>{brand(p.excerpt)}</p>
        <span className="card-link">{p.readTime} <i aria-hidden="true">→</i></span>
      </div>
    </a>
  );
}

export function PostList({ kind }: { kind: Kind }) {
  const c = CONFIG[kind];
  const { posts } = usePosts(kind);
  const cats = useMemo(() => ["All", ...Array.from(new Set(posts.map((p) => p.category)))], [posts]);
  const [filter, setFilter] = useState("All");
  const [q, setQ] = useState("");
  useEffect(() => { setFilter("All"); setQ(""); }, [kind]);

  const list = posts.filter((p) =>
    (filter === "All" || p.category === filter) &&
    (!q.trim() || (p.title + p.excerpt + p.place).toLowerCase().includes(q.trim().toLowerCase()))
  );
  const [featured, ...rest] = list;
  const showFeature = filter === "All" && !q.trim();

  return (
    <>
      <PageBanner eyebrow={c.eyebrow} title={c.title} text={c.text} image={c.image} crumbs={[{ label: c.label }]} />
      <section className="section">
        <div className="container">
          <div className="toolbar">
            <div className="filters" role="tablist" aria-label={`Filter ${c.label}`}>
              {cats.map((f) => (
                <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? "is-on" : ""} onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>
            <label className="search">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" /><path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              <input type="search" placeholder={`Search ${c.label.toLowerCase()}…`} value={q} onChange={(e) => setQ(e.target.value)} aria-label={`Search ${c.label}`} />
            </label>
          </div>

          {list.length === 0 && <p className="empty">Nothing found. Try another category or search.</p>}

          {showFeature && featured && (
            <a className="feature pop" href={`${c.base}/${featured.slug}`}>
              <div className="feature-img">
                <img src={featured.image} alt="" />
                <span className="img-chip img-chip-gold">Featured</span>
              </div>
              <div className="feature-body">
                <div className="meta meta-left"><span className="tag">{featured.category}</span><time>{featured.date}</time><span className="meta-place">· {featured.place}</span></div>
                <h2>{brand(featured.title)}</h2>
                <p>{brand(featured.excerpt)}</p>
                <span className="feature-cta">{c.cta}<Arrow /></span>
              </div>
            </a>
          )}

          {(showFeature ? rest : list).length > 0 && (
            <div className="card-grid post-grid">
              {(showFeature ? rest : list).map((p) => <PostCard key={p.slug} p={p} base={c.base} />)}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function PostDetail({ kind, slug }: { kind: Kind; slug: string }) {
  const { posts, loaded } = usePosts(kind);
  const c = CONFIG[kind];
  const post = posts.find((p) => p.slug === slug);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  if (!post && !loaded) return <PageBanner title="Loading…" crumbs={[{ label: c.label, href: c.base }]} />;

  if (!post) {
    return (
      <>
        <PageBanner title="Page not found" crumbs={[{ label: c.label, href: c.base }, { label: "Not found" }]} />
        <section className="section"><div className="container center-col">
          <p>We couldn't find that page.</p>
          <Button variant="green" href={c.base}>Back to {c.label.toLowerCase()}</Button>
        </div></section>
      </>
    );
  }

  const url = window.location.href;
  const more = posts.filter((p) => p.slug !== slug);
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* ignore */ }
  };

  return (
    <>
      <div className="read-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      <PageBanner
        eyebrow={post.category} title={post.title} image={post.image}
        crumbs={[{ label: c.label, href: c.base }, { label: post.title }]}
      />
      <section className="section">
        <div className="container post-layout">
          <article className="article">
            <div className="article-meta">
              <span><b>Place</b>{post.place}</span>
              <span><b>Date</b>{post.date}</span>
              <span><b>Read</b>{post.readTime}</span>
            </div>
            <img className="article-img" src={post.image} alt="" />
            <p className="lede">{brand(post.excerpt)}</p>
            {post.body.map((p, i) =>
              p.startsWith("> ") ? <blockquote key={i}>&ldquo;{brand(p.slice(2))}&rdquo;</blockquote> : <p key={i}>{brand(p)}</p>
            )}
            <div className="share">
              <span>Share</span>
              <a href={`https://wa.me/?text=${encodeURIComponent(post.title + " " + url)}`} target="_blank" rel="noreferrer">WhatsApp</a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">Facebook</a>
              <button onClick={copy}>{copied ? "Link copied ✓" : "Copy link"}</button>
            </div>
            <div className="article-foot">
              <a className="explore" href={c.base}>← All {c.label.toLowerCase()}</a>
            </div>
          </article>

          <aside className="side">
            <div className="side-card side-donate">
              <h3>Support this work</h3>
              <p>Every contribution goes straight into programs for women, youth and children.</p>
              <Button variant="yellow" href="#donate">Donate now</Button>
            </div>
            <div className="side-card">
              <h3>More {c.label.toLowerCase()}</h3>
              <ul className="side-list">
                {more.slice(0, 4).map((m) => (
                  <li key={m.slug}>
                    <a href={`${c.base}/${m.slug}`}>
                      <img src={m.image} alt="" loading="lazy" />
                      <span><strong>{brand(m.title)}</strong><small>{m.category} · {m.date}</small></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
