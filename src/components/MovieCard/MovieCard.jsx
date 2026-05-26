import { Link } from 'react-router-dom';
import { posterUrl } from '../../utils/imageUrl';
import './MovieCard.css';

function getYear(date) {
  if (!date) return '';
  return date.slice(0, 4);
}

export default function MovieCard({ movie }) {
  const poster = posterUrl(movie.poster_path);
  const year = getYear(movie.release_date);
  const rating =
    typeof movie.vote_average === 'number'
      ? movie.vote_average.toFixed(1)
      : null;

  return (
    <Link to={`/pelicula/${movie.id}`} className="movie-card">
      <div className="movie-card__poster">
        {poster ? (
          <img src={poster} alt={`Cartel de ${movie.title}`} loading="lazy" />
        ) : (
          <div className="movie-card__no-poster">Sin imagen</div>
        )}
        <span className="movie-card__badge">HD</span>
      </div>
      <div className="movie-card__info">
        <h3 className="movie-card__title">{movie.title}</h3>
        <div className="movie-card__meta">
          {year && <span className="movie-card__year">{year}</span>}
          {rating && (
            <span className="movie-card__rating" aria-label={`Valoración ${rating}`}>
              <span className="movie-card__star" aria-hidden="true">★</span>
              {rating}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
