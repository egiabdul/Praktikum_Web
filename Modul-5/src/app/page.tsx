import { Suspense } from "react";
import BarangSection from "@/components/BarangSection";
import { BoxIcon } from "@/components/Icons";
import StatCards from "@/components/StatCards";
import { getBarang, getStatistikInventaris } from "./actions";

type SearchParams = Promise<{ q?: string | string[] }>;

const teknologi = [
  "Next.js 16",
  "React 19",
  "Server Actions",
  "Prisma ORM 6",
  "Supabase PostgreSQL",
];

export default function HomePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <div id="dashboard" className="mx-auto max-w-7xl scroll-mt-24 space-y-6">
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function DashboardContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const kataKunci = typeof params.q === "string" ? params.q.trim() : "";

  const [barang, statistik] = await Promise.all([
    getBarang(kataKunci),
    getStatistikInventaris(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-6 py-8 text-white shadow-xl sm:px-8 sm:py-10">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-24 h-56 w-56 rounded-full bg-teal-400/10 blur-3xl" />
        <BoxIcon className="pointer-events-none absolute -bottom-8 right-6 hidden h-56 w-56 text-white/[0.06] lg:block" />

        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Sistem Informasi Inventaris Barang
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            Kelola inventaris barang dengan rapi dan efisien
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            InventarisKu membantu Anda mencatat, mencari, memperbarui, dan
            menghapus data barang secara langsung ke database Supabase
            PostgreSQL menggunakan Prisma ORM.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-medium sm:text-xs">
            {teknologi.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <StatCards statistik={statistik} />

      <BarangSection
        barang={barang}
        kataKunci={kataKunci}
        totalSemua={statistik.totalJenis}
      />
    </>
  );
}

function DashboardSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-label="Memuat dashboard">
      <div className="h-56 rounded-3xl bg-slate-200 sm:h-60" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-32 rounded-2xl border border-slate-200 bg-white"
          />
        ))}
      </div>
      <div className="h-[420px] rounded-2xl border border-slate-200 bg-white" />
    </div>
  );
}
