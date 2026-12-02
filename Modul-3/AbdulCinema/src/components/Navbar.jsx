"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { label: "Beranda", href: "/" },
  { label: "Film", href: "/film" },
  { label: "Tentang", href: "/tentang" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="ac-header">
      <div className="ac-container">
        <Link href="/" className="ac-brand">
          <span className="ac-brand-icon">A</span>

          <span className="ac-brand-name">
            Abdul<span>Cinema</span>
          </span>
        </Link>

        <nav className="ac-navigation">
          {menu.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`ac-nav-link ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/film" className="ac-explore-button">
          Jelajahi Film <span>→</span>
        </Link>
      </div>
    </header>
  );
}
