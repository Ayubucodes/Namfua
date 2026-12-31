import { useState, type FormEvent } from "react";
import Button from "./Button";
import Logo from "./Logo";
import { useSiteContent } from "../hooks/useSiteContent";
import { subscribe } from "../lib/api";
import { SocialLinks } from "../pages/Contact";
import {
  MOTTO, focusAreas, howWeWork, footerColumns, slugify,
} from "../data/content";
import { brand } from "../lib/brand";

function Heading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className={`sec-head reveal ${light ? "is-light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{brand(title)}</h2>
      {text && <p>{brand(text)}</p>}
    </div>
  );
}

export function Story() {
  return (
    <section className="section" id="story">
      <div className="container story">
        <div className="story-media reveal">
          <img src="/images/namfua/girls-education.jpg" alt="A girl raising her hand in class" loading="lazy" />
          <div className="story-badge">
            <strong>Since 2020</strong>
            <span>Registered 2026</span>
          </div>
        </div>
        <div className="story-body reveal">
          <span className="eyebrow">Discover our story</span>
          <h2>Welcome to <em>NOT</em></h2>
          <p>
            <em>NOT</em> began in 2020 as a small community effort to stand beside women, youth and
            children who were too often left out of development. Over the years we kept showing up:
            paying school fees, running health outreach and training women to earn for their families.
          </p>
          <p>
            In 2026 <em>NOT</em> became a registered NGO in Tanzania, so we can partner openly, report
            transparently and reach many more communities.
          </p>
          <p className="motto">&ldquo;{MOTTO}.&rdquo;</p>
          <Button variant="green" href="/about">Read our full story</Button>
        </div>
      </div>
    </section>
  );
}

export function Focus() {
  return (
    <section className="section section-tint" id="focus">
      <div className="container">
        <Heading
          eyebrow="How we work."
          title="Our focus areas"
          text="Namfua works where the gaps are widest. These six focus areas describe what it takes to help women, youth and children thrive."
        />
        <div className="focus-grid">
          {focusAreas.map((f, i) => (
            <article className="focus-card reveal" key={f.n} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
              <span className="focus-n">{f.n}</span>
              <h3>{brand(f.title)}</h3>
              <p>{brand(f.text)}</p>
            </article>
          ))}
        </div>
        <ol className="steps">
          {howWeWork.map((s, i) => (
            <li className="reveal" key={s.title}>
              <span>{i + 1}</span>
              <div>
                <strong>{brand(s.title)}</strong>
                <p>{brand(s.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Programs() {
  const { programs } = useSiteContent();
  return (
    <section className="section" id="programs">
      <div className="container">
        <Heading
          eyebrow="What we do."
          title="Programs that change lives"
          text="Namfua designs and runs programs that help women, young people and children grow into changemakers in their communities."
        />
        <div className="card-grid">
          {programs.map((p, i) => (
            <a
              className={`pcard reveal ${p.image ? "" : "pcard-plain"} ${p.badge === "Now open" ? "is-open" : ""}`}
              href={`/programs/${slugify(p.title)}`}
              key={p.title}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {p.image && <img className="pcard-img" src={p.image} alt="" loading="lazy" />}
              <span className="pcard-shade" aria-hidden="true" />
              <span className={`pbadge ${p.badge === "Now open" ? "pbadge-open" : ""}`}>
                {p.badge === "Now open" && <i aria-hidden="true" />}
                {p.badge}
              </span>
              <div className="pcard-body">
                <h3>{brand(p.title)}</h3>
                <p>{brand(p.text)}</p>
                <span className="pcard-link">
                  Learn more
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
        <div className="center reveal"><Button variant="outline" href="/programs">View all programs</Button></div>
      </div>
    </section>
  );
}

export function Community() {
  const { testimonials } = useSiteContent();
  return (
    <section className="section section-cream" id="community">
      <div className="container">
        <div className="split-head reveal">
          <div>
            <h2>What our community says</h2>
            <p>Mothers, young people and partners on what changed when we worked together.</p>
          </div>
          <a className="explore" href="/stories">
            Explore more
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
        <div className="card-grid quote-grid">
          {testimonials.map((t, i) => (
            <figure className="quote reveal" key={t.quote} style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="quote-mark" aria-hidden="true">&ldquo;</span>
              <blockquote>{brand(t.quote)}</blockquote>
              <figcaption>
                {t.image ? <img src={t.image} alt="" loading="lazy" /> : <span className="avatar-letter">{t.who[0]}</span>}
                <span><strong>{brand(t.who)}</strong><small>{brand(t.where)}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Partners() {
  const { partners } = useSiteContent();
  // repeat the list so the scrolling strip always fills the screen, then twice for a seamless loop
  const base = partners.length >= 6 ? partners : Array.from({ length: Math.ceil(6 / partners.length) * partners.length }, (_, i) => partners[i % partners.length]);
  const row = [...base, ...base];
  return (
    <section className="section" id="partners">
      <div className="container">
        <Heading
          eyebrow="Our partners"
          title="Together we go further"
          text="We create impact through the support of these sponsors and partners. Sponsors, partners and collaborators who back the work with us."
        />
      </div>
      <div className="marquee reveal" aria-label="Partner logos">
        <div className="marquee-track">
          {row.map((p, i) => (
            <span className="partner" key={i}>
              {p.url ? <a href={p.url} target="_blank" rel="noreferrer"><img src={p.logo} alt={p.name} loading="lazy" /></a> : <img src={p.logo} alt={p.name} loading="lazy" />}
            </span>
          ))}
        </div>
      </div>
      <div className="container center reveal">
        <Button variant="outline" href="/contact?topic=partner">Become a partner</Button>
      </div>
    </section>
  );
}

export function News() {
  const { news } = useSiteContent();
  return (
    <section className="section section-tint" id="news">
      <div className="container">
        <Heading
          eyebrow="News"
          title="Recent work."
          text="What's happening across the Namfua community: milestones, event recaps, stories and the people behind the work."
        />
        <div className="card-grid">
          {news.map((n, i) => (
            <a className="card reveal" href={n.slug ? `/news/${n.slug}` : "/news"} key={n.title} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="card-img">
                {n.image ? <img src={n.image} alt="" loading="lazy" /> : <div className="card-img-empty" />}
              </div>
              <div className="card-body">
                <div className="meta"><span className="tag">{n.tag}</span><time>{n.date}</time></div>
                <h3>{brand(n.title)}</h3>
                <p>{brand(n.text)}</p>
                <span className="card-link">Read more <i aria-hidden="true">→</i></span>
              </div>
            </a>
          ))}
        </div>
        <div className="center reveal"><Button variant="outline" href="/news">View all news</Button></div>
      </div>
    </section>
  );
}

export function Join() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const r = await subscribe(email);
    setBusy(false);
    if (r.ok) setSent(true);
    else setError(r.error || "Something went wrong");
  };
  return (
    <section className="section" id="join">
      <div className="container">
        <div className="join reveal">
          <div className="join-main" style={{ backgroundImage: "linear-gradient(90deg, rgba(8,50,8,.62) 0%, rgba(8,50,8,.32) 55%, rgba(8,50,8,.08) 100%), url(/images/namfua/group-3.jpg)" }}>
            <span className="eyebrow eyebrow-yellow">We've been waiting for you</span>
            <h2>Build with us.</h2>
            <p>
              Whether you are a donor, a company, a school, a mentor or a neighbour who cares, there
              is a place for you in <em>NOT</em>. Development is our voice, and yours makes it louder.
            </p>
            <div className="join-actions">
              <Button variant="yellow" href="#donate">Donate now</Button>
              <Button variant="light" href="/contact?topic=partner">Partner with us</Button>
              <Button variant="link" href="/contact?topic=volunteer">Or volunteer with us</Button>
            </div>
          </div>
          <div className="join-news">
            <h3>Join the <em>NOT</em> community</h3>
            <p>Field notes from our programs, first looks at new projects and honest impact updates. No noise.</p>
            <ul>
              <li>Stories from the communities we serve</li>
              <li>First look at new programs</li>
              <li>Impact updates as we report them</li>
              <li>Invitations to events</li>
            </ul>
            {sent ? (
              <p className="thanks">Thank you! You're on the list.</p>
            ) : (
              <form onSubmit={onSubmit}>
                <input type="email" required placeholder="Email address" aria-label="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
                <Button type="submit" variant="green">{busy ? "Sending…" : "Subscribe"}</Button>
                {error && <p className="sub-error" role="alert">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>{MOTTO}. Standing with women, youth and children across Tanzania.</p>
          <p className="muted">Working since 2020 · Registered NGO 2026</p>
          <SocialLinks />
        </div>
        {footerColumns.map((c) => (
          <div key={c.title}>
            <h4>{c.title}</h4>
            <ul>
              {c.links.map(([label, href]) => (
                <li key={label}><a href={href}>{brand(label)}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container footer-bottom">
        <span>© 2026 <em>NOT</em></span>
        <span className="footer-legal">
          <a href="/contact">Contact</a>
          <a href="#top">Privacy Policy</a>
          <a href="#top">Child Protection Policy</a>
          <a href="#top">Terms</a>
        </span>
      </div>
    </footer>
  );
}
