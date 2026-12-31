"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Sparkles, Heart, Smile, ArrowRight } from "lucide-react";

// Components
import PageHeader from "@/components/PageHeader";
import PhotoReel from "@/components/PhotoReel";
import MusicPlayer from "@/components/MusicPlayer";

// Data
import { pagePhotos } from "@/data/content";

export default function HomePage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".home-reel", {
        scale: 0.92,
        opacity: 0,
        duration: 0.8,
        delay: 0.4,
        ease: "power2.out",
      });

      gsap.from(".nav-card", {
        y: 25,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        delay: 0.6,
        ease: "power2.out",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden bg-gradient-to-b from-pink-50 via-rose-50 to-pink-100 px-4 py-10"
    >
      {/* Top Animated Girly Heading */}
      <PageHeader
        tag="Birthday Queen ✨"
        title="Happy Birthday, Bitto! 🎂"
        subtitle="Aaj ka din sirf tere naam — thodi masti, dher saara pyaar!"
      />

      {/* Video-like Rotating Photo Reel */}
      <div className="home-reel w-full max-w-sm">
        <PhotoReel photos={pagePhotos.home} interval={3000} />
      </div>

      {/* Tip for Music */}
      <p className="mt-4 text-xs text-gray-500">
        💡 Best experience ke liye neeche{" "}
        <span className="font-semibold text-pink-600">Play Music</span> button
        Click!
      </p>
      <MusicPlayer />

      {/* Navigation Buttons to Other Routes */}
      <div className="mt-8 grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">
        <Link
          href="/memories"
          className="nav-card flex flex-col items-center justify-center gap-2 rounded-2xl bg-white p-4 text-center shadow-md transition hover:-translate-y-1 hover:bg-pink-50 hover:shadow-lg"
        >
          <Sparkles className="text-pink-500" size={24} />
          <span className="font-bold text-gray-800">Memories</span>
          <span className="text-xs text-pink-600">Main Character ✨</span>
        </Link>

        <Link
          href="/shyari"
          className="nav-card flex flex-col items-center justify-center gap-2 rounded-2xl bg-white p-4 text-center shadow-md transition hover:-translate-y-1 hover:bg-pink-50 hover:shadow-lg"
        >
          <Heart className="text-rose-500" size={24} />
          <span className="font-bold text-gray-800">Shayari</span>
          <span className="text-xs text-rose-600">Brave Girl 🦋</span>
        </Link>

        <Link
          href="/drama"
          className="nav-card flex flex-col items-center justify-center gap-2 rounded-2xl bg-white p-4 text-center shadow-md transition hover:-translate-y-1 hover:bg-pink-50 hover:shadow-lg"
        >
          <Smile className="text-amber-500" size={24} />
          <span className="font-bold text-gray-800">Drama</span>
          <span className="text-xs text-amber-600">Bossy & Cute 💅</span>
        </Link>
      </div>

      {/* Main CTA Button */}
      <Link
        href="/memories"
        className="nav-card mt-8 inline-flex items-center gap-2 rounded-full bg-pink-500 px-8 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105 hover:bg-pink-600"
      >
        Start the Surprise <ArrowRight size={18} />
      </Link>
    </main>
  );
}
