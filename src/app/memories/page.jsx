"use client";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PhotoReel from "@/components/PhotoReel";
import { pagePhotos } from "@/data/content";

export default function MemoriesPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-pink-50 via-rose-50 to-pink-100 px-5 py-12">
      <PageHeader
        tag="Main Character ✨"
        title="Your Memories"
        subtitle="Thodi cute, thodi pagal, aur poori iconic!"
      />

      {/* Video-like Rotating Photo Reel */}
      <div className="w-full max-w-sm">
        <PhotoReel photos={pagePhotos.memories} interval={3000} />
      </div>

      {/* Navigation Buttons */}
      <div className="mt-10 flex items-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-gray-700 shadow transition hover:bg-gray-50"
        >
          <ArrowLeft size={16} /> Home
        </Link>
        <Link
          href="/shyari"
          className="inline-flex items-center gap-2 rounded-full bg-pink-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-pink-600"
        >
          Next: Shayari <ArrowRight size={16} />
        </Link>
      </div>
    </main>
  );
}
