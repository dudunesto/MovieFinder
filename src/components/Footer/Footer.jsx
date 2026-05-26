import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <span className="footer__brand">MovieFinder</span>
        <p className="footer__text">
          © {new Date().getFullYear()} MovieFinder. La experiencia cinematográfica
          definitiva.
        </p>
        <nav className="footer__links" aria-label="Pie">
          <a href="#privacidad">Privacidad</a>
          <a href="#terminos">Términos</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </div>
    </footer>
  );
}
