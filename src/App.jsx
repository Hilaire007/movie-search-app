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

  useEffect(() => {
    if (!query) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMovies([]);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    searchMovies(query)
      .then((result) => {
        if (cancelled) return;
        if (result.response === "True") {
          setMovies(result.search || []);
        } else {
          setMovies([]);
          setError(result.error || "No movies found");
        }
      })

      .catch(() => {
        if (cancelled) return;
        setError("Failed to fetch");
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
        {!loading && !error && <MovieList movies={movies} />}
      </main>

      <footer>
        <small>Data from OMDb API</small>
      </footer>
    </div>
  );
}
