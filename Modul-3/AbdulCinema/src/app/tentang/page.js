import Link from "next/link";

export const metadata = {
  title: "Tentang Kami | AbdulCinema",
  description: "Kenali AbdulCinema dan pengalaman menjelajahi dunia film.",
};

export default function TentangPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <span className="section-eyebrow">ABOUT ABDULCINEMA</span>

        <h1>
          More Than Movies.
          <br />A World of <span>Stories.</span>
        </h1>

        <p>
          AbdulCinema adalah platform katalog film yang membantu kamu menemukan
          berbagai film menarik, menjelajahi genre, dan mengenal cerita di balik
          setiap karya sinema.
        </p>
      </section>

      <section className="about-mission">
        <div className="about-mission__number">01</div>

        <div>
          <span className="section-eyebrow">OUR PURPOSE</span>

          <h2>Discover. Explore. Enjoy.</h2>

          <p>
            Kami percaya bahwa setiap film memiliki cerita yang layak untuk
            ditemukan. AbdulCinema hadir sebagai ruang untuk menjelajahi dunia
            film dengan cara yang lebih mudah dan menyenangkan.
          </p>
        </div>
      </section>

      <section className="about-features">
        <div className="about-section-heading">
          <span className="section-eyebrow">WHAT WE OFFER</span>
          <h2>Explore AbdulCinema</h2>
          <p>Beberapa fitur yang bisa kamu nikmati.</p>
        </div>

        <div className="about-feature-grid">
          <article className="about-feature-card">
            <span className="about-feature-number">01</span>
            <h3>Movie Discovery</h3>
            <p>
              Temukan berbagai koleksi film dari beragam genre dan tahun rilis.
            </p>
          </article>

          <article className="about-feature-card">
            <span className="about-feature-number">02</span>
            <h3>Genre Exploration</h3>
            <p>
              Jelajahi film berdasarkan genre dan temukan cerita sesuai minatmu.
            </p>
          </article>

          <article className="about-feature-card">
            <span className="about-feature-number">03</span>
            <h3>Movie Details</h3>
            <p>
              Kenali informasi film seperti tahun rilis, durasi, genre, dan
              sinopsis.
            </p>
          </article>
        </div>
      </section>

      <section className="about-cta">
        <span className="section-eyebrow">YOUR NEXT MOVIE STARTS HERE</span>

        <h2>
          Ready to Discover
          <br />
          Your Next Favorite Movie?
        </h2>

        <Link href="/film" className="hero-button">
          Jelajahi Koleksi Film →
        </Link>
      </section>
    </div>
  );
}
