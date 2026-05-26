import { useLibrary } from '../../hooks/useLibrary';
import './LibraryActions.css';

export default function LibraryActions({ movie, layout = 'row' }) {
  const {
    isWatched,
    isPending,
    isLiked,
    toggleWatched,
    togglePending,
    toggleLiked
  } = useLibrary();

  const watched = isWatched(movie.id);
  const pending = isPending(movie.id);
  const liked = isLiked(movie.id);

  return (
    <div className={`library-actions library-actions--${layout}`}>
      <button
        type="button"
        className={`library-actions__btn ${
          watched ? 'library-actions__btn--watched' : ''
        }`}
        onClick={(e) => {
          e.preventDefault();
          toggleWatched(movie);
        }}
        aria-pressed={watched}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        {watched ? 'Vista' : 'Marcar como vista'}
      </button>

      <button
        type="button"
        className={`library-actions__btn ${
          pending ? 'library-actions__btn--pending' : ''
        }`}
        onClick={(e) => {
          e.preventDefault();
          togglePending(movie);
        }}
        aria-pressed={pending}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
        {pending ? 'En pendientes' : 'Marcar como pendiente'}
      </button>

      <button
        type="button"
        className={`library-actions__btn library-actions__btn--icon ${
          liked ? 'library-actions__btn--liked' : ''
        }`}
        onClick={(e) => {
          e.preventDefault();
          toggleLiked(movie.id);
        }}
        aria-label={liked ? 'Quitar me gusta' : 'Me gusta'}
        aria-pressed={liked}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>
    </div>
  );
}
