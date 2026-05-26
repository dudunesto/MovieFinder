import { useEffect, useState } from 'react';
import { getGenres } from '../../services/tmdb';
import './Filters.css';

const YEARS = (() => {
  const current = new Date().getFullYear();
  const out = [];
  for (let y = current; y >= 1970; y--) out.push(y);
  return out;
})();

const COUNTRIES = [
  { code: 'US', name: 'Estados Unidos' },
  { code: 'GB', name: 'Reino Unido' },
  { code: 'FR', name: 'Francia' },
  { code: 'DE', name: 'Alemania' },
  { code: 'IT', name: 'Italia' },
  { code: 'ES', name: 'España' },
  { code: 'JP', name: 'Japón' },
  { code: 'KR', name: 'Corea del Sur' },
  { code: 'IN', name: 'India' },
  { code: 'MX', name: 'México' },
  { code: 'BR', name: 'Brasil' },
  { code: 'CA', name: 'Canadá' },
  { code: 'AU', name: 'Australia' },
  { code: 'CN', name: 'China' },
  { code: 'RU', name: 'Rusia' },
];

export default function Filters({ value, onChange }) {
  const [genres, setGenres] = useState([]);
  const [expandedSection, setExpandedSection] = useState('genre');

  useEffect(() => {
    getGenres()
      .then((data) => setGenres(data.genres || []))
      .catch(() => setGenres([]));
  }, []);

  const update = (patch) => onChange({ ...value, ...patch, page: 1 });
  const genreCount = value.genre ? value.genre.split(',').filter(Boolean).length : 0;
  const countryCount = value.country ? value.country.split(',').filter(Boolean).length : 0;
  const hasFilters = genreCount > 0 || value.year || value.ratingGte || countryCount > 0;

  return (
    <aside className="filters" aria-label="Filtros">
      <div className="filters__header">
        <h3 className="filters__title">Filtros</h3>
        {hasFilters && (
          <button
            type="button"
            className="filters__reset-badge"
            onClick={(e) => {
              e.preventDefault();
              onChange({ ...value, genre: '', year: '', ratingGte: '', country: '', page: 1 });
            }}
            aria-label="Limpiar todos los filtros"
          >
            Limpiar
          </button>
        )}
      </div>

      <div className="filters__section">
        <button
          type="button"
          className={`filters__section-header ${expandedSection === 'genre' ? 'filters__section-header--open' : ''}`}
          onClick={() => setExpandedSection(expandedSection === 'genre' ? '' : 'genre')}
        >
          <span className="filters__section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 2v20M2 12h20" />
            </svg>
            Género
          </span>
          {value.genre && (
            <span className="filters__active-badge">
              {value.genre.split(',').filter(Boolean).length}
            </span>
          )}
        </button>
        {expandedSection === 'genre' && (
          <div className="filters__content">
            <div className="filters__chips">
              {genres.map((g) => {
                const selectedGenres = value.genre ? value.genre.split(',') : [];
                const active = selectedGenres.includes(String(g.id));
                return (
                  <button
                    key={g.id}
                    type="button"
                    className={`filters__chip ${active ? 'filters__chip--active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      let newGenres = selectedGenres.filter(gen => gen);
                      if (active) {
                        newGenres = newGenres.filter(gen => gen !== String(g.id));
                      } else {
                        newGenres.push(String(g.id));
                      }
                      update({ genre: newGenres.join(',') });
                    }}
                  >
                    {g.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="filters__section">
        <button
          type="button"
          className={`filters__section-header ${expandedSection === 'year' ? 'filters__section-header--open' : ''}`}
          onClick={() => setExpandedSection(expandedSection === 'year' ? '' : 'year')}
        >
          <span className="filters__section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            Año
          </span>
          {value.year && <span className="filters__active-badge">1</span>}
        </button>
        {expandedSection === 'year' && (
          <div className="filters__content">
            <div className="filters__year-slider">
              <input
                type="range"
                min="1970"
                max={new Date().getFullYear()}
                value={value.year || new Date().getFullYear()}
                onChange={(e) => update({ year: e.target.value })}
                className="filters__range"
              />
              <div className="filters__year-display">
                {value.year ? `Desde ${value.year}` : 'Todos los años'}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="filters__section">
        <button
          type="button"
          className={`filters__section-header ${expandedSection === 'rating' ? 'filters__section-header--open' : ''}`}
          onClick={() => setExpandedSection(expandedSection === 'rating' ? '' : 'rating')}
        >
          <span className="filters__section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            Valoración
          </span>
          {value.ratingGte && <span className="filters__active-badge">1</span>}
        </button>
        {expandedSection === 'rating' && (
          <div className="filters__content">
            <div className="filters__rating-slider">
              <input
                type="range"
                min="0"
                max="10"
                step="0.5"
                value={value.ratingGte || 0}
                onChange={(e) => update({ ratingGte: e.target.value ? Number(e.target.value) : '' })}
                className="filters__range"
              />
              <div className="filters__rating-display">
                {value.ratingGte ? `${value.ratingGte}+ estrellas` : 'Todas las valoraciones'}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="filters__section">
        <button
          type="button"
          className={`filters__section-header ${expandedSection === 'country' ? 'filters__section-header--open' : ''}`}
          onClick={() => setExpandedSection(expandedSection === 'country' ? '' : 'country')}
        >
          <span className="filters__section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              <path d="M2 12h20" />
            </svg>
            País
          </span>
          {value.country && (
            <span className="filters__active-badge">
              {value.country.split(',').filter(Boolean).length}
            </span>
          )}
        </button>
        {expandedSection === 'country' && (
          <div className="filters__content">
            <div className="filters__chips">
              {COUNTRIES.map((c) => {
                const selectedCountries = value.country ? value.country.split(',') : [];
                const active = selectedCountries.includes(c.code);
                return (
                  <button
                    key={c.code}
                    type="button"
                    className={`filters__chip ${active ? 'filters__chip--active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      let newCountries = selectedCountries.filter(cnt => cnt);
                      if (active) {
                        newCountries = newCountries.filter(cnt => cnt !== c.code);
                      } else {
                        newCountries.push(c.code);
                      }
                      update({ country: newCountries.join(',') });
                    }}
                  >
                    {c.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
