const STORAGE_KEY = 'moviefinder:library';

const EMPTY_LIBRARY = { watched: [], pending: [], liked: [] };

export function loadLibrary() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_LIBRARY;
    const parsed = JSON.parse(raw);
    return {
      watched: Array.isArray(parsed.watched) ? parsed.watched : [],
      pending: Array.isArray(parsed.pending) ? parsed.pending : [],
      liked: Array.isArray(parsed.liked) ? parsed.liked : []
    };
  } catch {
    return EMPTY_LIBRARY;
  }
}

export function saveLibrary(library) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(library));
  } catch {
    /* quota or unavailable storage — ignored */
  }
}
