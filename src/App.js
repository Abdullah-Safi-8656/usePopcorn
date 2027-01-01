import { useRef, useState } from "react";
import MovieDetails from "./components/movieDetails.js";
import Loader from "./components/loader.js";
import ErrorMessage from "./components/errorMessage.js";
// import { key, movie_search_url } from "./services/helper.js";
import { useMovie } from "./hooks/useMovie.js";
import { useLocalStorageState } from "./hooks/useLocalStoeageState.js";
import { useKey } from "./hooks/useKey.js";

const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

export default function App() {
  const [query, setQuery] = useState("");
  const [selected, setIsSelected] = useState(null);

  const [watched, setWatched] = useLocalStorageState([], "watched");

  // Checking if the the movie already exist in the watched list
  const isWacthed = watched.some((movie) => movie.imdbID === selected);
  // finding the wacthed movie ratings in the watched list
  const ratings = watched.find(
    (user_rating) => user_rating.imdbID === selected,
  )?.userRating;

  // Removing a movie from a watched list
  function handleDeleteMovie(id) {
    setWatched((watched) => watched.filter((movie) => movie.imdbID !== id));
  }

  function handleSelectedMovie(movieId) {
    setIsSelected(selected === movieId ? null : movieId);
  }

  function handleCloseMovie() {
    setIsSelected(null);
  }

  function handleAddWatched(movie) {
    setWatched((watched) => [...watched, movie]);
    handleCloseMovie();
  }

  const { movies, isLoading, error } = useMovie(query, handleCloseMovie);

  return (
    <>
      <NavBar>
        <Logo />
        <SearchInput query={query} setQuery={setQuery} />
        <NumResults movies_length={movies} />
      </NavBar>

      <Main>
        <Box>
          {isLoading && <Loader />}
          {!isLoading && !error && (
            <MovieList movies={movies} onSelectedMovie={handleSelectedMovie} />
          )}
          {error && <ErrorMessage message={error} />}
        </Box>

        <Box>
          {selected ? (
            <MovieDetails
              selectedId={selected}
              onCloseMovie={handleCloseMovie}
              onHandleAdd={handleAddWatched}
              isMovieWatched={isWacthed}
              user_rating={ratings}
            />
          ) : (
            <>
              <MovieWatchedSummary watched={watched} />
              <WatchedMovieList
                watched={watched}
                removeMovie={handleDeleteMovie}
              />
            </>
          )}
        </Box>
      </Main>
    </>
  );
}

// Top Layout and data
function NavBar({ children }) {
  return <nav className="nav-bar">{children}</nav>;
}

function Logo() {
  return (
    <div className="logo">
      <span role="img">🍿</span>
      <h1>usePopcorn</h1>
    </div>
  );
}

function SearchInput({ setQuery, query }) {
  const inputEl = useRef(null);

  useKey("Enter", function () {
    if (document.activeElement === inputEl.current) return;
    inputEl.current.focus();
    setQuery("");
  });

  return (
    <input
      ref={inputEl}
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

function NumResults({ movies_length }) {
  return (
    <p className="num-results">
      Found <strong>{movies_length?.length ?? "0"}</strong> results
    </p>
  );
}

// Main data and layout
function Main({ children }) {
  return <main className="main">{children}</main>;
}

function Box({ children }) {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="box">
      <button className="btn-toggle" onClick={() => setIsOpen((open) => !open)}>
        {isOpen ? "–" : "+"}
      </button>
      {isOpen && children}
    </div>
  );
}

function MovieList({ movies, onSelectedMovie }) {
  return (
    <ul className="list list-movies">
      {movies?.map((movie) => (
        <MyMovie
          movie={movie}
          key={movie.imdbID}
          onSelectedMovie={onSelectedMovie}
        />
      ))}
    </ul>
  );
}

function MyMovie({ movie, onSelectedMovie }) {
  return (
    <li onClick={() => onSelectedMovie(movie.imdbID)}>
      <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>🗓</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
}

function MovieWatchedSummary({ watched }) {
  const avgImdbRating = average(watched.map((movie) => movie.imdbRating));
  const avgUserRating = average(watched.map((movie) => movie.userRating));
  const avgRuntime = average(watched.map((movie) => movie.runtime));
  return (
    <div className="summary">
      <h2>Movies you watched</h2>
      <div>
        <p>
          <span>#️⃣</span>
          <span>{watched.length} movies</span>
        </p>
        <p>
          <span>⭐️</span>
          <span>{avgImdbRating.toFixed(2)}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{avgUserRating.toFixed(2)}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{avgRuntime.toFixed(2)} min</span>
        </p>
      </div>
    </div>
  );
}

function WatchedMovieList({ watched, removeMovie }) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedMovie
          movie={movie}
          key={movie.imdbID}
          OnDeleteMovie={removeMovie}
        />
      ))}
    </ul>
  );
}

function WatchedMovie({ movie, OnDeleteMovie }) {
  return (
    <li>
      <img src={movie.poster} alt={`${movie.Title} poster`} />
      <h3>{movie.title}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{movie.runtime} min</span>
        </p>
        <button
          className="btn-delete"
          onClick={() => OnDeleteMovie(movie.imdbID)}
        >
          X
        </button>
      </div>
    </li>
  );
}
