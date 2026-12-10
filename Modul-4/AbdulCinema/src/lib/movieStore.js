import { randomUUID } from "node:crypto";
import { films as initialFilms } from "../data/films.js";

// Data awal diambil dari katalog AbdulCinema Tugas 3.
// globalThis menjaga data tetap tersedia selama server development berjalan.
const globalStore = globalThis;

if (!globalStore.__abdulCinemaMovies) {
  globalStore.__abdulCinemaMovies = initialFilms.map((film) => ({ ...film }));
}

export function getMovies() {
  return globalStore.__abdulCinemaMovies;
}

export function getMovieById(id) {
  return globalStore.__abdulCinemaMovies.find((movie) => movie.id === id) ?? null;
}

export function addMovie(movieData) {
  const movie = {
    id: randomUUID(),
    ...movieData,
    posterClass: "poster-custom",
  };

  globalStore.__abdulCinemaMovies.push(movie);
  return movie;
}

export function updateMovie(id, updates) {
  const index = globalStore.__abdulCinemaMovies.findIndex((movie) => movie.id === id);

  if (index === -1) return null;

  const updatedMovie = {
    ...globalStore.__abdulCinemaMovies[index],
    ...updates,
    id,
  };

  globalStore.__abdulCinemaMovies[index] = updatedMovie;
  return updatedMovie;
}

export function deleteMovie(id) {
  const index = globalStore.__abdulCinemaMovies.findIndex((movie) => movie.id === id);

  if (index === -1) return null;

  const [deletedMovie] = globalStore.__abdulCinemaMovies.splice(index, 1);
  return deletedMovie;
}
