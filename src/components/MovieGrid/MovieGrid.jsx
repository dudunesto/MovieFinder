import MovieCard from '../MovieCard/MovieCard.jsx';
import './MovieGrid.css';

export default function MovieGrid({ movies, emptyMessage = 'No hay películas.' }) {
  if (!movies || movies.length === 0) {
    return <p className="movie-grid__empty">{emptyMessage}</p>;
  }

  return (
    <ul className="movie-grid">
      {movies.map((movie) => (
        <li key={movie.id} className="movie-grid__item">
          <MovieCard movie={movie} />
        </li>
      ))}
    </ul>
  );
}
