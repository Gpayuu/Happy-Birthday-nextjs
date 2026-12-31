"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowLeft, CheckCircle2, Flame, Sparkles } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PhotoReel from "@/components/PhotoReel";
import { pagePhotos, habits } from "@/data/content";

export default function DramaPage() {
  const listRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".habit-box", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.2,
        delay: 0.3,
        ease: "power2.out",
      });
    }, listRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center bg-gradient-to-b from-amber-50 via-pink-50 to-rose-50 px-5 py-12">
      <PageHeader
        tag="Bossy & Cute 💅"
        title="Asli Sachchai"
        subtitle="Teri acchi aadatein aur thodi si roasting 😂"
      />

      {/* Rotating Photo Reel */}
      <div className="mb-10 w-full max-w-sm">
        <PhotoReel photos={pagePhotos.drama} interval={3000} />
      </div>

      {/* Good & Bad Habits Cards */}
      <div
        ref={listRef}
        className="grid w-full max-w-3xl grid-cols-1 gap-6 md:grid-cols-2"
      >
        {/* Good Habits */}
        <div className="habit-box rounded-3xl border border-emerald-100 bg-white p-6 shadow-md">
          <div className="mb-4 flex items-center gap-2 text-emerald-600">
            <Sparkles size={22} />
            <h2 className="text-xl font-bold">Acchi Aadatein</h2>
          </div>
          <ul className="space-y-3">
            {habits.good.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-gray-700"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-emerald-500"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bad Habits / Roasting */}
        <div className="habit-box rounded-3xl border border-rose-100 bg-white p-6 shadow-md">
          <div className="mb-4 flex items-center gap-2 text-rose-500">
            <Flame size={22} />
            <h2 className="text-xl font-bold">Drama & Nautanki</h2>
          </div>
          <ul className="space-y-3">
            {habits.bad.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-gray-700"
              >
                <span className="mt-0.5 shrink-0">😂</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-10 flex items-center gap-4">
        <Link
          href="/shyari"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-gray-700 shadow transition hover:bg-gray-50"
        >
          <ArrowLeft size={16} /> Back
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-pink-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-pink-600"
        >
          Replay from Start 🎂
        </Link>
      </div>
    </main>
  );
}
