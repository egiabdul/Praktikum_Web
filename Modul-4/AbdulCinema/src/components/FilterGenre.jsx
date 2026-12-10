"use client";

import { useState } from "react";
import MovieCard from "./MovieCard";

export default function FilterGenre({ films }) {
  const [genreAktif, setGenreAktif] = useState("Semua");
  const [pencarian, setPencarian] = useState("");

  const daftarGenre = ["Semua", ...new Set(films.map((film) => film.genre))];

  const filmTerfilter = films.filter((film) => {
    const sesuaiGenre = genreAktif === "Semua" || film.genre === genreAktif;

    const sesuaiPencarian = film.title
      .toLowerCase()
      .includes(pencarian.toLowerCase());

    return sesuaiGenre && sesuaiPencarian;
  });

  return (
    <div className="filter-container">
      <div className="filter-toolbar">
        <div className="genre-list">
          {daftarGenre.map((genre) => (
            <button
              key={genre}
              type="button"
              className={`genre-button ${
                genreAktif === genre ? "genre-active" : ""
              }`}
              onClick={() => setGenreAktif(genre)}
              aria-pressed={genreAktif === genre}
            >
              {genre}
            </button>
          ))}
        </div>

        <input
          type="text"
          className="movie-search"
          placeholder="Cari judul film..."
          value={pencarian}
          onChange={(e) => setPencarian(e.target.value)}
        />
      </div>

      <p className="movie-count">Menampilkan {filmTerfilter.length} film</p>

      {filmTerfilter.length > 0 ? (
        <div className="movie-grid">
          {filmTerfilter.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="empty-movies">
          <h3>Film tidak ditemukan</h3>
          <p>Coba gunakan kata kunci atau genre lainnya.</p>
        </div>
      )}
    </div>
  );
}
