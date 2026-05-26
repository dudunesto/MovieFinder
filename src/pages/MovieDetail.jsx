import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { getMovieDetail } from '../services/tmdb';
import { backdropUrl, posterUrl } from '../utils/imageUrl';
import LibraryActions from '../components/LibraryActions/LibraryActions.jsx';
import Loader from '../components/Loader/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx';
import CastCarousel from '../components/CastCarousel/CastCarousel.jsx';
import './MovieDetail.css';

function getDirector(credits) {
  if (!credits?.crew) return null;
  return credits.crew.find((p) => p.job === 'Director')?.name || null;
}

function getTrailerKey(videos) {
  if (!videos?.results) return null;
  const trailer =
    videos.results.find(
      (v) => v.site === 'YouTube' && v.type === 'Trailer' && v.official
    ) ||
    videos.results.find((v) => v.site === 'YouTube' && v.type === 'Trailer') ||
    videos.results.find((v) => v.site === 'YouTube');
  return trailer?.key || null;
}

function formatRuntime(min) {
  if (!min) return null;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export default function MovieDetail() {
  const { id } = useParams();
  const [trailerOpen, setTrailerOpen] = useState(false);
  const { data, loading, error } = useFetch(() => getMovieDetail(id), [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return null;

  const director = getDirector(data.credits);
  const trailerKey = getTrailerKey(data.videos);
  const backdrop = backdropUrl(data.backdrop_path);
  const poster = posterUrl(data.poster_path, 'w500');
  const year = data.release_date ? data.release_date.slice(0, 4) : '';
  const rating = data.vote_average
    ? Math.round(data.vote_average * 10) / 10
    : null;
  const stars = rating ? Math.round(rating / 2) : 0;

  return (
    <article className="movie-detail">
      {backdrop && (
        <div
          className="movie-detail__backdrop"
          style={{ backgroundImage: `url(${backdrop})` }}
          aria-hidden="true"
        />
      )}

      <div className="container movie-detail__inner">
        <div className="movie-detail__poster">
          {poster ? (
            <img src={poster} alt={`Cartel de ${data.title}`} />
          ) : (
            <div className="movie-detail__no-poster">Sin imagen</div>
          )}
        </div>

        <div className="movie-detail__info">
          <h1 className="movie-detail__title">{data.title}</h1>

          <div className="movie-detail__meta">
            {year && <span>{year}</span>}
            {data.runtime > 0 && <span>{formatRuntime(data.runtime)}</span>}
            {data.genres?.slice(0, 3).map((g) => (
              <span key={g.id} className="movie-detail__genre">
                {g.name}
              </span>
            ))}
          </div>

          {rating !== null && (
            <div className="movie-detail__rating">
              <span className="movie-detail__stars" aria-label={`Valoración ${rating} sobre 10`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={i < stars ? 'movie-detail__star movie-detail__star--on' : 'movie-detail__star'}
                  >
                    ★
                  </span>
                ))}
              </span>
              <strong>{rating}</strong>
              <span className="movie-detail__votes">
                ({data.vote_count?.toLocaleString('es-ES')} valoraciones)
              </span>
            </div>
          )}

          {data.overview && (
            <p className="movie-detail__overview">{data.overview}</p>
          )}

          {director && (
            <p className="movie-detail__director">
              <span>Director:</span> {director}
            </p>
          )}

          <div className="movie-detail__actions">
            {trailerKey && (
              <button
                type="button"
                className="movie-detail__trailer-btn"
                onClick={(e) => {
                  e.preventDefault();
                  setTrailerOpen(true);
                }}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Reproducir Tráiler
              </button>
            )}
            <LibraryActions movie={data} />
          </div>

          <Link to="/" className="movie-detail__back">
            ← Volver al inicio
          </Link>
        </div>
      </div>

      <div className="container movie-detail__section">
        <CastCarousel cast={data.credits?.cast} />
      </div>

      {trailerOpen && trailerKey && (
        <div
          className="movie-detail__modal"
          role="dialog"
          aria-modal="true"
          aria-label="Tráiler"
          onClick={() => setTrailerOpen(false)}
        >
          <div
            className="movie-detail__modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="movie-detail__modal-close"
              onClick={(e) => {
                e.preventDefault();
                setTrailerOpen(false);
              }}
              aria-label="Cerrar tráiler"
            >
              ×
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
              title={`Tráiler de ${data.title}`}
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </article>
  );
}
