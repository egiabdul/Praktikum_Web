import type { StatistikInventaris } from "@/app/actions";
import { AlertIcon, BoxIcon, CheckIcon, LayersIcon } from "./Icons";

const formatAngka = new Intl.NumberFormat("id-ID");

export default function StatCards({
  statistik,
}: {
  statistik: StatistikInventaris;
}) {
  const persentaseTersedia =
    statistik.totalJenis > 0
      ? Math.round((statistik.tersedia / statistik.totalJenis) * 100)
      : 0;

  const kartu = [
    {
      label: "Total Jenis Barang",
      nilai: formatAngka.format(statistik.totalJenis),
      keterangan: "Jenis barang terdaftar",
      icon: BoxIcon,
      iconStyle: "bg-blue-50 text-blue-600 ring-blue-100",
      aksen: "from-blue-500 to-indigo-500",
    },
    {
      label: "Total Stok",
      nilai: formatAngka.format(statistik.totalStok),
      keterangan: "Total unit seluruh barang",
      icon: LayersIcon,
      iconStyle: "bg-violet-50 text-violet-600 ring-violet-100",
      aksen: "from-violet-500 to-fuchsia-500",
    },
    {
      label: "Barang Tersedia",
      nilai: formatAngka.format(statistik.tersedia),
      keterangan: `${persentaseTersedia}% dari jenis barang`,
      icon: CheckIcon,
      iconStyle: "bg-emerald-50 text-emerald-600 ring-emerald-100",
      aksen: "from-emerald-500 to-teal-500",
    },
    {
      label: "Tidak Tersedia",
      nilai: formatAngka.format(statistik.tidakTersedia),
      keterangan: "Perlu ditindaklanjuti",
      icon: AlertIcon,
      iconStyle: "bg-rose-50 text-rose-600 ring-rose-100",
      aksen: "from-rose-500 to-orange-500",
    },
  ];

  return (
    <section id="statistik" aria-label="Statistik inventaris" className="scroll-mt-24">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kartu.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.label}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <span
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.aksen}`}
              />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                    {item.nilai}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.keterangan}
                  </p>
                </div>
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${item.iconStyle}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
