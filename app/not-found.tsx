import type { Metadata } from "next";
import Link from "next/link";
import { WA_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan | Coway Indonesia",
  description: "Halaman yang Anda cari tidak ditemukan.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-hero px-4 text-center">
      <div className="max-w-md">
        <p className="text-8xl font-extrabold text-white/20">404</p>
        <h1 className="mt-4 text-3xl font-bold text-white">Halaman Tidak Ditemukan</h1>
        <p className="mt-3 text-blue-200">
          Halaman yang Anda cari tidak tersedia. Mungkin sudah dipindahkan atau URL salah.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="btn-primary bg-white text-brand-700 hover:bg-blue-50"
          >
            Kembali ke Beranda
          </Link>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            Hubungi Kami
          </a>
        </div>
      </div>
    </div>
  );
}
