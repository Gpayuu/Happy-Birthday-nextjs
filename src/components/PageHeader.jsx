"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function PageHeader({ tag, title, subtitle }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".bday-tag", {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.7)",
      });
      gsap.from(".bday-title", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        delay: 0.2,
        ease: "power3.out",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="mb-6 w-full max-w-md px-4 text-center">
      <span className="bday-tag inline-block rounded-full bg-pink-200/80 px-4 py-1 text-xs font-semibold text-pink-700 sm:text-sm">
        {tag}
      </span>
      <h1 className="bday-title mt-3 break-words text-2xl font-extrabold leading-tight text-gray-800 sm:text-4xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 break-words text-sm leading-relaxed text-gray-600 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
