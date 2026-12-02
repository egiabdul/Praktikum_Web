import Link from "next/link";

export default function MovieCard({ movie }) {
  return (
    <Link href={`/film/${movie.id}`} className="movie-card">
      <div className={`movie-card__poster ${movie.posterClass}`}>
        <span className="movie-card__genre">{movie.genre}</span>

        <div className="movie-card__poster-info">
          <span className="movie-card__poster-title">{movie.title}</span>

          <span className="movie-card__poster-year">{movie.year}</span>
        </div>
      </div>

      <div className="movie-card__info">
        <h3>{movie.title}</h3>

        <p>
          {movie.year} <span>•</span> {movie.duration}
        </p>
      </div>
    </Link>
  );
}
