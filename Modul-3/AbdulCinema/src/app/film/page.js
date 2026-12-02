import FilterGenre from "@/components/FilterGenre";
import { films } from "@/data/films";

export const metadata = {
  title: "Katalog Film | AbdulCinema",
  description: "Jelajahi koleksi film pilihan di AbdulCinema.",
};

export default function FilmPage() {
  return (
    <div className="catalog-page">
      <div className="catalog-heading">
        <span className="section-eyebrow">DISCOVER YOUR NEXT MOVIE</span>

        <h1>
          Explore Our <span>Collection.</span>
        </h1>

        <p>
          Temukan berbagai film menarik dari berbagai genre dan pilih cerita
          yang ingin kamu nikmati.
        </p>
      </div>

      <FilterGenre films={films} />
    </div>
  );
}
