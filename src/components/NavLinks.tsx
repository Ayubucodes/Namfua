import { usePath } from "../lib/router";

export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Focus Areas", href: "/#focus" },
  { label: "Our Work", href: "/programs" },
  { label: "Stories", href: "/stories" },
  { label: "News", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function NavLinks() {
  const path = usePath();
  return (
    <nav className="nav-links" aria-label="Main">
      {NAV_LINKS.map((l) => (
        <a key={l.label} href={l.href} aria-current={!l.href.includes("#") && path.startsWith(l.href) ? "page" : undefined}>
          {l.label}
        </a>
      ))}
    </nav>
  );
}
