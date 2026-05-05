"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { products } from "@/lib/data";
import { WA_URL } from "@/lib/constants";
import type { Product } from "@/types";

const CATEGORY_LABELS: Record<Product["category"], string> = {
  "air-purifier": "Air Purifier",
  "water-purifier": "Water Purifier",
  bidet: "Bidet",
  mattress: "Mattress",
};

const CATEGORIES = [
  { value: "all", label: "Semua Produk" },
  { value: "air-purifier", label: "Air Purifier" },
  { value: "water-purifier", label: "Water Purifier" },
] as const;

type CategoryFilter = (typeof CATEGORIES)[number]["value"];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const sectionRef = useRef<HTMLElement>(null);

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-8");
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll("[data-animate]");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [filteredProducts]);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="bg-gray-50 py-20 sm:py-28"
      aria-labelledby="products-heading"
    >
      <div className="container-section">
        {/* Header */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-dark">
            Produk Unggulan
          </p>
          <h2 id="products-heading" className="section-title mt-2">
            Pilih Solusi Terbaik untuk{" "}
            <span className="text-gradient">Keluarga Anda</span>
          </h2>
          <p className="section-subtitle mx-auto max-w-2xl">
            Dari air purifier canggih hingga water purifier premium — setiap produk Coway
            dirancang untuk menghadirkan kehidupan yang lebih sehat setiap harinya.
          </p>
        </div>

        {/* Category filter */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Filter kategori produk"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              role="tab"
              aria-selected={activeCategory === cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${
                activeCategory === cat.value
                  ? "bg-brand-700 text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 ring-1 ring-gray-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 max-w-5xl mx-auto">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <p className="text-gray-600 mb-4">
            Tidak yakin produk mana yang tepat? Konsultasikan dengan ahli kami secara gratis.
          </p>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base px-8 py-4"
            aria-label="Konsultasi produk via WhatsApp"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Konsultasi Gratis Sekarang
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <article
      data-animate
      className="relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-gray-100 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 opacity-0 translate-y-8"
      style={{ transitionDelay: `${index * 100}ms` }}
      aria-labelledby={`product-${product.id}-name`}
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute left-4 top-4 z-10">
          <span className="inline-flex items-center rounded-full bg-brand-700 px-3 py-1 text-xs font-bold text-white shadow">
            {product.badge}
          </span>
        </div>
      )}
      {product.popular && !product.badge && (
        <div className="absolute right-4 top-4 z-10">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white shadow">
            ★ Populer
          </span>
        </div>
      )}
      {product.popular && product.badge && (
        <div className="absolute right-4 top-4 z-10">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white shadow">
            ★ Populer
          </span>
        </div>
      )}

      {/* Image */}
      <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <Image
          src={product.imageUrl}
          alt={product.imageAlt}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        <div className="absolute bottom-3 left-3">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-gray-700 backdrop-blur-sm">
            {CATEGORY_LABELS[product.category]}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-semibold text-accent-dark">{product.tagline}</p>
        <h3
          id={`product-${product.id}-name`}
          className="mt-1 text-xl font-bold text-gray-900"
        >
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-gray-600 leading-relaxed">{product.description}</p>

        {/* Features */}
        <ul className="mt-4 space-y-1.5" aria-label={`Fitur ${product.name}`}>
          {product.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
              <svg
                className="mt-0.5 h-4 w-4 shrink-0 text-green-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp flex-1 text-sm py-2.5"
            aria-label={`Tanya harga ${product.name} via WhatsApp`}
          >
            <WhatsAppIcon className="h-4 w-4" />
            Tanya Harga
          </a>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex-1 text-sm py-2.5"
            aria-label={`Coba gratis ${product.name}`}
          >
            Coba Gratis
          </a>
        </div>
      </div>
    </article>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
