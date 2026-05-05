import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { generateProductListSchema, generateFAQSchema } from "@/lib/seo";
import { SITE, KEYWORDS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Coway Indonesia | Air Purifier & Water Purifier Terbaik",
  description:
    "Coway Indonesia — solusi air purifier dan water purifier terbaik untuk keluarga Anda. Teknologi Korea terdepan, garansi resmi, cicilan 0%. Hubungi kami sekarang!",
  keywords: KEYWORDS,
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    title: "Coway Indonesia | Air Purifier & Water Purifier Terbaik",
    description:
      "Solusi udara bersih dan air sehat untuk keluarga Indonesia. Teknologi Korea terdepan dengan garansi resmi.",
    url: SITE.url,
    type: "website",
  },
};

export default function HomePage() {
  const productSchema = generateProductListSchema();
  const faqSchema = generateFAQSchema();

  return (
    <>
      {/* Page-level JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Navbar />

      <main id="main-content">
        {/* Skip to main content for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-brand-700 focus:shadow-lg focus:ring-2 focus:ring-brand-500"
        >
          Lewati navigasi
        </a>

        <Hero />
        <Products />
        <Benefits />
        <Testimonials />
        <FAQ />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
