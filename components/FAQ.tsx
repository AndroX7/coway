"use client";

import { useState } from "react";
import { faqItems } from "@/lib/data";
import { WA_URL } from "@/lib/constants";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white py-20 sm:py-28" aria-labelledby="faq-heading">
      <div className="container-section">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-dark">
              Pertanyaan Umum
            </p>
            <h2 id="faq-heading" className="section-title mt-2">
              Ada yang Ingin Anda{" "}
              <span className="text-gradient">Ketahui?</span>
            </h2>
            <p className="section-subtitle mx-auto max-w-xl">
              Temukan jawaban atas pertanyaan yang paling sering ditanyakan tentang produk
              dan layanan Coway Indonesia.
            </p>
          </div>

          {/* FAQ list */}
          <div className="mt-12 space-y-3" role="list">
            {faqItems.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-xl ring-1 ring-gray-200 transition-all duration-200 hover:ring-brand-200"
                  role="listitem"
                >
                  <button
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-500"
                  >
                    <span className="font-semibold text-gray-900 leading-snug">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                        isOpen ? "bg-brand-700 text-white rotate-45" : "bg-gray-100 text-gray-500"
                      }`}
                      aria-hidden="true"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                      </svg>
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-hidden={!isOpen}
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="border-t border-gray-100 bg-gray-50/50 px-6 py-4">
                      <p className="text-sm leading-relaxed text-gray-600">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Still have questions */}
          <div className="mt-10 rounded-2xl bg-gradient-to-r from-brand-50 to-accent-light/20 p-6 text-center ring-1 ring-brand-100">
            <p className="font-semibold text-gray-900">Masih ada pertanyaan lain?</p>
            <p className="mt-1 text-sm text-gray-600">
              Tim kami siap membantu Anda menemukan produk yang tepat.
            </p>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-4 text-sm px-6 py-2.5"
              aria-label="Tanya langsung via WhatsApp"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Tanya Langsung via WhatsApp
            </a>
          </div>
        </div>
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
