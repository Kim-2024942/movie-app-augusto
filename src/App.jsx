import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import Footer from "./component/Footer";
import MovieList from "./component/MovieList";
import MovieDetails from "./component/MovieDetails";
import SearchBar from "./component/SearchBar";
import MyList from "./component/MyList";


const LOCAL_IMAGES = {
  Avengers: "/Avengers.png",
  "Lord of War": "/lordofwar.jpg",
  "Star Wars": "/starwars.jpg",
};


const LOCAL_MOVIES = Object.keys(LOCAL_IMAGES).map((title, index) => ({
  imdbID: "local-" + index,
  Title: title,
  Poster: LOCAL_IMAGES[title],
  Type: "movie",
  Year: "2025",
  Genre: "Action",
  Country: "USA",
  Director: "Famous Director",
  Cast: "Actor A, Actor B",
  Synopsis: "This is a synopsis of " + title,
  Quality: "HD",
  Rating: Math.floor(Math.random() * 5) + 1, 
  Category: "Blockbuster",
}));

export default function App() {
  const [searchResults, setSearchResults] = useState([]);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites") || "[]")
  );
  const [filters, setFilters] = useState({
    category: "",
    genre: "",
    year: "",
    rating: "",
  });

  
  const toggleFavorite = (movie) => {
    const updated = favorites.some((f) => f.imdbID === movie.imdbID)
      ? favorites.filter((f) => f.imdbID !== movie.imdbID)
      : [...favorites, movie];

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  
  const handleSearch = (term) => {
    const results = LOCAL_MOVIES.filter((movie) =>
      movie.Title.toLowerCase().includes(term.toLowerCase())
    );
    setSearchResults(results);
  };

  
  const filteredMovies = LOCAL_MOVIES.filter((movie) => {
    return (
      (filters.category ? movie.Category === filters.category : true) &&
      (filters.genre ? movie.Genre === filters.genre : true) &&
      (filters.year ? movie.Year === filters.year : true) &&
      (filters.rating ? movie.Rating === Number(filters.rating) : true)
    );
  });

  return (
    <Router>
      <div className="app-container">
        <Header />

        <main>
          <Routes>
            {/* Home Page */}
            <Route
              path="/"
              element={
                <>
                  {/* Search Bar */}
                  <section className="section">
                    <SearchBar onSearch={handleSearch} />
                  </section>

                  {/* Filters */}
                  <section className="section">
                    <h2>Filter Movies</h2>
                    <div className="filters">
                      <select
                        value={filters.category}
                        onChange={(e) =>
                          setFilters({ ...filters, category: e.target.value })
                        }
                      >
                        <option value="">All Categories</option>
                        <option value="Blockbuster">Blockbuster</option>
                        <option value="Indie">Indie</option>
                      </select>

                      <select
                        value={filters.genre}
                        onChange={(e) =>
                          setFilters({ ...filters, genre: e.target.value })
                        }
                      >
                        <option value="">All Genres</option>
                        <option value="Action">Action</option>
                        <option value="Drama">Drama</option>
                      </select>

                      <select
                        value={filters.year}
                        onChange={(e) =>
                          setFilters({ ...filters, year: e.target.value })
                        }
                      >
                        <option value="">All Years</option>
                        <option value="2025">2025</option>
                        <option value="2024">2024</option>
                      </select>

                      <select
                        value={filters.rating}
                        onChange={(e) =>
                          setFilters({ ...filters, rating: e.target.value })
                        }
                      >
                        <option value="">All Ratings</option>
                        {[1, 2, 3, 4, 5].map((r) => (
                          <option key={r} value={r}>
                            {r} Stars
                          </option>
                        ))}
                      </select>
                    </div>
                  </section>

                  {/* Search Results */}
                  {searchResults.length > 0 && (
                    <section className="section">
                      <h2>Search Results</h2>
                      <MovieList
                        movies={searchResults}
                        onToggleFavorite={toggleFavorite}
                        favorites={favorites}
                      />
                    </section>
                  )}

                  {/* All Movies */}
                  <section className="section">
                    <h2>All Movies</h2>
                    <MovieList
                      movies={filteredMovies}
                      onToggleFavorite={toggleFavorite}
                      favorites={favorites}
                    />
                  </section>
                </>
              }
            />

            {/* Movie Details */}
            <Route
              path="/movie/:id"
              element={<MovieDetails localMovies={LOCAL_MOVIES} />}
            />

            {/* My List Page */}
            <Route
              path="/my-list"
              element={
                <MyList favorites={favorites} onToggleFavorite={toggleFavorite} />
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
