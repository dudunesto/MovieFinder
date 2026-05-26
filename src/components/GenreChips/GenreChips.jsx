import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getGenres } from '../../services/tmdb';
import './GenreChips.css';

export default function GenreChips({ limit = 5 }) {
  const [genres, setGenres] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getGenres()
      .then((data) => setGenres((data.genres || []).slice(0, limit)))
      .catch(() => setGenres([]));
  }, [limit]);

  if (genres.length === 0) return null;

  return (
    <div className="genre-chips">
      {genres.map((g) => (
        <button
          key={g.id}
          type="button"
          className="genre-chips__chip"
          onClick={(e) => {
            e.preventDefault();
            navigate(`/buscar?genre=${g.id}`);
          }}
        >
          {g.name}
        </button>
      ))}
      <button
        type="button"
        className="genre-chips__chip genre-chips__chip--year"
        onClick={(e) => {
          e.preventDefault();
          navigate(`/buscar?year=${new Date().getFullYear()}`);
        }}
      >
        {new Date().getFullYear()}
      </button>
    </div>
  );
}
