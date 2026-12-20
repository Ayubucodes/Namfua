type Crumb = { label: string; href?: string };

/** Inner-page header: dark green banner with title and breadcrumb (like an "About" page banner). */
export default function PageBanner({ eyebrow, title, text, image, crumbs }: {
  eyebrow?: string; title: string; text?: string; image?: string; crumbs: Crumb[];
}) {
  return (
    <section className="page-banner" style={image ? { backgroundImage: `linear-gradient(90deg, rgba(8,50,8,.62) 0%, rgba(8,50,8,.32) 55%, rgba(8,50,8,.08) 100%), url(${image})` } : undefined}>
      <span className="banner-orb banner-orb-1" aria-hidden="true" /><span className="banner-orb banner-orb-2" aria-hidden="true" />
      <div className="container banner-in">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          {crumbs.map((c) => (
            <span key={c.label}>
              <i aria-hidden="true">/</i>
              {c.href ? <a href={c.href}>{c.label}</a> : <b aria-current="page">{c.label}</b>}
            </span>
          ))}
        </nav>
        {eyebrow && <span className="eyebrow eyebrow-yellow">{eyebrow}</span>}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}
