import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { getActorDetail } from '../services/tmdb';
import MovieGrid from '../components/MovieGrid/MovieGrid.jsx';
import Loader from '../components/Loader/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx';
import './ActorProfile.css';

export default function ActorProfile() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(() => getActorDetail(id), [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return null;

  const filmography = data.movie_credits?.cast || [];
  const sortedFilms = filmography
    .sort((a, b) => new Date(b.release_date) - new Date(a.release_date))
    .filter((m) => m.poster_path);

  return (
    <article className="actor-profile">
      <div className="container actor-profile__inner">
        <div className="actor-profile__header">
          <Link to="/" className="actor-profile__back">
            ← Volver al inicio
          </Link>
        </div>

        <div className="actor-profile__content">
          <div className="actor-profile__poster">
            {data.profile_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w400${data.profile_path}`}
                alt={data.name}
              />
            ) : (
              <div className="actor-profile__no-poster">Sin foto</div>
            )}
          </div>

          <div className="actor-profile__info">
            <h1 className="actor-profile__name">{data.name}</h1>

            <div className="actor-profile__meta">
              {data.birthday && (
                <div className="actor-profile__detail">
                  <span className="actor-profile__label">Nacimiento:</span>
                  <span>{new Date(data.birthday).toLocaleDateString('es-ES')}</span>
                </div>
              )}
              {data.place_of_birth && (
                <div className="actor-profile__detail">
                  <span className="actor-profile__label">Lugar:</span>
                  <span>{data.place_of_birth}</span>
                </div>
              )}
              {data.popularity && (
                <div className="actor-profile__detail">
                  <span className="actor-profile__label">Popularidad:</span>
                  <span>{Math.round(data.popularity)}</span>
                </div>
              )}
            </div>

            {data.biography && (
              <div className="actor-profile__bio">
                <h2 className="actor-profile__section-title">Biografía</h2>
                <p className="actor-profile__biography">{data.biography}</p>
              </div>
            )}
          </div>
        </div>

        {sortedFilms.length > 0 && (
          <section className="actor-profile__filmography">
            <h2 className="actor-profile__section-title">Filmografía</h2>
            <MovieGrid movies={sortedFilms} />
          </section>
        )}
      </div>
    </article>
  );
}
