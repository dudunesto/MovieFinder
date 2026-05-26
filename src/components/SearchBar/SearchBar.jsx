import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

export default function SearchBar({
  initialValue = '',
  placeholder = 'Busca películas, actores o directores...',
  variant = 'default'
}) {
  const [value, setValue] = useState(initialValue);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = value.trim();
    if (!q) return;
    navigate(`/buscar?q=${encodeURIComponent(q)}`);
  };

  return (
    <form
      className={`search-bar search-bar--${variant}`}
      onSubmit={handleSubmit}
      role="search"
    >
      <input
        type="search"
        className="search-bar__input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="Buscar películas"
      />
      <button
        type="submit"
        className="search-bar__submit"
        aria-label="Buscar"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      </button>
    </form>
  );
}
