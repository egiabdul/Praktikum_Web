const API_URL = "https://ghibliapi.vercel.app/films";

// Mengambil data film dari API publik
async function getPublicFilms() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Gagal mengambil data film dari API publik.");
  }

  const films = await response.json();

  if (!Array.isArray(films)) {
    throw new Error("Format data API tidak sesuai.");
  }

  return films;
}

// Server Component
export default async function DiscoverPage() {
  const films = await getPublicFilms();

  return (
    <main className="min-h-screen bg-[#08090d] px-5 py-12 text-white md:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#d7b333]">
          Public API / Server Component
        </p>

        <h1 className="text-3xl font-extrabold md:text-4xl">
          Discover Studio Ghibli
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60">
          Koleksi film Studio Ghibli diambil langsung dari API publik
          menggunakan Server Component Next.js.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {films.map((film) => {
            const image = film.movie_banner || film.image;

            return (
              <article
                key={film.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                <div
                  className="h-52 bg-cover bg-center"
                  style={{
                    backgroundImage: image
                      ? `linear-gradient(to top, rgba(8,9,13,.95), rgba(8,9,13,.05)), url("${image}")`
                      : "linear-gradient(135deg, #56421f, #111827)",
                  }}
                />

                <div className="p-5">
                  <div className="mb-2 flex justify-between text-xs text-[#e0bd45]">
                    <span>{film.release_date || "-"}</span>
                    <span>Rating {film.rt_score || "-"}/100</span>
                  </div>

                  <h2 className="text-xl font-bold">{film.title}</h2>

                  <p className="mt-1 text-xs text-white/45">
                    {film.original_title_romanised || film.original_title || ""}
                  </p>

                  <p className="mt-3 text-sm text-white/65">
                    Sutradara: {film.director || "-"}
                  </p>

                  <p className="mt-1 text-xs text-white/45">
                    Durasi:{" "}
                    {film.running_time ? `${film.running_time} menit` : "-"}
                  </p>

                  <p className="mt-3 line-clamp-4 text-sm leading-6 text-white/60">
                    {film.description || "Sinopsis tidak tersedia."}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-white/40">Sumber: Studio Ghibli API</p>
      </div>
    </main>
  );
}
