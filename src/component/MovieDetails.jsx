import React from "react";
import { useParams, Link } from "react-router-dom";

export default function MovieDetails({ localMovies }) {
  const { id } = useParams();
  const movie = localMovies.find((m) => m.imdbID === id);

  if (!movie) return <p>Movie not found.</p>;

  const relatedMovies = localMovies.filter(
    (m) => m.Genre === movie.Genre && m.imdbID !== movie.imdbID
  );

  return (
    <div className="section">
      <div className="movie-details">
        <img src={movie.Poster} alt={movie.Title} />
        <div className="movie-info">
          <h2>{movie.Title}</h2>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Country:</strong> {movie.Country}</p>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Cast:</strong> {movie.Cast}</p>
          <p><strong>Quality:</strong> {movie.Quality}</p>
          <p><strong>Rating:</strong> {movie.Rating} / 5</p>
          <p><strong>Synopsis:</strong> {movie.Synopsis}</p>

          <div className="feedback-form">
            <h3>Rate & Give Feedback</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for your feedback!");
                e.target.reset();
              }}
            >
              <label>
                Rating (1-5):
                <input type="number" min="1" max="5" name="rating" required />
              </label>
              <label>
                Feedback:
                <textarea name="feedback" rows="3" required></textarea>
              </label>
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>
      </div>

      {relatedMovies.length > 0 && (
        <div className="related-movies">
          <h3>Related Movies</h3>
          <div className="movie-grid">
            {relatedMovies.map((m) => (
              <Link key={m.imdbID} to={`/movie/${m.imdbID}`}>
                <img src={m.Poster} alt={m.Title} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
