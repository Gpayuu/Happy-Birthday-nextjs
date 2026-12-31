"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function PhotoReel({ photos, interval = 3000 }) {
  const [current, setCurrent] = useState(0);
  const imgRef = useRef(null);

  useEffect(() => {
    if (!photos || photos.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % photos.length);
    }, interval);
    return () => clearInterval(timer);
  }, [photos, interval]);

  useEffect(() => {
    if (!imgRef.current) return;
    gsap.fromTo(
      imgRef.current,
      { opacity: 0, scale: 1.06, rotation: -1.5 },
      { opacity: 1, scale: 1, rotation: 0, duration: 0.8, ease: "power2.out" },
    );
  }, [current]);

  if (!photos || photos.length === 0) return null;

  return (
    <div className="relative mx-auto w-full max-w-[320px] overflow-hidden rounded-3xl border-4 border-white bg-pink-100 shadow-xl sm:max-w-sm">
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <img
          ref={imgRef}
          src={photos[current].url}
          alt={photos[current].caption || "Birthday memory"}
          className="h-full w-full object-cover object-top"
        />
      </div>

      {photos[current].caption && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-center text-white">
          <p className="text-xs font-medium sm:text-sm">
            {photos[current].caption}
          </p>
        </div>
      )}

      <div className="absolute left-0 right-0 top-3 flex justify-center gap-1.5 px-4">
        {photos.map((_, idx) => (
          <span
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === current ? "w-6 bg-white" : "w-1.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
