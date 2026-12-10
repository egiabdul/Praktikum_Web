"use client";

export default function Error({ error, reset }) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-[#08090d] px-5 text-white">
      <div className="max-w-md text-center">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#d7b333]">
          Terjadi Kesalahan
        </p>
        <h1 className="text-2xl font-bold">Data film gagal dimuat</h1>
        <p className="mt-3 text-sm text-white/60">
          {error?.message || "Periksa koneksi internet lalu coba lagi."}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-6 rounded-lg bg-[#d7b333] px-5 py-3 text-sm font-bold text-black hover:bg-[#e9c84e]"
        >
          Coba Lagi
        </button>
      </div>
    </main>
  );
}
