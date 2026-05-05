export const SITE = {
  name: "Coway Indonesia",
  tagline: "Air & Water Purifier Terbaik di Indonesia",
  description:
    "Coway Indonesia — solusi terpercaya untuk udara bersih dan air sehat. Produk air purifier dan water purifier premium dengan teknologi Korea terdepan.",
  url: "https://coway-indonesia.vercel.app",
  phone: "6281379512488",
  email: "info@coway-indonesia.com",
  address: "Jakarta, Indonesia",
} as const;

export const WA_MESSAGE = encodeURIComponent(
  "Halo, saya tertarik dengan produk Coway. Bisa dibantu informasinya?"
);

export const WA_URL = `https://wa.me/${SITE.phone}?text=${WA_MESSAGE}`;

export const KEYWORDS = [
  "Coway Indonesia",
  "air purifier terbaik",
  "water purifier terbaik",
  "harga Coway",
  "Coway Jakarta",
  "purifier udara terbaik Indonesia",
  "air purifier Korea",
  "filter air terbaik",
  "mesin air minum terbaik",
  "Coway air purifier harga",
];

export const NAV_LINKS = [
  { label: "Produk", href: "#products" },
  { label: "Keunggulan", href: "#benefits" },
  { label: "Testimoni", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#contact" },
] as const;
