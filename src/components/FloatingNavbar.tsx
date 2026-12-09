import Logo from "./Logo";
import NavLinks from "./NavLinks";
import Button from "./Button";
import MobileMenu from "./MobileMenu";
import { useScrolled } from "../hooks/useScrolled";

/** Frosted pill navbar that drops in from the top once the user scrolls down. */
export default function FloatingNavbar() {
  const visible = useScrolled(4);

  return (
    <header
      className={`navbar-floating ${visible ? "is-visible" : ""}`}
      aria-hidden={!visible}
    >
      <Logo />
      <NavLinks />
      <Button href="#donate">Donate Now</Button>
      <MobileMenu />
    </header>
  );
}
