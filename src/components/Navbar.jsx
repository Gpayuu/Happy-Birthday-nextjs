"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "Memories", href: "/memories" },
    { name: "Shayari", href: "/shyari" },
    { name: "Drama", href: "/drama" },
  ];

  return (
    <nav className="w-full border-b border-pink-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        {/* Logo */}
        <Link href="/" className="text-lg font-extrabold text-pink-500">
          🎂 Bestie's Day
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-3 sm:gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                pathname === link.href
                  ? "bg-pink-500 text-white shadow-sm"
                  : "text-gray-600 hover:bg-pink-50 hover:text-pink-500"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
