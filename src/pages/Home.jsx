import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { getNowPlaying, getAnimeMovies } from '../services/tmdb';
import SearchBar from '../components/SearchBar/SearchBar.jsx';
import GenreChips from '../components/GenreChips/GenreChips.jsx';
import MovieGrid from '../components/MovieGrid/MovieGrid.jsx';
import Loader from '../components/Loader/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx';
import './Home.css';

export default function Home() {
  const { data, loading, error } = useFetch(() => getNowPlaying(1), []);
  const { data: animeData, loading: animeLoading, error: animeError } = useFetch(() => getAnimeMovies(1), []);

  return (
    <div className="home">
      <section className="home__hero">
        <div className="home__hero-glow home__hero-glow--blue" />
        <div className="home__hero-glow home__hero-glow--orange" />
        <div className="container home__hero-content">
          <h1 className="home__title">
            Encuentra tu próxima<br />gran historia.
          </h1>
          <SearchBar variant="hero" />
          <GenreChips />
        </div>
      </section>

      <section className="home__section container">
        <div className="home__section-header">
          <h2>Últimos Estrenos</h2>
          <Link to="/buscar" className="home__see-all">
            Ver todos
          </Link>
        </div>
        {loading && <Loader />}
        {error && <ErrorMessage error={error} />}
        {data && (
          <MovieGrid
            movies={data.results?.slice(0, 10) || []}
            emptyMessage="No hay estrenos disponibles ahora mismo."
          />
        )}
      </section>

      <section className="home__section container">
        <div className="home__section-header">
          <h2>Anime</h2>
          <Link
            to="/buscar?country=JP&genre=16"
            className="home__see-all"
          >
            Ver todos
          </Link>
        </div>
        {animeLoading && <Loader />}
        {animeError && <ErrorMessage error={animeError} />}
        {animeData && (
          <MovieGrid
            movies={animeData.results?.slice(0, 10) || []}
            emptyMessage="No hay animes disponibles ahora mismo."
          />
        )}
      </section>
    </div>
  );
}
