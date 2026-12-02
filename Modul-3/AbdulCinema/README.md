# AbdulCinema

AbdulCinema adalah website katalog film yang dibuat menggunakan Next.js. Website ini dibuat untuk memenuhi Tugas Terstruktur Praktikum Pemrograman Web Modul 3.

## Fitur Website

- **Beranda:** Menampilkan pengenalan website dan beberapa film pilihan.
- **Katalog Film:** Menampilkan daftar film yang tersedia.
- **Pencarian Film:** Mencari film berdasarkan judul.
- **Filter Genre:** Menyaring film berdasarkan genre.
- **Detail Film:** Menampilkan informasi dan sinopsis setiap film.
- **Halaman Tentang:** Menjelaskan informasi mengenai AbdulCinema.
- **Halaman 404:** Menampilkan halaman ketika film atau halaman tidak ditemukan.
- **Navigasi Aktif:** Menandai menu sesuai halaman yang sedang dibuka.

## Teknologi yang Digunakan

- Next.js 16
- React
- JavaScript
- CSS
- Next.js App Router

## Cara Menjalankan Project

1. Pastikan Node.js sudah terpasang.
2. Buka terminal di folder AbdulCinema.
3. Jalankan perintah:

```bash
npm install
```

4. Jalankan project:

```bash
npm run dev
```

5. Buka browser dan akses:

```text
http://localhost:3000
```

## Struktur Folder

```text
AbdulCinema/
├── public/
├── src/
│   ├── app/
│   │   ├── film/
│   │   │   ├── [id]/
│   │   │   ├── layout.js
│   │   │   └── page.js
│   │   ├── tentang/
│   │   │   └── page.js
│   │   ├── globals.css
│   │   ├── layout.js
│   │   ├── not-found.js
│   │   └── page.js
│   ├── components/
│   └── data/
├── package.json
└── README.md

```

## Tujuan Project

Project ini dibuat untuk menerapkan penggunaan Next.js App Router, layout, nested layout, dynamic route, client component, dan navigasi antarhalaman.