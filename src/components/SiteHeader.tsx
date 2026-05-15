"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "講座一覧", labelEn: "Courses" },
  { href: "/guide", label: "はじめての方へ", labelEn: "For Beginners" },
  { href: "/faq", label: "FAQ", labelEn: "FAQ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-10 h-12"
      style={{
        backgroundColor: "rgba(245,244,240,0.92)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--sf-border, #c8c4be)",
      }}
    >
      {/* ロゴ */}
      <Link
        href="/"
        className="flex flex-col leading-none"
        style={{ fontFamily: "var(--font-heading), serif" }}
      >
        <span className="text-[10px] tracking-[0.32em] uppercase text-[#1a1917]">
          Sugar Flower
        </span>
        <span
          className="text-[8px] tracking-[0.18em] text-[#6b6860]"
          style={{ fontFamily: "var(--font-serif-jp), serif" }}
        >
          シュガーフラワー講座
        </span>
      </Link>

      {/* PC ナビ */}
      <nav className="hidden md:flex items-center gap-8">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[9px] tracking-[0.24em] uppercase transition-colors duration-200 ${
                isActive
                  ? "text-[#c8271b]"
                  : "text-[#6b6860] hover:text-[#1a1917]"
              }`}
              style={{ fontFamily: "var(--font-heading), serif" }}
            >
              {item.labelEn}
            </Link>
          );
        })}
      </nav>

      {/* モバイルメニューボタン */}
      <button
        className="md:hidden flex flex-col gap-[5px] p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="メニュー"
      >
        <span className={`block w-5 h-px bg-[#1a1917] transition-transform duration-200 ${menuOpen ? "rotate-45 translate-y-[6px]" : ""}`} />
        <span className={`block w-5 h-px bg-[#1a1917] transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
        <span className={`block w-5 h-px bg-[#1a1917] transition-transform duration-200 ${menuOpen ? "-rotate-45 -translate-y-[6px]" : ""}`} />
      </button>

      {/* モバイルドロワー */}
      {menuOpen && (
        <div
          className="md:hidden absolute top-12 left-0 right-0 border-t border-[#c8c4be] py-6 px-6 flex flex-col gap-5"
          style={{ backgroundColor: "rgba(245,244,240,0.98)", backdropFilter: "blur(8px)" }}
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[11px] tracking-[0.24em] uppercase ${
                  isActive ? "text-[#c8271b]" : "text-[#1a1917]"
                }`}
                style={{ fontFamily: "var(--font-heading), serif" }}
                onClick={() => setMenuOpen(false)}
              >
                {item.labelEn}
                <span
                  className="block text-[10px] tracking-[0.1em] normal-case text-[#6b6860] mt-0.5"
                  style={{ fontFamily: "var(--font-serif-jp), serif", letterSpacing: "0.06em" }}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
