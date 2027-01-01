import { useState, useEffect } from "react";
import { key, movie_search_url } from "../services/helper";

export function useMovie(query, closeWachtedList) {
  const [movies, setMovies] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  //   Fetching the data
  useEffect(() => {
    const controller = new AbortController();
    async function movieData() {
      try {
        if (!navigator.onLine) throw new Error("You are offline");
        setIsLoading(true);
        setError("");

        const response = await fetch(
          `${movie_search_url}&apikey=${key}&s=${query}`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Something went wrong");

        const data = await response.json();
        if (data.Response === "False") throw new Error("Movie not found");

        setMovies(data.Search);
      } catch (e) {
        if (e.name !== "AbortError") setError(e.message);
      } finally {
        setIsLoading(false);
      }
    }

    if (query.length < 3) {
      setMovies([]);
      setError("");
      return;
    }

    closeWachtedList();
    movieData();

    return function () {
      controller.abort();
    };
  }, [query]);

  return { movies, isLoading, error };
}
