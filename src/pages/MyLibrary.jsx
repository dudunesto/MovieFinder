import { useState } from 'react';
import { useLibrary } from '../hooks/useLibrary';
import MovieGrid from '../components/MovieGrid/MovieGrid.jsx';
import './MyLibrary.css';

const TABS = [
  { id: 'pending', label: 'Pendientes de Ver' },
  { id: 'watched', label: 'Películas Vistas' },
  { id: 'liked', label: 'Me Gusta' }
];

export default function MyLibrary() {
  const { watched, pending, liked } = useLibrary();
  const [active, setActive] = useState('pending');

  const getLikedMovies = () => {
    const allMovies = [...watched, ...pending];
    return allMovies.filter((m) => liked.includes(m.id));
  };

  const movies = active === 'watched' ? watched : active === 'pending' ? pending : getLikedMovies();

  return (
    <div className="my-library container">
      <header className="my-library__header">
        <h1>Mi Biblioteca</h1>
        <p className="my-library__subtitle">
          Gestiona tus películas vistas y las que quieres ver.
        </p>
      </header>

      <div className="my-library__tabs" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            className={`my-library__tab ${
              active === tab.id ? 'my-library__tab--active' : ''
            }`}
            onClick={(e) => {
              e.preventDefault();
              setActive(tab.id);
            }}
          >
            {tab.label}
            <span className="my-library__count">
              {tab.id === 'watched' ? watched.length : tab.id === 'pending' ? pending.length : getLikedMovies().length}
            </span>
          </button>
        ))}
      </div>

      <MovieGrid
        movies={movies}
        emptyMessage={
          active === 'pending'
            ? 'No tienes películas pendientes. Añade tus favoritas para verlas más tarde.'
            : active === 'watched'
            ? 'Aún no has marcado ninguna película como vista. Explora el catálogo y márcalas desde la vista de detalle.'
            : 'No tienes películas marcadas como "Me Gusta". Explora el catálogo y marca tus favoritas.'
        }
      />
    </div>
  );
}
