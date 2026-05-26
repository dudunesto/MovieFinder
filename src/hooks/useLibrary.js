import { useContext } from 'react';
import { LibraryContext } from '../context/LibraryContext.jsx';

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) {
    throw new Error('useLibrary debe usarse dentro de <LibraryProvider>');
  }
  return ctx;
}
