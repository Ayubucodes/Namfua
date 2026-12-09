import Logo from "./Logo";
import NavLinks from "./NavLinks";
import Button from "./Button";
import MobileMenu from "./MobileMenu";
import { useScrolled } from "../hooks/useScrolled";

/** Static navbar at the top of the page. It slides away as soon as scrolling starts,
 *  handing over to the floating navbar (same threshold, same width). */
export default function Navbar() {
  const scrolled = useScrolled(4);

  return (
    <header className={`navbar ${scrolled ? "is-hidden" : ""}`} aria-hidden={scrolled}>
      <Logo />
      <NavLinks />
      <Button href="#donate">Donate Now</Button>
      <MobileMenu />
    </header>
  );
}
