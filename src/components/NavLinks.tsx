export const NAV_LINKS = [
  { label: "About", href: "#story" },
  { label: "Focus Areas", href: "#focus" },
  { label: "Our Work", href: "#programs" },
  { label: "Stories", href: "#community" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#join" },
];

export default function NavLinks() {
  return (
    <nav className="nav-links" aria-label="Main">
      {NAV_LINKS.map((l) => (
        <a key={l.label} href={l.href}>
          {l.label}
        </a>
      ))}
    </nav>
  );
}
