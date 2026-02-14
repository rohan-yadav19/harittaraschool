"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const slides = [
  {
    title: "Welcome to Our School",
    subtitle: "Nurturing minds, building futures.",
    image: "/hero-1.jpg",
    alt: "School building",
  },
  {
    title: "Excellence in Education",
    subtitle: "Academic excellence and holistic development.",
    image: "/hero-2.jpg",
    alt: "Students learning",
  },
  {
    title: "Beyond the Classroom",
    subtitle: "Sports, arts, and co-curricular activities.",
    image: "/hero-3.jpg",
    alt: "School activities",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative h-[400px] w-full overflow-hidden bg-slate-200 sm:h-[480px] md:h-[520px]">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-500 ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Placeholder gradient when no image; replace with real images in public/ */}
          <div className="absolute inset-0 bg-gradient-to-br from-sky-700 via-sky-600 to-slate-700" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
            <h1 className="text-3xl font-bold drop-shadow-md sm:text-4xl md:text-5xl">
              {slide.title}
            </h1>
            <p className="mt-2 max-w-xl text-lg text-slate-100 sm:text-xl">
              {slide.subtitle}
            </p>
          </div>
        </div>
      ))}
      {/* Dots */}
      <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            className={`h-2 w-2 rounded-full transition-colors ${
              i === current ? "bg-white" : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
