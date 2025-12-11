const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE = "https://www.omdbapi.com/";

export async function searchMovies(query, page = 1) {
  if (!API_KEY)
    throw new Error(
      "OMDb API key missing. Set VITE_OMDB_API_KEY in .env.local"
    );
  const url = `${BASE}?apikey=${API_KEY}&s=${encodeURIComponent(
    query
  )}&page=${page}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data;
}

export async function getMovieById(imdbID) {
  if (!API_KEY) throw new Error("OMDb API key missing");
  const url = `${BASE}?apikey=${API_KEY}&i=${imdbID}&plot=full`;
  const res = await fetch(url);
  return res.json();
}
