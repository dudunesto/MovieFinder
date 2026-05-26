import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { searchMovies, discoverMovies } from '../services/tmdb';
import Filters from '../components/Filters/Filters.jsx';
import MovieGrid from '../components/MovieGrid/MovieGrid.jsx';
import Pagination from '../components/Pagination/Pagination.jsx';
import Loader from '../components/Loader/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx';
import './SearchResults.css';

export default function SearchResults() {
  const [params, setParams] = useSearchParams();

  const q = params.get('q') || '';
  const genre = params.get('genre') || '';
  const year = params.get('year') || '';
  const ratingGte = params.get('rating') || '';
  const country = params.get('country') || '';
  const page = Number(params.get('page')) || 1;

  const filters = useMemo(
    () => ({ q, genre, year, ratingGte, country, page }),
    [q, genre, year, ratingGte, country, page]
  );

  const updateFilters = (next) => {
    const newParams = new URLSearchParams();
    if (next.q) newParams.set('q', next.q);
    if (next.genre) newParams.set('genre', next.genre);
    if (next.year) newParams.set('year', next.year);
    if (next.ratingGte) newParams.set('rating', next.ratingGte);
    if (next.country) newParams.set('country', next.country);
    if (next.page && next.page > 1) newParams.set('page', next.page);
    setParams(newParams);
  };

  const fetcher = () => {
    if (q) {
      return searchMovies(q, page);
    }
    return discoverMovies({ page, genre, year, ratingGte, country });
  };

  const { data, loading, error } = useFetch(fetcher, [
    q,
    genre,
    year,
    ratingGte,
    country,
    page
  ]);

  const total = data?.total_results || 0;
  const totalPages = data?.total_pages || 0;
  const results = data?.results || [];

  return (
    <div className="search-results container">
      <header className="search-results__header">
        {q ? (
          <h1 className="search-results__title">
            Resultados para: <span className="search-results__query">"{q}"</span>
          </h1>
        ) : (
          <h1 className="search-results__title">Explorar películas</h1>
        )}
        {!loading && !error && (
          <p className="search-results__count">
            {total > 0
              ? `Se encontraron ${total.toLocaleString('es-ES')} películas coincidentes.`
              : ''}
          </p>
        )}
      </header>

      <div className="search-results__layout">
        <Filters value={filters} onChange={updateFilters} />

        <div className="search-results__main">
          {loading && <Loader />}
          {error && <ErrorMessage error={error} />}
          {!loading && !error && (
            <>
              <MovieGrid
                movies={results}
                emptyMessage="No hemos encontrado resultados. Prueba con otros términos o filtros."
              />
              <Pagination
                page={page}
                totalPages={totalPages}
                onChange={(p) => updateFilters({ ...filters, page: p })}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
