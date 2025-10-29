import { Link } from "react-router-dom";

export default function MovieList({ movies, onToggleFavorite, favorites }) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <div key={movie.imdbID} className="movie-card">
          <Link to={`/movie/${movie.imdbID}`}>
            <img src={movie.Poster} alt={movie.Title} />
            <p>{movie.Title}</p>
          </Link>

          <button onClick={() => onToggleFavorite(movie)}>
            {favorites.some((f) => f.imdbID === movie.imdbID)
              ? "Remove from My List"
              : "Add to My List"}
          </button>
        </div>
      ))}
    </div>
  );
}
