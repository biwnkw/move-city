import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <header className="header" role="banner">
      <div className="header-container">
        <a href="#" className="logo" aria-label="Move City - Página inicial">
          <span>Move City</span>
        </a>

        {/* Botão mobile */}
        <button
          className="mobile-menu-toggle"
          aria-label="Abrir menu de navegação"
          aria-expanded={menuOpen}
          onClick={toggleMobileMenu}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="#4F6F52" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>

        {/* Menu */}
        <nav aria-label="Navegação principal">
          <ul className={`nav-menu ${menuOpen ? "active" : ""}`} id="nav-menu">
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#impacto">Impacto</a></li>
            <li><a href="#historias">Histórias</a></li>
            <li><a href="#regioes">Regiões</a></li>
            <li><a href="#ajudar">Como Ajudar</a></li>
            <li>
              <a
                href="#participar"
                className="header-cta"
                aria-label="Participar da campanha"
              >
                Participar
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
