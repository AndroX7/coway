"use client";

import { useEffect, useRef } from "react";
import { WA_URL } from "@/lib/constants";

export default function Hero() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (statsRef.current) {
      Array.from(statsRef.current.children).forEach((child) => {
        observer.observe(child);
      });
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-hero px-4 pt-16"
      aria-labelledby="hero-heading"
    >
      {/* Background decorative elements */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -left-20 bottom-20 h-80 w-80 rounded-full bg-accent-DEFAULT/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-400/5 blur-2xl" />
        {/* Floating circles */}
        <div className="absolute right-20 top-1/4 h-3 w-3 rounded-full bg-accent-light/60 animate-float" style={{ animationDelay: "0s" }} />
        <div className="absolute left-1/3 top-1/2 h-2 w-2 rounded-full bg-white/40 animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute right-1/3 bottom-1/3 h-4 w-4 rounded-full bg-accent-DEFAULT/40 animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container-section relative z-10 flex flex-col items-center text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-accent-light ring-1 ring-white/20 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 wa-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
          </span>
          #1 Air & Water Purifier di Indonesia
        </div>

        {/* Main heading */}
        <h1
          id="hero-heading"
          className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          Udara Bersih &{" "}
          <span className="relative inline-block">
            <span className="text-accent-light">Air Sehat</span>
            <svg
              className="absolute -bottom-2 left-0 w-full"
              height="8"
              viewBox="0 0 300 8"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 6C50 2 100 0 150 3C200 6 250 7 299 4"
                stroke="#90e0ef"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>{" "}
          untuk Keluarga Anda
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-blue-100 sm:text-xl leading-relaxed">
          Teknologi purifikasi udara dan air terdepan dari Korea. Dipercaya lebih dari{" "}
          <strong className="font-semibold text-white">10 juta keluarga</strong> di seluruh dunia.
          Rasakan perbedaannya — udara segar dan air bersih setiap hari.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base px-8 py-4 shadow-xl hover:shadow-green-500/30"
            aria-label="Konsultasi gratis via WhatsApp"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Konsultasi Gratis via WhatsApp
          </a>
          <a
            href="#products"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/60 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-800 active:scale-95"
          >
            Lihat Produk
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>

        {/* Trust signals */}
        <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-blue-200">
          {[
            { icon: "✓", text: "Garansi 2 Tahun" },
            { icon: "✓", text: "Instalasi Gratis" },
            { icon: "✓", text: "Service Rutin Terjadwal" },
            { icon: "✓", text: "Cicilan 0%" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-1.5">
              <span className="text-green-400 font-bold">{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4 w-full max-w-3xl"
          aria-label="Statistik Coway Indonesia"
        >
          {[
            { value: "10M+", label: "Keluarga Puas", delay: "0ms" },
            { value: "50+", label: "Tahun Inovasi", delay: "100ms" },
            { value: "99.97%", label: "Efisiensi Filter", delay: "200ms" },
            { value: "30+", label: "Negara Hadir", delay: "300ms" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white/10 p-4 text-center backdrop-blur-sm ring-1 ring-white/20 opacity-0"
              style={{ animationDelay: stat.delay, animationFillMode: "forwards" }}
            >
              <p className="text-2xl font-extrabold text-white sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs font-medium text-blue-200 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg className="h-6 w-6 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
