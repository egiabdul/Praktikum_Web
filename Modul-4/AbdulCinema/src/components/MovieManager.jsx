"use client";

import { useCallback, useEffect, useState } from "react";

const emptyForm = {
  title: "",
  year: String(new Date().getFullYear()),
  genre: "Action",
  duration: "",
  description: "",
};

const inputClass =
  "w-full rounded-lg border border-white/15 bg-[#111218] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#d7b333]";

export default function MovieManager() {
  const [movies, setMovies] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/movies", { cache: "no-store" });
      const result = await response.json();

      if (!response.ok) throw new Error(result.message || "Gagal mengambil data film.");

      setMovies(result.data || []);
      setError("");
    } catch (err) {
      setError(err.message || "Terjadi kesalahan saat mengambil data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    const payload = { ...form, year: Number(form.year) };
    const url = editingId ? `/api/movies/${editingId}` : "/api/movies";
    const method = editingId ? "PATCH" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) throw new Error(result.message || "Gagal menyimpan film.");

      setMessage(result.message);
      setForm(emptyForm);
      setEditingId(null);
      await fetchMovies();
    } catch (err) {
      setError(err.message || "Terjadi kesalahan saat menyimpan film.");
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(movie) {
    setEditingId(movie.id);
    setForm({
      title: movie.title || "",
      year: String(movie.year || ""),
      genre: movie.genre || "Action",
      duration: movie.duration || "",
      description: movie.description || "",
    });
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setMessage("");
  }

  async function handleDelete(id, title) {
    if (!window.confirm(`Hapus film "${title}"?`)) return;

    setError("");
    setMessage("");

    try {
      const response = await fetch(`/api/movies/${id}`, { method: "DELETE" });
      const result = await response.json();

      if (!response.ok) throw new Error(result.message || "Gagal menghapus film.");

      setMessage(result.message);
      if (editingId === id) cancelEdit();
      await fetchMovies();
    } catch (err) {
      setError(err.message || "Terjadi kesalahan saat menghapus film.");
    }
  }

  return (
    <main className="min-h-screen bg-[#08090d] px-5 py-12 text-white md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#d7b333]">
              AbdulCinema / Admin
            </p>
            <h1 className="text-3xl font-extrabold md:text-4xl">Manajemen Film</h1>
            <p className="mt-2 text-sm text-white/60">
              Tambah, ubah, dan hapus koleksi film AbdulCinema.
            </p>
          </div>
          <a
            href="/film"
            className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold transition hover:border-[#d7b333] hover:text-[#e0bd45]"
          >
            Kembali ke katalog
          </a>
        </div>

        {message && (
          <p className="mb-4 rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-300">
            {message}
          </p>
        )}
        {error && (
          <p className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
            {error}
          </p>
        )}

        <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
          <form
            onSubmit={handleSubmit}
            className="h-fit rounded-2xl border border-white/10 bg-white/[0.03] p-5"
          >
            <h2 className="mb-5 text-xl font-bold">
              {editingId ? "Edit Film" : "Tambah Film"}
            </h2>

            <div className="space-y-4">
              <label className="block text-sm text-white/70">
                Judul film *
                <input
                  className={inputClass}
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Contoh: Inception"
                  required
                />
              </label>

              <label className="block text-sm text-white/70">
                Tahun rilis *
                <input
                  className={inputClass}
                  name="year"
                  type="number"
                  min="1888"
                  max={new Date().getFullYear() + 5}
                  value={form.year}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="block text-sm text-white/70">
                Genre *
                <select
                  className={inputClass}
                  name="genre"
                  value={form.genre}
                  onChange={handleChange}
                  required
                >
                  {["Action", "Adventure", "Animation", "Drama", "Horror", "Sci-Fi", "Thriller", "Comedy", "Romance"].map((genre) => (
                    <option key={genre} value={genre}>{genre}</option>
                  ))}
                </select>
              </label>

              <label className="block text-sm text-white/70">
                Durasi
                <input
                  className={inputClass}
                  name="duration"
                  value={form.duration}
                  onChange={handleChange}
                  placeholder="Contoh: 2j 30m"
                />
              </label>

              <label className="block text-sm text-white/70">
                Sinopsis
                <textarea
                  className={inputClass}
                  name="description"
                  rows="4"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Tuliskan sinopsis film..."
                />
              </label>

              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-lg bg-[#d7b333] px-4 py-3 text-sm font-bold text-black transition hover:bg-[#e9c84e] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Menyimpan..." : editingId ? "Simpan Perubahan" : "Tambah Film"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="w-full rounded-lg border border-white/15 px-4 py-3 text-sm font-semibold hover:bg-white/5"
                >
                  Batal Edit
                </button>
              )}
            </div>
          </form>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">Daftar Film</h2>
              <span className="text-sm text-white/50">{movies.length} film</span>
            </div>

            {loading ? (
              <p className="rounded-xl border border-white/10 p-6 text-white/60">Memuat daftar film...</p>
            ) : movies.length === 0 ? (
              <p className="rounded-xl border border-white/10 p-6 text-white/60">Belum ada film.</p>
            ) : (
              <div className="space-y-3">
                {movies.map((movie) => (
                  <article
                    key={movie.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div className="min-w-0">
                      <h3 className="font-bold">{movie.title}</h3>
                      <p className="mt-1 text-xs text-white/50">
                        {movie.year} · {movie.genre} · {movie.duration || "-"}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(movie)}
                        className="rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold hover:border-[#d7b333] hover:text-[#e0bd45]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(movie.id, movie.title)}
                        className="rounded-lg border border-red-500/30 px-3 py-2 text-xs font-semibold text-red-300 hover:bg-red-500/10"
                      >
                        Hapus
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
