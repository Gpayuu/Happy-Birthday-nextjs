"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PhotoReel from "@/components/PhotoReel";
import { pagePhotos, shayaris } from "@/data/content";

export default function ShayariPage() {
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".shayari-card", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.2,
        delay: 0.3,
        ease: "power2.out",
      });
    }, cardsRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center bg-gradient-to-b from-rose-50 via-pink-50 to-purple-50 px-5 py-12">
      <PageHeader
        tag="Brave Girl 🦋"
        title="Sirf Tere Liye"
        subtitle="Thodi shayari, aur dher saara pyaar"
      />

      {/* Rotating Photo Reel */}
      <div className="mb-10 w-full max-w-sm">
        <PhotoReel photos={pagePhotos.shayari} interval={3000} />
      </div>

      {/* Shayari Cards */}
      <div ref={cardsRef} className="grid w-full max-w-2xl grid-cols-1 gap-5">
        {shayaris.map((line, idx) => (
          <div
            key={idx}
            className="shayari-card relative rounded-2xl border border-pink-100 bg-white p-6 text-center shadow-md"
          >
            <Heart
              size={20}
              className="mx-auto mb-3 text-rose-400"
              fill="currentColor"
            />
            <p className="whitespace-pre-line text-base font-medium leading-relaxed text-gray-700">
              {line}
            </p>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="mt-10 flex items-center gap-4">
        <Link
          href="/memories"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-gray-700 shadow transition hover:bg-gray-50"
        >
          <ArrowLeft size={16} /> Back
        </Link>
        <Link
          href="/drama"
          className="inline-flex items-center gap-2 rounded-full bg-pink-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-pink-600"
        >
          Next: Drama <ArrowRight size={16} />
        </Link>
      </div>
    </main>
  );
}
