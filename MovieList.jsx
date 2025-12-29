import React from "react";
import MovieCard from "./MovieCard.jsx";

export default function MovieList({ movies, hasSearched }) {
  if (!hasSearched) {
    return null;
  }
  if (!movies || movies.length === 0) {
    return <p>No movies to display - try a different search.</p>;
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}
