"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navClass = (path) =>
    `rounded-full px-3 py-1 text-xs font-semibold transition sm:text-sm ${
      pathname === path
        ? "bg-pink-500 text-white shadow-sm"
        : "text-gray-700 hover:bg-pink-50 hover:text-pink-600"
    }`;

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/90 px-3 py-3 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-2 sm:flex-row sm:justify-between">
        <Link
          href="/"
          className="whitespace-nowrap text-base font-extrabold text-pink-600 sm:text-lg"
        >
          🎂 Bestie&apos;s Day
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3">
          <Link href="/" className={navClass("/")}>
            Home
          </Link>
          <Link href="/memories" className={navClass("/memories")}>
            Memories
          </Link>
          <Link href="/shayari" className={navClass("/shayari")}>
            Shayari
          </Link>
          <Link href="/drama" className={navClass("/drama")}>
            Drama
          </Link>
        </div>
      </div>
    </nav>
  );
}
