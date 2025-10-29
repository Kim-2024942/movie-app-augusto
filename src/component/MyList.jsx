import React from "react";
import MovieList from "./MovieList";

export default function MyList({ favorites, onToggleFavorite }) {
  return (
    <div className="section">
      <h2>My List</h2>
      {favorites.length > 0 ? (
        <MovieList
          movies={favorites}
          onToggleFavorite={onToggleFavorite}
          favorites={favorites}
        />
      ) : (
        <p>You have no favorite movies yet.</p>
      )}
    </div>
  );
}
