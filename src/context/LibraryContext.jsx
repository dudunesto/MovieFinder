import { createContext, useEffect, useMemo, useState } from 'react';
import { loadLibrary, saveLibrary } from '../utils/storage';

export const LibraryContext = createContext(null);

function pickMovie(movie) {
  return {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average
  };
}

export function LibraryProvider({ children }) {
  const [library, setLibrary] = useState(() => loadLibrary());

  useEffect(() => {
    saveLibrary(library);
  }, [library]);

  const value = useMemo(() => {
    const isWatched = (id) => library.watched.some((m) => m.id === id);
    const isPending = (id) => library.pending.some((m) => m.id === id);
    const isLiked = (id) => library.liked.includes(id);

    const toggleWatched = (movie) => {
      setLibrary((prev) => {
        const exists = prev.watched.some((m) => m.id === movie.id);
        return {
          ...prev,
          watched: exists
            ? prev.watched.filter((m) => m.id !== movie.id)
            : [pickMovie(movie), ...prev.watched],
          pending: exists
            ? prev.pending
            : prev.pending.filter((m) => m.id !== movie.id)
        };
      });
    };

    const togglePending = (movie) => {
      setLibrary((prev) => {
        const exists = prev.pending.some((m) => m.id === movie.id);
        return {
          ...prev,
          pending: exists
            ? prev.pending.filter((m) => m.id !== movie.id)
            : [pickMovie(movie), ...prev.pending],
          watched: exists
            ? prev.watched
            : prev.watched.filter((m) => m.id !== movie.id)
        };
      });
    };

    const toggleLiked = (movieId) => {
      setLibrary((prev) => ({
        ...prev,
        liked: prev.liked.includes(movieId)
          ? prev.liked.filter((id) => id !== movieId)
          : [...prev.liked, movieId]
      }));
    };

    return {
      watched: library.watched,
      pending: library.pending,
      liked: library.liked,
      isWatched,
      isPending,
      isLiked,
      toggleWatched,
      togglePending,
      toggleLiked
    };
  }, [library]);

  return (
    <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
  );
}
