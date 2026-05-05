"use client";

import { useRef, useState, useEffect } from "react";
import { testimonials } from "@/lib/data";

const AVATAR_COLORS = [
  "bg-brand-700",
  "bg-accent-dark",
  "bg-purple-600",
  "bg-emerald-600",
  "bg-rose-600",
  "bg-amber-600",
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scrollTo = (index: number) => {
    setActiveIndex(index);
    trackRef.current?.children[index]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  const next = () => scrollTo((activeIndex + 1) % testimonials.length);
  const prev = () => scrollTo((activeIndex - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    autoplayRef.current = setInterval(next, 5000);
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  });

  const resetAutoplay = () => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(next, 5000);
  };

  const handlePrev = () => { prev(); resetAutoplay(); };
  const handleNext = () => { next(); resetAutoplay(); };
  const handleDot = (i: number) => { scrollTo(i); resetAutoplay(); };

  return (
    <section id="testimonials" className="bg-gray-50 py-20 sm:py-28" aria-labelledby="testimonials-heading">
      <div className="container-section">
        {/* Header */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-dark">
            Testimoni Pelanggan
          </p>
          <h2 id="testimonials-heading" className="section-title mt-2">
            Apa Kata Mereka yang{" "}
            <span className="text-gradient">Sudah Merasakan Manfaatnya</span>
          </h2>
          <p className="section-subtitle mx-auto max-w-2xl">
            Ribuan keluarga Indonesia telah mempercayakan kesehatan udara dan air mereka kepada Coway.
            Ini adalah cerita nyata dari pengguna setia kami.
          </p>
        </div>

        {/* Rating summary */}
        <div className="mt-10 flex flex-wrap justify-center gap-8 rounded-2xl bg-white py-6 px-8 shadow-sm ring-1 ring-gray-100">
          <div className="text-center">
            <p className="text-4xl font-extrabold text-brand-700">4.9</p>
            <div className="mt-1 flex justify-center gap-0.5" aria-label="Rating 4.9 dari 5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className="h-5 w-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="mt-1 text-sm text-gray-500">Rating Rata-rata</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-extrabold text-brand-700">2,400+</p>
            <p className="mt-2 text-sm text-gray-500">Ulasan Terverifikasi</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-extrabold text-brand-700">98%</p>
            <p className="mt-2 text-sm text-gray-500">Pelanggan Puas</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-extrabold text-brand-700">85%</p>
            <p className="mt-2 text-sm text-gray-500">Rekomendasikan ke Keluarga</p>
          </div>
        </div>

        {/* Testimonial carousel */}
        <div className="relative mt-12">
          {/* Track */}
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4 scrollbar-hide snap-x snap-mandatory"
            aria-live="polite"
            aria-label="Testimoni pelanggan"
          >
            {testimonials.map((t, index) => (
              <article
                key={t.id}
                className="min-w-[300px] flex-shrink-0 snap-center rounded-2xl bg-white p-6 shadow-md ring-1 ring-gray-100 transition-all duration-300 sm:min-w-[380px]"
                aria-label={`Testimoni dari ${t.name}`}
              >
                {/* Stars */}
                <div className="flex gap-0.5" aria-label={`Rating ${t.rating} bintang`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <svg key={i} className="h-4 w-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="mt-3">
                  <p className="text-sm leading-relaxed text-gray-700">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </blockquote>

                {/* Author */}
                <div className="mt-5 flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${AVATAR_COLORS[index % AVATAR_COLORS.length]} text-sm font-bold text-white`}
                    aria-hidden="true"
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.location}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700">
                      {t.product}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Prev / Next controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={handlePrev}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow ring-1 ring-gray-200 transition-all hover:bg-gray-50 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="Testimoni sebelumnya"
            >
              <svg className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex gap-2" role="tablist" aria-label="Navigasi testimoni">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={activeIndex === i}
                  aria-label={`Testimoni ${i + 1}`}
                  onClick={() => handleDot(i)}
                  className={`h-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-brand-500 ${
                    activeIndex === i ? "w-6 bg-brand-700" : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow ring-1 ring-gray-200 transition-all hover:bg-gray-50 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="Testimoni berikutnya"
            >
              <svg className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
