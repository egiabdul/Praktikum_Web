import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="not-found-code">404</p>

      <h1>Halaman Tidak Ditemukan</h1>

      <p>Maaf, halaman atau film yang kamu cari tidak tersedia.</p>

      <Link href="/" className="not-found-link">
        Kembali ke Beranda
      </Link>
    </main>
  );
}
