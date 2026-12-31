"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 w-full bg-white/90 px-3 py-3 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 sm:flex-row sm:gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-1.5 whitespace-nowrap text-base font-extrabold text-pink-600 sm:text-lg"
        >
          <span>🎂</span>
          <span>Bestie&apos;s Day</span>
        </Link>

        {/* Nav Links */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold sm:gap-4 sm:text-sm">
          <Link
            href="/"
            className="rounded-full px-2.5 py-1 text-gray-700 hover:bg-pink-50 hover:text-pink-600"
          >
            Home
          </Link>
          <Link
            href="/memories"
            className="rounded-full px-2.5 py-1 text-gray-700 hover:bg-pink-50 hover:text-pink-600"
          >
            Memories
          </Link>
          <Link
            href="/shayari"
            className="rounded-full px-2.5 py-1 text-gray-700 hover:bg-pink-50 hover:text-pink-600"
          >
            Shayari
          </Link>
          <Link
            href="/drama"
            className="rounded-full bg-pink-500 px-3.5 py-1 text-white shadow-sm hover:bg-pink-600"
          >
            Drama
          </Link>
        </div>
      </div>
    </nav>
  );
}
