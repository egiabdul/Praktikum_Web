"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import {
  BoxIcon,
  DashboardIcon,
  DatabaseIcon,
  LayersIcon,
  MenuIcon,
  XIcon,
} from "./Icons";

const navigation = [
  { href: "#dashboard", label: "Dashboard", icon: DashboardIcon, active: true },
  { href: "#statistik", label: "Statistik", icon: LayersIcon, active: false },
  { href: "#daftar-barang", label: "Daftar Barang", icon: BoxIcon, active: false },
];

export default function AppShell({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Tutup menu navigasi"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 cursor-default bg-slate-950/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-slate-950 text-slate-100 shadow-2xl transition-transform duration-300 ease-in-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <a href="#dashboard" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-slate-950 shadow-lg shadow-emerald-500/25">
              <BoxIcon className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-lg font-bold tracking-tight text-white">
                InventarisKu
              </span>
              <span className="block text-xs font-medium text-slate-400">
                Manajemen Barang
              </span>
            </span>
          </a>
          <button
            type="button"
            aria-label="Tutup sidebar"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white lg:hidden"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
            Menu Utama
          </p>
          <nav className="space-y-1" aria-label="Navigasi utama">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    item.active
                      ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-inset ring-emerald-500/30"
                      : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto space-y-4 p-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <div className="mb-2 flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Database Aktif
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <DatabaseIcon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
              <div>
                <p className="text-sm font-medium text-slate-200">
                  Supabase PostgreSQL
                </p>
                <p className="text-xs leading-relaxed text-slate-500">
                  Terhubung melalui Prisma ORM
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-slate-900/60 px-4 py-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-emerald-300">
              PW
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-200">
                Praktikum Web
              </p>
              <p className="truncate text-xs text-slate-500">
                Tugas Terstruktur · Modul 5
              </p>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              aria-label="Buka menu navigasi"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                Dashboard Inventaris
              </p>
              <p className="hidden truncate text-xs text-slate-500 sm:block">
                InventarisKu / Ringkasan data barang
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Supabase Terhubung
            </span>
            <span className="inline-flex items-center rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white">
              Modul 5
            </span>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>

        <footer className="border-t border-slate-200 bg-white px-4 py-4 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
          InventarisKu · Tugas Terstruktur Praktikum Web Modul 5 · Next.js 16,
          Prisma ORM 6, Supabase PostgreSQL
        </footer>
      </div>
    </div>
  );
}
