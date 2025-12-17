import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar.jsx";
import MovieList from "./components/MovieList.jsx";
import { searchMovies } from "./api/omdb.js";
import "./App.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (!query) {
      setMovies([]);
      setError(null);
      setHasSearched(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setHasSearched(true);

    searchMovies(query)
      .then((result) => {
        if (cancelled) return;

        if (result.Response === "True") {
          setMovies(result.Search || []);
        } else {
          setMovies([]);
          setError(result.Error || "No results found");
        }
      })
      .catch(() => {
        if (!cancelled) setError("Failed to fetch");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [query]);

  return (
    <div className="app">
      <header>
        <h1>Movie Search</h1>
      </header>

      <main>
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search movies, e.g. Inception"
        />

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && (
          <MovieList movies={movies} hasSearched={hasSearched} />
        )}
      </main>

      <footer>
        <small>Data from OMDb API</small>
      </footer>
    </div>
  );
}
