const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const LANG = 'es-ES';

function buildUrl(path, params = {}) {
  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set('api_key', API_KEY);
  url.searchParams.set('language', LANG);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  }
  return url.toString();
}

async function request(path, params) {
  if (!API_KEY) {
    throw new Error(
      'Falta la API key de TMDB. Define VITE_API_KEY en el fichero .env'
    );
  }
  const res = await fetch(buildUrl(path, params));
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(
      body.status_message || `Error TMDB (${res.status})`
    );
  }
  return res.json();
}

export function getNowPlaying(page = 1) {
  return request('/movie/now_playing', { page, region: 'ES' });
}

export function getPopular(page = 1) {
  return request('/movie/popular', { page });
}

export function searchMovies(query, page = 1) {
  return request('/search/movie', { query, page, include_adult: false });
}

export function discoverMovies({
  page = 1,
  genre,
  year,
  ratingGte,
  country,
  sortBy = 'popularity.desc'
} = {}) {
  const genres = genre
    ? genre.split(',').filter(Boolean).join(',')
    : '';
  const countries = country
    ? country.split(',').filter(Boolean).join('|')
    : '';

  return request('/discover/movie', {
    page,
    with_genres: genres,
    primary_release_year: year,
    'vote_average.gte': ratingGte,
    with_origin_country: countries,
    sort_by: sortBy,
    include_adult: false
  });
}

export function getMovieDetail(id) {
  return request(`/movie/${id}`, {
    append_to_response: 'credits,videos'
  });
}

export function getGenres() {
  return request('/genre/movie/list');
}

export function getActorDetail(actorId) {
  return request(`/person/${actorId}`, {
    append_to_response: 'movie_credits'
  });
}

export function getAnimeMovies(page = 1) {
  return request('/discover/movie', {
    page,
    with_origin_country: 'JP',
    with_genres: '16',
    sort_by: 'popularity.desc'
  });
}
