import Link from "next/link";
import MovieCard from "@/components/MovieCard";
import { films } from "@/data/films";

export default function HomePage() {
  const featuredMovies = films.slice(0, 3);

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="home-hero__content">
          <span className="hero-eyebrow">
            <span className="eyebrow-dot"></span>
            YOUR PERSONAL MOVIE DISCOVERY
          </span>

          <h1>
            Discover Movies.
            <br />
            Explore <span>Stories.</span>
          </h1>

          <p className="hero-description">
            Temukan film terbaik dari berbagai genre. Jelajahi cerita, kenali
            karakter, dan temukan film yang layak masuk daftar tontonanmu.
          </p>

          <div className="hero-actions">
            <Link href="/film" className="hero-button">
              Jelajahi Film <span>→</span>
            </Link>

            <Link href="/tentang" className="hero-link">
              Tentang AbdulCinema
            </Link>
          </div>

          <div className="hero-statistics">
            <div>
              <strong>06</strong>
              <span>Featured Movies</span>
            </div>

            <div>
              <strong>06</strong>
              <span>Film Genres</span>
            </div>

            <div>
              <strong>01</strong>
              <span>Movie Experience</span>
            </div>
          </div>
        </div>

        {/* HERO VISUAL */}
        <div className="home-hero__visual">
          <div className="hero-art">
            <div className="hero-art__planet"></div>
            <div className="hero-art__ring"></div>

            <div className="hero-art__content">
              <span>FEATURED MOVIE</span>
              <h2>INTERSTELLAR</h2>
              <p>THE JOURNEY BEYOND TIME</p>
              <span className="hero-art__year">2014</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED MOVIES */}
      <section className="movie-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">HANDPICKED FOR YOU</span>

            <h2>Featured Movies</h2>

            <p>Pilihan film yang menarik untuk menemani waktu luangmu.</p>
          </div>

          <Link href="/film" className="view-all">
            Lihat Semua Film <span>→</span>
          </Link>
        </div>

        <div className="movie-grid">
          {featuredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* COLLECTION SECTION */}
      <section className="collection-banner">
        <div>
          <span>EXPLORE YOUR NEXT FAVORITE</span>

          <h2>
            Every Movie Has
            <br />a Story to Tell.
          </h2>

          <p>
            Temukan berbagai cerita menarik dan perluas pengalaman menontonmu
            bersama AbdulCinema.
          </p>

          <Link href="/film" className="collection-button">
            Explore Collection →
          </Link>
        </div>

        <div className="collection-decoration">
          <span>AC</span>
        </div>
      </section>
    </div>
  );
}
