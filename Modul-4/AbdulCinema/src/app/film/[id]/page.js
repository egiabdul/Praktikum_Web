import Link from "next/link";
import { notFound } from "next/navigation";
import { films } from "@/data/films";

export const instant = false;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const movie = films.find((film) => film.id === id);

  if (!movie) {
    return {
      title: "Film Tidak Ditemukan | AbdulCinema",
    };
  }

  return {
    title: `${movie.title} | AbdulCinema`,
    description: movie.description,
  };
}

export default async function DetailFilmPage({ params }) {
  const { id } = await params;

  const movie = films.find((film) => film.id === id);

  if (!movie) {
    notFound();
  }

  return (
    <div className="detail-page">
      <Link href="/film" className="detail-back">
        ← Kembali ke Katalog
      </Link>

      <div className="detail-layout">
        <div className={`detail-poster ${movie.posterClass}`}>
          <span className="movie-card__genre">{movie.genre}</span>

          <div className="detail-poster-info">
            <span>ABDULCINEMA COLLECTION</span>
            <h2>{movie.title}</h2>
            <p>{movie.year}</p>
          </div>
        </div>

        <article className="detail-content">
          <span className="section-eyebrow">MOVIE DETAILS</span>

          <h1>{movie.title}</h1>

          <div className="detail-meta">
            <span>{movie.year}</span>
            <span>{movie.duration}</span>
            <span>{movie.genre}</span>
          </div>

          <div className="detail-divider"></div>

          <h2>Synopsis</h2>

          <p className="detail-description">{movie.description}</p>

          <div className="detail-information">
            <div>
              <span>Release Year</span>
              <strong>{movie.year}</strong>
            </div>

            <div>
              <span>Genre</span>
              <strong>{movie.genre}</strong>
            </div>

            <div>
              <span>Duration</span>
              <strong>{movie.duration}</strong>
            </div>
          </div>

          <Link href="/film" className="detail-button">
            Explore Other Movies →
          </Link>
        </article>
      </div>
    </div>
  );
}
