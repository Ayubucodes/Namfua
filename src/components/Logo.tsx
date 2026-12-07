export default function Logo() {
  return (
    <a
      className="logo"
      href="#"
      onClick={(e) => e.preventDefault()}
      aria-label="Namfua home"
    >
      <img className="logo-mark" src="/images/logo.png" alt="" />
      <span className="logo-text">Namfua</span>
    </a>
  );
}
