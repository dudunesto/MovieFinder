import { Link } from 'react-router-dom';
import './CastCarousel.css';

export default function CastCarousel({ cast }) {
  if (!cast || cast.length === 0) {
    return null;
  }

  return (
    <section className="cast-carousel">
      <h2 className="cast-carousel__title">Reparto</h2>
      <div className="cast-carousel__container">
        <div className="cast-carousel__scroll">
          {cast.slice(0, 20).map((actor) => (
            <Link
              key={actor.id}
              to={`/actor/${actor.id}`}
              className="cast-carousel__item cast-carousel__link"
            >
              {actor.profile_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                  alt={actor.name}
                  className="cast-carousel__image"
                />
              ) : (
                <div className="cast-carousel__no-image">Sin foto</div>
              )}
              <div className="cast-carousel__info">
                <p className="cast-carousel__name">{actor.name}</p>
                <p className="cast-carousel__character">{actor.character}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
