import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import SearchBar from '../SearchBar/SearchBar.jsx';
import './Header.css';

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__inner container">
        <Link to="/" className="header__logo" aria-label="Inicio MovieFinder">
          MovieFinder
        </Link>

        <nav className="header__nav" aria-label="Principal">
          <NavLink to="/" end className="header__link">
            Inicio
          </NavLink>
          <NavLink to="/buscar" className="header__link">
            Explorar
          </NavLink>
          <NavLink to="/biblioteca" className="header__link">
            Mi Biblioteca
          </NavLink>
        </nav>

        <div className="header__actions">
          <button
            type="button"
            className="header__icon-btn"
            onClick={(e) => {
              e.preventDefault();
              setSearchOpen((v) => !v);
            }}
            aria-label="Abrir búsqueda"
            aria-expanded={searchOpen}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>
          <button
            type="button"
            className="header__icon-btn"
            aria-label="Cuenta de usuario"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="header__search-popover container">
          <SearchBar variant="compact" />
        </div>
      )}
    </header>
  );
}
