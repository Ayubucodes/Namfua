import { brand } from "../lib/brand";
type Crumb = { label: string; href?: string };

/** Inner-page header: dark green banner with title and breadcrumb (like an "About" page banner). */
export default function PageBanner({ eyebrow, title, text, image, crumbs }: {
  eyebrow?: string; title: string; text?: string; image?: string; crumbs: Crumb[];
}) {
  return (
    <section className="page-banner">
      {image && <span className="banner-photo" data-src={image} style={{ backgroundImage: `url("${image}")` }} aria-hidden="true" />}
      <span className="banner-orb banner-orb-1" aria-hidden="true" /><span className="banner-orb banner-orb-2" aria-hidden="true" />
      <div className="container banner-in">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          {crumbs.map((c) => (
            <span key={c.label}>
              <i aria-hidden="true">/</i>
              {c.href ? <a href={c.href}>{brand(c.label)}</a> : <b aria-current="page">{brand(c.label)}</b>}
            </span>
          ))}
        </nav>
        {eyebrow && <span className="eyebrow eyebrow-yellow">{brand(eyebrow)}</span>}
        <h1>{brand(title)}</h1>
        {text && <p>{brand(text)}</p>}
      </div>
    </section>
  );
}
