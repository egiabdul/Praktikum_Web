import { connection, NextResponse } from "next/server";
import { addMovie, getMovies } from "../../../lib/movieStore.js";

// GET: Mengambil seluruh data film
export async function GET() {
  await connection();

  const movies = getMovies();

  return NextResponse.json({
    success: true,
    total: movies.length,
    data: movies,
  });
}

// POST: Menambahkan film baru
export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Format JSON tidak valid." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json(
      { success: false, message: "Body harus berupa object JSON." },
      { status: 400 },
    );
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const genre = typeof body.genre === "string" ? body.genre.trim() : "";
  const year = Number(body.year);

  if (
    !title ||
    !genre ||
    !Number.isInteger(year) ||
    year < 1888 ||
    year > new Date().getFullYear() + 5
  ) {
    return NextResponse.json(
      {
        success: false,
        message: "Judul, genre, dan tahun rilis yang valid wajib diisi.",
      },
      { status: 400 },
    );
  }

  const movie = addMovie({
    title,
    year,
    genre,
    duration: body.duration || "-",
    description: body.description || "",
  });

  return NextResponse.json(
    {
      success: true,
      message: "Film berhasil ditambahkan.",
      data: movie,
    },
    { status: 201 },
  );
}
