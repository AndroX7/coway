import { SITE, KEYWORDS } from "./constants";
import { products, faqItems } from "./data";

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/logo.png`,
    description: SITE.description,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${SITE.phone}`,
      contactType: "customer service",
      areaServed: "ID",
      availableLanguage: "Indonesian",
    },
    sameAs: [
      "https://www.instagram.com/coway_indonesia",
      "https://www.facebook.com/CowayIndonesia",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "ID",
      addressLocality: "Jakarta",
    },
  };
}

export function generateProductListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Produk Coway Indonesia",
    description: "Daftar produk air purifier dan water purifier Coway terbaik",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: product.imageUrl,
        brand: {
          "@type": "Brand",
          name: "Coway",
        },
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceCurrency: "IDR",
          seller: {
            "@type": "Organization",
            name: SITE.name,
          },
        },
      },
    })),
  };
}

export function generateFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export const defaultMetadata = {
  title: {
    default: `${SITE.name} | Air & Water Purifier Terbaik`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: KEYWORDS,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  metadataBase: new URL(SITE.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website" as const,
    locale: "id_ID",
    url: SITE.url,
    title: `${SITE.name} | Air & Water Purifier Terbaik di Indonesia`,
    description: SITE.description,
    siteName: SITE.name,
    images: [
      {
        url: `${SITE.url}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: `${SITE.name} - Air & Water Purifier Terbaik`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: `${SITE.name} | Air & Water Purifier Terbaik`,
    description: SITE.description,
    images: [`${SITE.url}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large" as const,
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-site-verification-token",
  },
};
