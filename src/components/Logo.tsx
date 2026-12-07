export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className={`logo ${light ? "logo-light" : ""}`} href="#top" aria-label="Namfua home">
      <img className="logo-mark" src="/images/logo.png" alt="" />
      <span className="logo-text">Namfua</span>
    </a>
  );
}
