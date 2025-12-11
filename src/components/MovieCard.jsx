import React from "react";

export default function MovieCard({ movie }) {
  const { Title, Year, Poster, Type } = movie;

  return (
    <div className="movie-card">
      <div className="poster">
        {Poster && Poster !== "N/A" ? (
          <img src={Poster} alt={`${Title} poster`} />
        ) : (
          <div className="no-poster">No poster</div>
        )}
      </div>

      <div className="info">
        <h3>{Title}</h3>
        <p>
          {Year} • {Type}
        </p>
      </div>
    </div>
  );
}
