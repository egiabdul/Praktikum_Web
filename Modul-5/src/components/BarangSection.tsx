"use client";

import Link from "next/link";
import {
  useActionState,
  useCallback,
  useEffect,
  useState,
  useTransition,
} from "react";
import type { FormEvent, ReactNode } from "react";
import type { Barang } from "@prisma/client";
import { createBarang, deleteBarang, updateBarang } from "@/app/actions";
import { initialActionState } from "@/lib/definitions";
import {
  AlertIcon,
  BoxIcon,
  CheckIcon,
  ClockIcon,
  EditIcon,
  PlusIcon,
  SearchIcon,
  SpinnerIcon,
  TrashIcon,
  XIcon,
} from "./Icons";

const formatAngka = new Intl.NumberFormat("id-ID");
const formatTanggal = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

function formatWaktu(nilai: Date | string) {
  return formatTanggal.format(new Date(nilai));
}

function inisialBarang(nama: string) {
  return nama
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((kata) => kata.charAt(0).toUpperCase())
    .join("");
}

const warnaAvatar = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-violet-100 text-violet-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
  "bg-cyan-100 text-cyan-700",
];

function kelasAvatar(id: number) {
  return warnaAvatar[id % warnaAvatar.length];
}

function StatusBadge({ tersedia }: { tersedia: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        tersedia
          ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
          : "bg-rose-50 text-rose-700 ring-rose-200"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          tersedia ? "bg-emerald-500" : "bg-rose-500"
        }`}
      />
      {tersedia ? "Tersedia" : "Tidak Tersedia"}
    </span>
  );
}

type ModalProps = {
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  maxWidth?: string;
};

function Modal({
  onClose,
  labelledBy,
  children,
  maxWidth = "max-w-lg",
}: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    const overflowSebelumnya = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = overflowSebelumnya;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      <button
        type="button"
        aria-label="Tutup dialog"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-slate-950/60 backdrop-blur-sm"
      />
      <div
        className={`animate-modal-in relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl ring-1 ring-slate-200 sm:rounded-3xl ${maxWidth}`}
      >
        {children}
      </div>
    </div>
  );
}

type BarangFormModalProps = {
  mode: "create" | "edit";
  barang: Barang | null;
  onClose: () => void;
  onSuccess: (message: string) => void;
};

const opsiKategori = [
  "Elektronik",
  "Furniture",
  "ATK",
  "Peralatan Lab",
  "Aksesoris",
  "Lainnya",
];

function BarangFormModal({
  mode,
  barang,
  onClose,
  onSuccess,
}: BarangFormModalProps) {
  const isEdit = mode === "edit" && barang !== null;
  const [state, formAction, pending] = useActionState(
    isEdit ? updateBarang : createBarang,
    initialActionState,
  );

  useEffect(() => {
    if (state.status === "success" && state.message) {
      onSuccess(state.message);
    }
  }, [state, onSuccess]);

  const errors = state.errors;

  return (
    <Modal onClose={onClose} labelledBy="judul-form-barang">
      <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
            {isEdit ? (
              <EditIcon className="h-5 w-5" />
            ) : (
              <PlusIcon className="h-5 w-5" />
            )}
          </span>
          <div>
            <h2
              id="judul-form-barang"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              {isEdit ? "Edit Barang" : "Tambah Barang Baru"}
            </h2>
            <p className="text-sm text-slate-500">
              {isEdit
                ? "Perbarui informasi barang lalu simpan perubahan."
                : "Lengkapi data barang untuk disimpan ke database."}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup formulir"
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <XIcon className="h-5 w-5" />
        </button>
      </div>

      <form
        action={formAction}
        noValidate
        data-testid="barang-form"
        className="space-y-5 px-6 py-6"
      >
        {isEdit && <input type="hidden" name="id" value={barang.id} />}

        {state.status === "error" && state.message && (
          <div
            role="alert"
            data-testid="form-error"
            className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm text-rose-700"
          >
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{state.message}</span>
          </div>
        )}

        <div>
          <label
            htmlFor="namaBarang"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Nama Barang <span className="text-rose-500">*</span>
          </label>
          <input
            id="namaBarang"
            name="namaBarang"
            type="text"
            maxLength={100}
            defaultValue={barang?.namaBarang ?? ""}
            placeholder="Contoh: Laptop ASUS Vivobook"
            className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4 ${
              errors?.namaBarang
                ? "border-rose-300 focus:border-rose-500 focus:ring-rose-100"
                : "border-slate-300 focus:border-emerald-500 focus:ring-emerald-100"
            }`}
          />
          {errors?.namaBarang && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.namaBarang}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="kategori"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Kategori <span className="text-rose-500">*</span>
            </label>
            <input
              id="kategori"
              name="kategori"
              type="text"
              list="daftar-kategori"
              maxLength={50}
              defaultValue={barang?.kategori ?? ""}
              placeholder="Contoh: Elektronik"
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4 ${
                errors?.kategori
                  ? "border-rose-300 focus:border-rose-500 focus:ring-rose-100"
                  : "border-slate-300 focus:border-emerald-500 focus:ring-emerald-100"
              }`}
            />
            <datalist id="daftar-kategori">
              {opsiKategori.map((kategori) => (
                <option key={kategori} value={kategori} />
              ))}
            </datalist>
            {errors?.kategori && (
              <p className="mt-1.5 text-xs font-medium text-rose-600">
                {errors.kategori}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="jumlah"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Jumlah (unit) <span className="text-rose-500">*</span>
            </label>
            <input
              id="jumlah"
              name="jumlah"
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              defaultValue={barang?.jumlah ?? ""}
              placeholder="0"
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4 ${
                errors?.jumlah
                  ? "border-rose-300 focus:border-rose-500 focus:ring-rose-100"
                  : "border-slate-300 focus:border-emerald-500 focus:ring-emerald-100"
              }`}
            />
            {errors?.jumlah && (
              <p className="mt-1.5 text-xs font-medium text-rose-600">
                {errors.jumlah}
              </p>
            )}
          </div>
        </div>

        <fieldset>
          <legend className="mb-1.5 block text-sm font-semibold text-slate-700">
            Status Ketersediaan <span className="text-rose-500">*</span>
          </legend>
          <div className="grid grid-cols-2 gap-3">
            <label className="cursor-pointer">
              <input
                type="radio"
                name="tersedia"
                value="true"
                defaultChecked={barang ? barang.tersedia : true}
                className="peer sr-only"
              />
              <span className="flex items-center justify-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-500 transition peer-checked:border-emerald-500 peer-checked:bg-emerald-50 peer-checked:text-emerald-700 peer-focus-visible:ring-4 peer-focus-visible:ring-emerald-100">
                <CheckIcon className="h-4 w-4" />
                Tersedia
              </span>
            </label>
            <label className="cursor-pointer">
              <input
                type="radio"
                name="tersedia"
                value="false"
                defaultChecked={barang ? !barang.tersedia : false}
                className="peer sr-only"
              />
              <span className="flex items-center justify-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-500 transition peer-checked:border-rose-500 peer-checked:bg-rose-50 peer-checked:text-rose-700 peer-focus-visible:ring-4 peer-focus-visible:ring-rose-100">
                <XIcon className="h-4 w-4" />
                Tidak Tersedia
              </span>
            </label>
          </div>
          {errors?.tersedia && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.tersedia}
            </p>
          )}
        </fieldset>

        <div className="flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={pending}
            data-testid="submit-barang"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? (
              <>
                <SpinnerIcon className="h-4 w-4" />
                Menyimpan...
              </>
            ) : isEdit ? (
              "Simpan Perubahan"
            ) : (
              "Simpan Barang"
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function DeleteModal({
  barang,
  onClose,
  onDeleted,
}: {
  barang: Barang;
  onClose: () => void;
  onDeleted: (message: string) => void;
}) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const handleHapus = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    startTransition(async () => {
      const hasil = await deleteBarang(barang.id);
      if (hasil.status === "success") {
        onDeleted(hasil.message);
      } else {
        setError(hasil.message);
      }
    });
  };

  return (
    <Modal onClose={onClose} labelledBy="judul-hapus-barang" maxWidth="max-w-md">
      <div className="px-6 py-6">
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-100">
            <TrashIcon className="h-5 w-5" />
          </span>
          <div>
            <h2
              id="judul-hapus-barang"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              Hapus Barang?
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">
              Barang yang dihapus akan hilang permanen dari database dan tidak
              dapat dikembalikan.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5">
          <p className="font-semibold text-slate-900">{barang.namaBarang}</p>
          <p className="mt-0.5 text-sm text-slate-500">
            {barang.kategori} · {formatAngka.format(barang.jumlah)} unit ·{" "}
            {barang.tersedia ? "Tersedia" : "Tidak Tersedia"}
          </p>
        </div>

        <form onSubmit={handleHapus} data-testid="delete-form">
          {error && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700"
            >
              <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={pending}
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={pending}
              data-testid="confirm-delete"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-rose-600/20 transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? (
                <>
                  <SpinnerIcon className="h-4 w-4" />
                  Menghapus...
                </>
              ) : (
                <>
                  <TrashIcon className="h-4 w-4" />
                  Ya, Hapus Barang
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}

type BarangSectionProps = {
  barang: Barang[];
  kataKunci: string;
  totalSemua: number;
};

export default function BarangSection({
  barang,
  kataKunci,
  totalSemua,
}: BarangSectionProps) {
  const [modal, setModal] = useState<
    { mode: "create" } | { mode: "edit"; barang: Barang } | null
  >(null);
  const [hapusTarget, setHapusTarget] = useState<Barang | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleSuccess = useCallback((message: string) => {
    setModal(null);
    setToast({ type: "success", message });
  }, []);

  const handleCloseModal = useCallback(() => setModal(null), []);

  const handleDeleted = useCallback((message: string) => {
    setHapusTarget(null);
    setToast({ type: "success", message });
  }, []);

  const handleCloseDelete = useCallback(() => setHapusTarget(null), []);

  return (
    <>
      <section
        id="daftar-barang"
        className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm"
      >
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
              <BoxIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold tracking-tight text-slate-900">
                Daftar Barang
              </h2>
              <p className="text-sm text-slate-500">
                {kataKunci ? (
                  <>
                    Hasil pencarian untuk{" "}
                    <span className="font-semibold text-slate-700">
                      &ldquo;{kataKunci}&rdquo;
                    </span>
                    : {barang.length} barang
                  </>
                ) : (
                  `${barang.length} barang tersimpan di database`
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setModal({ mode: "create" })}
            data-testid="tambah-barang-button"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:bg-emerald-700"
          >
            <PlusIcon className="h-4 w-4" />
            Tambah Barang
          </button>
        </div>

        <div className="border-b border-slate-100 bg-slate-50/70 p-4 sm:px-6">
          <form
            action="/"
            method="get"
            role="search"
            className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                key={kataKunci}
                type="search"
                name="q"
                defaultValue={kataKunci}
                data-testid="search-input"
                aria-label="Cari barang berdasarkan nama atau kategori"
                placeholder="Cari nama barang atau kategori..."
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                data-testid="search-submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 sm:flex-none"
              >
                <SearchIcon className="h-4 w-4" />
                Cari
              </button>
              {kataKunci && (
                <Link
                  href="/"
                  data-testid="search-reset"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 sm:flex-none"
                >
                  <XIcon className="h-4 w-4" />
                  Reset
                </Link>
              )}
            </div>
          </form>
        </div>

        {barang.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              {kataKunci ? (
                <SearchIcon className="h-8 w-8" />
              ) : (
                <BoxIcon className="h-8 w-8" />
              )}
            </span>
            <h3 className="mt-4 text-base font-bold text-slate-900">
              {kataKunci ? "Barang tidak ditemukan" : "Belum ada data barang"}
            </h3>
            <p className="mt-1 max-w-md text-sm leading-relaxed text-slate-500">
              {kataKunci
                ? `Tidak ada barang dengan nama atau kategori yang mengandung kata kunci "${kataKunci}". Coba gunakan kata kunci lain.`
                : "Mulai kelola inventaris dengan menambahkan barang pertama Anda ke database."}
            </p>
            {kataKunci ? (
              <Link
                href="/"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <XIcon className="h-4 w-4" />
                Reset Pencarian
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setModal({ mode: "create" })}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <PlusIcon className="h-4 w-4" />
                Tambah Barang
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Tampilan tabel untuk layar sedang dan besar */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-500">
                    <th className="w-14 px-6 py-3.5 font-semibold">No</th>
                    <th className="px-4 py-3.5 font-semibold">Nama Barang</th>
                    <th className="px-4 py-3.5 font-semibold">Kategori</th>
                    <th className="px-4 py-3.5 text-right font-semibold">
                      Jumlah
                    </th>
                    <th className="px-4 py-3.5 font-semibold">Status</th>
                    <th className="px-6 py-3.5 text-right font-semibold">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {barang.map((item, index) => (
                    <tr
                      key={item.id}
                      data-testid={`barang-row-${item.id}`}
                      className="bg-white transition hover:bg-slate-50/80"
                    >
                      <td className="px-6 py-4 font-medium text-slate-400">
                        {index + 1}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${kelasAvatar(item.id)}`}
                          >
                            {inisialBarang(item.namaBarang)}
                          </span>
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-900">
                              {item.namaBarang}
                            </p>
                            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                              <ClockIcon className="h-3 w-3" />
                              Diperbarui {formatWaktu(item.updatedAt)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
                          {item.kategori}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="font-semibold text-slate-900">
                          {formatAngka.format(item.jumlah)}
                        </span>
                        <span className="ml-1 text-xs text-slate-400">unit</span>
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge tersedia={item.tersedia} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setModal({ mode: "edit", barang: item })}
                            data-testid={`edit-button-${item.id}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                          >
                            <EditIcon className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setHapusTarget(item)}
                            data-testid={`delete-button-${item.id}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                          >
                            <TrashIcon className="h-3.5 w-3.5" />
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Tampilan kartu untuk layar kecil */}
            <div className="space-y-3 p-4 md:hidden">
              {barang.map((item) => (
                <article
                  key={item.id}
                  data-testid={`barang-card-${item.id}`}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${kelasAvatar(item.id)}`}
                      >
                        {inisialBarang(item.namaBarang)}
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900">
                          {item.namaBarang}
                        </p>
                        <span className="mt-1 inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                          {item.kategori}
                        </span>
                      </div>
                    </div>
                    <StatusBadge tersedia={item.tersedia} />
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5 text-sm">
                    <span className="text-slate-500">Jumlah stok</span>
                    <span className="font-semibold text-slate-900">
                      {formatAngka.format(item.jumlah)} unit
                    </span>
                  </div>

                  <p className="mt-3 flex items-center gap-1 text-xs text-slate-400">
                    <ClockIcon className="h-3 w-3" />
                    Diperbarui {formatWaktu(item.updatedAt)}
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setModal({ mode: "edit", barang: item })}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      <EditIcon className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setHapusTarget(item)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-rose-50 hover:text-rose-700"
                    >
                      <TrashIcon className="h-3.5 w-3.5" />
                      Hapus
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex flex-col gap-1 border-t border-slate-100 bg-slate-50/50 px-5 py-3.5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <span>
                {kataKunci
                  ? `Menampilkan ${barang.length} dari ${totalSemua} barang`
                  : `Menampilkan ${barang.length} barang`}
              </span>
              <span>Data tersimpan permanen di Supabase PostgreSQL</span>
            </div>
          </>
        )}
      </section>

      {modal && (
        <BarangFormModal
          key={modal.mode === "edit" ? `edit-${modal.barang.id}` : "create"}
          mode={modal.mode}
          barang={modal.mode === "edit" ? modal.barang : null}
          onClose={handleCloseModal}
          onSuccess={handleSuccess}
        />
      )}

      {hapusTarget && (
        <DeleteModal
          key={hapusTarget.id}
          barang={hapusTarget}
          onClose={handleCloseDelete}
          onDeleted={handleDeleted}
        />
      )}

      {toast && (
        <div
          role="status"
          data-testid="toast"
          className={`animate-toast-in fixed bottom-5 right-5 z-[60] flex w-[calc(100%-2.5rem)] max-w-sm items-start gap-3 rounded-2xl border bg-white p-4 shadow-xl ${
            toast.type === "success" ? "border-emerald-200" : "border-rose-200"
          }`}
        >
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
              toast.type === "success"
                ? "bg-emerald-50 text-emerald-600"
                : "bg-rose-50 text-rose-600"
            }`}
          >
            {toast.type === "success" ? (
              <CheckIcon className="h-4 w-4" />
            ) : (
              <AlertIcon className="h-4 w-4" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900">
              {toast.type === "success" ? "Berhasil" : "Gagal"}
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
              {toast.message}
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup notifikasi"
            onClick={() => setToast(null)}
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <XIcon className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
