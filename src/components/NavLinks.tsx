export const NAV_LINKS = [
  "About",
  "Our Work",
  "Education",
  "Health",
  "Stories",
  "Get Involved",
  "Contact",
];

export default function NavLinks() {
  return (
    <nav className="nav-links" aria-label="Main">
      {NAV_LINKS.map((label) => (
        <a key={label} href="#" onClick={(e) => e.preventDefault()}>
          {label}
        </a>
      ))}
    </nav>
  );
}
