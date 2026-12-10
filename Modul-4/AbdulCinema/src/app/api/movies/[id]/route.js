import { NextResponse } from "next/server";
import {
  deleteMovie,
  getMovieById,
  updateMovie,
} from "../../../../lib/movieStore.js";

// GET /api/movies/:id — mengambil satu film.
export async function GET(_request, { params }) {
  const { id } = await params;
  const movie = getMovieById(id);

  if (!movie) {
    return NextResponse.json(
      { success: false, message: "Film tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: movie });
}

// PATCH /api/movies/:id — mengubah sebagian data film.
export async function PATCH(request, { params }) {
  const { id } = await params;
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Format JSON tidak valid." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json(
      { success: false, message: "Body harus berupa object JSON." },
      { status: 400 }
    );
  }

  const updates = {};

  if (body.title !== undefined) {
    if (typeof body.title !== "string" || !body.title.trim()) {
      return NextResponse.json(
        { success: false, message: "Judul film tidak boleh kosong." },
        { status: 400 }
      );
    }
    updates.title = body.title.trim();
  }

  if (body.genre !== undefined) {
    if (typeof body.genre !== "string" || !body.genre.trim()) {
      return NextResponse.json(
        { success: false, message: "Genre film tidak boleh kosong." },
        { status: 400 }
      );
    }
    updates.genre = body.genre.trim();
  }

  if (body.year !== undefined) {
    const year = Number(body.year);
    if (!Number.isInteger(year) || year < 1888 || year > new Date().getFullYear() + 5) {
      return NextResponse.json(
        { success: false, message: "Tahun rilis tidak valid." },
        { status: 400 }
      );
    }
    updates.year = year;
  }

  if (body.duration !== undefined) {
    if (typeof body.duration !== "string") {
      return NextResponse.json(
        { success: false, message: "Durasi harus berupa teks." },
        { status: 400 }
      );
    }
    updates.duration = body.duration.trim();
  }

  if (body.description !== undefined) {
    if (typeof body.description !== "string") {
      return NextResponse.json(
        { success: false, message: "Sinopsis harus berupa teks." },
        { status: 400 }
      );
    }
    updates.description = body.description.trim();
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { success: false, message: "Tidak ada data yang dikirim untuk diperbarui." },
      { status: 400 }
    );
  }

  const movie = updateMovie(id, updates);

  if (!movie) {
    return NextResponse.json(
      { success: false, message: "Film tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Film berhasil diperbarui.",
    data: movie,
  });
}

// DELETE /api/movies/:id — menghapus film.
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const movie = deleteMovie(id);

  if (!movie) {
    return NextResponse.json(
      { success: false, message: "Film tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Film berhasil dihapus.",
    data: movie,
  });
}
