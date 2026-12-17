"use server";

import { revalidatePath } from "next/cache";
import type { Barang } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { ActionState, FormErrors } from "@/lib/definitions";

export type StatistikInventaris = {
  totalJenis: number;
  totalStok: number;
  tersedia: number;
  tidakTersedia: number;
};

type HasilValidasi =
  | {
      success: true;
      data: {
        namaBarang: string;
        kategori: string;
        jumlah: number;
        tersedia: boolean;
      };
    }
  | { success: false; errors: FormErrors };

function validasiBarang(formData: FormData): HasilValidasi {
  const namaBarang = String(formData.get("namaBarang") ?? "").trim();
  const kategori = String(formData.get("kategori") ?? "").trim();
  const jumlahRaw = String(formData.get("jumlah") ?? "").trim();
  const tersediaRaw = String(formData.get("tersedia") ?? "").trim();
  const errors: FormErrors = {};

  if (!namaBarang) {
    errors.namaBarang = "Nama barang wajib diisi.";
  } else if (namaBarang.length < 2) {
    errors.namaBarang = "Nama barang minimal 2 karakter.";
  } else if (namaBarang.length > 100) {
    errors.namaBarang = "Nama barang maksimal 100 karakter.";
  }

  if (!kategori) {
    errors.kategori = "Kategori wajib diisi.";
  } else if (kategori.length > 50) {
    errors.kategori = "Kategori maksimal 50 karakter.";
  }

  const jumlah = Number(jumlahRaw);
  if (!jumlahRaw) {
    errors.jumlah = "Jumlah wajib diisi.";
  } else if (!/^\d+$/.test(jumlahRaw) || !Number.isSafeInteger(jumlah)) {
    errors.jumlah = "Jumlah harus berupa bilangan bulat.";
  } else if (jumlah < 0) {
    errors.jumlah = "Jumlah tidak boleh negatif.";
  } else if (jumlah > 1_000_000) {
    errors.jumlah = "Jumlah maksimal 1.000.000 unit.";
  }

  if (tersediaRaw !== "true" && tersediaRaw !== "false") {
    errors.tersedia = "Status ketersediaan wajib dipilih.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      namaBarang,
      kategori,
      jumlah,
      tersedia: tersediaRaw === "true",
    },
  };
}

function pesanErrorDatabase(error: unknown, fallback: string) {
  console.error(error);
  const kode = (error as { code?: string })?.code;
  if (kode === "P2025") {
    return "Data barang tidak ditemukan atau sudah dihapus.";
  }
  return fallback;
}

// 1. READ: mengambil seluruh barang, atau menyaring dengan operator contains.
export async function getBarang(kataKunci = ""): Promise<Barang[]> {
  const kunci = kataKunci.trim();

  return await prisma.barang.findMany({
    where: kunci
      ? {
          OR: [
            { namaBarang: { contains: kunci, mode: "insensitive" } },
            { kategori: { contains: kunci, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });
}

// READ statistik untuk kartu ringkasan dashboard.
export async function getStatistikInventaris(): Promise<StatistikInventaris> {
  const [totalJenis, agregatStok, tersedia, tidakTersedia] = await Promise.all([
    prisma.barang.count(),
    prisma.barang.aggregate({ _sum: { jumlah: true } }),
    prisma.barang.count({ where: { tersedia: true } }),
    prisma.barang.count({ where: { tersedia: false } }),
  ]);

  return {
    totalJenis,
    totalStok: agregatStok._sum.jumlah ?? 0,
    tersedia,
    tidakTersedia,
  };
}

// 2. CREATE: menambah barang baru ke tabel Barang.
export async function createBarang(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const hasil = validasiBarang(formData);
  if (!hasil.success) {
    return {
      status: "error",
      message: "Periksa kembali isian formulir.",
      errors: hasil.errors,
    };
  }

  try {
    await prisma.barang.create({ data: hasil.data });
    revalidatePath("/");
    return {
      status: "success",
      message: `Barang "${hasil.data.namaBarang}" berhasil ditambahkan.`,
    };
  } catch (error) {
    return {
      status: "error",
      message: pesanErrorDatabase(
        error,
        "Gagal menyimpan barang. Silakan coba lagi.",
      ),
    };
  }
}

// 3. UPDATE: memperbarui data barang berdasarkan ID.
export async function updateBarang(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return {
      status: "error",
      message: "ID barang tidak valid.",
    };
  }

  const hasil = validasiBarang(formData);
  if (!hasil.success) {
    return {
      status: "error",
      message: "Periksa kembali isian formulir.",
      errors: hasil.errors,
    };
  }

  try {
    await prisma.barang.update({
      where: { id },
      data: hasil.data,
    });
    revalidatePath("/");
    return {
      status: "success",
      message: `Data "${hasil.data.namaBarang}" berhasil diperbarui.`,
    };
  } catch (error) {
    return {
      status: "error",
      message: pesanErrorDatabase(
        error,
        "Gagal memperbarui barang. Silakan coba lagi.",
      ),
    };
  }
}

// 4. DELETE: menghapus barang berdasarkan ID.
export async function deleteBarang(id: number): Promise<ActionState> {
  if (!Number.isInteger(id) || id <= 0) {
    return {
      status: "error",
      message: "ID barang tidak valid.",
    };
  }

  try {
    const barang = await prisma.barang.delete({ where: { id } });
    revalidatePath("/");
    return {
      status: "success",
      message: `Barang "${barang.namaBarang}" berhasil dihapus.`,
    };
  } catch (error) {
    return {
      status: "error",
      message: pesanErrorDatabase(
        error,
        "Gagal menghapus barang. Silakan coba lagi.",
      ),
    };
  }
}
