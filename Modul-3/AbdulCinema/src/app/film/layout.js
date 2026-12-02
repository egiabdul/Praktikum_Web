export default function FilmLayout({ children }) {
  return (
    <section className="film-layout">
      <div className="film-notice">
        <span>ABDULCINEMA COLLECTION</span>

        <p>
          Explore stories, discover new perspectives, and find your next
          favorite movie.
        </p>
      </div>

      {children}
    </section>
  );
}
