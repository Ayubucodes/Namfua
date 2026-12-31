export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className={`logo ${light ? "logo-light" : ""}`} href="/" aria-label={light ? "NOT home" : "Namfua home"}>
      <img className="logo-mark" src="/images/logo.png" alt="" />
      <span className="logo-text">{light ? <em>NOT</em> : "Namfua"}</span>
    </a>
  );
}
