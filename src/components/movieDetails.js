import { useState, useEffect, useRef } from "react";
import Loader from "./loader";
import ErrorMessage from "./errorMessage";
import StarRating from "./StarRating";
import { key, movie_search_url } from "../services/helper";
import { useKey } from "../hooks/useKey";

function MovieDetails({
  selectedId,
  onCloseMovie,
  onHandleAdd,
  isMovieWatched,
  user_rating,
}) {
  const [movie, setMovie] = useState({});
  const [loading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [userRating, setUserRating] = useState("");

  const user_rating_count = useRef(0);

  useEffect(() => {
    if (userRating) {
      user_rating_count.current += 1;
    }
  }, [userRating]);

  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movie;

  function handleAdd() {
    const newWatchedMovie = {
      imdbID: selectedId,
      title,
      year,
      poster,
      imdbRating: Number(imdbRating),
      runtime: Number(runtime.split(" ").at(0)),
      userRating,
      userRatingDessision: user_rating_count.current,
    };

    onHandleAdd(newWatchedMovie);
  }


  // closing movie list
  useKey("Escape", onCloseMovie)

  useEffect(() => {
    async function getMoviesDetails() {
      try {
        setIsLoading(true);
        setError("");
        const res = await fetch(
          `${movie_search_url}apikey=${key}&i=${selectedId}`,
        );

        if (!res.ok) throw new Error("Something went wrong.");

        const data = await res.json();

        if (data.Response === "False") throw new Error(data.Error);
        setMovie(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    }

    getMoviesDetails();
  }, [selectedId]);

  //   changing broswer title based on fetched movie
  useEffect(() => {
    if (!title) return;
    document.title = `Movie | ${title}`;

    // cleanUp function
    return function () {
      document.title = "usePopcorn";
    };
  }, [title]);

  return (
    <div className="details">
      {loading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : (
        <>
          <header>
            <button className="btn-back" onClick={onCloseMovie}>
              &larr;
            </button>
            <img src={poster} alt={`poster of ${movie} movie`} />

            <div className="details-overview">
              <h2>{title}</h2>
              <p>
                {released} &bull; {runtime}
              </p>
              <p>{genre}</p>
              <span>⭐ {imdbRating} IMDb rating</span>
            </div>
          </header>

          <section>
            <div className="rating">
              {isMovieWatched ? (
                <p>{`You rated with ${user_rating} ⭐`}</p>
              ) : (
                <StarRating
                  maxRating={10}
                  size={24}
                  onSetRating={setUserRating}
                />
              )}
              {userRating > 0 && (
                <button className="btn-add" onClick={handleAdd}>
                  Add +
                </button>
              )}
            </div>
            <p>
              <em>{plot}</em>
            </p>
            <p>Starring {actors}</p>
            <p>Directed by {director}</p>
          </section>
        </>
      )}
    </div>
  );
}

export default MovieDetails;
