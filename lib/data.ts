import type { Product, Testimonial, FAQItem, Benefit, Stat } from "@/types";

export const products: Product[] = [
  {
    id: "ap-1516d",
    name: "Coway Air Purifier AP-1516D",
    category: "air-purifier",
    tagline: "Udara Bersih Tanpa Kompromi",
    description:
      "Teknologi 4-stage filtration dengan HEPA filter dan Plasmaster Ionizer membasmi 99.97% partikel berbahaya, bakteri, dan virus di udara ruangan Anda.",
    features: [
      "4-Stage Filtration System",
      "True HEPA Filter H13",
      "Plasmaster Ionizer",
      "Auto Mode & Sleep Mode",
      "Indikator Kualitas Udara Real-time",
      "Cocok untuk ruangan 30–40 m²",
    ],
    badge: "Terlaris",
    popular: true,
    imageUrl:
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80",
    imageAlt: "Coway Air Purifier AP-1516D - Pembersih Udara Terbaik",
  },
  {
    id: "ap-1019c",
    name: "Coway Air Purifier AP-1019C",
    category: "air-purifier",
    tagline: "Compact & Powerful",
    description:
      "Desain kompak namun bertenaga tinggi, cocok untuk kamar tidur dan ruang kerja. Dilengkapi dengan sensor PM2.5 dan tampilan kualitas udara berwarna.",
    features: [
      "3-Stage Filtration",
      "HEPA Filter",
      "PM2.5 Real-time Sensor",
      "Touch Control Panel",
      "Timer Function",
      "Cocok untuk ruangan 15–20 m²",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80",
    imageAlt: "Coway Air Purifier AP-1019C - Compact Air Purifier",
  },
  {
    id: "cp-07dp",
    name: "Coway Water Purifier CP-07DP",
    category: "water-purifier",
    tagline: "Air Minum Sehat Langsung dari Kran",
    description:
      "Sistem purifikasi air 6 tahap dengan RO Membrane menghasilkan air minum berkualitas tinggi, bebas kontaminan, logam berat, dan bakteri berbahaya.",
    features: [
      "6-Stage Purification",
      "RO Membrane Technology",
      "3 Temperatur Pilihan (Panas/Normal/Dingin)",
      "Self-Cleaning Stainless Nozzle",
      "Filter Change Alarm",
      "Kapasitas 3L/jam",
    ],
    badge: "Pilihan Keluarga",
    imageUrl:
      "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=600&q=80",
    imageAlt: "Coway Water Purifier CP-07DP - Purifikasi Air Terbaik",
  },
  {
    id: "cp-07rp",
    name: "Coway Water Purifier CP-07RP",
    category: "water-purifier",
    tagline: "Solusi Air Bersih Tanpa Tabung",
    description:
      "Water purifier tankless modern dengan teknologi Nano Trap Filter. Tidak perlu tabung penyimpanan, air segar langsung tersedia setiap saat.",
    features: [
      "Tankless Design",
      "Nano Trap Filter",
      "Hot & Cold Dispenser",
      "Smart Care System",
      "Indikator Filter",
      "Desain Premium Slim",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&q=80",
    imageAlt: "Coway Water Purifier CP-07RP - Tankless Water Purifier",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Budi Santoso",
    location: "Jakarta Selatan",
    rating: 5,
    text: "Sudah 2 tahun pakai Coway Air Purifier. Asma anak saya jauh berkurang! Kualitas udara di rumah benar-benar terasa berbeda. Sangat puas dengan investasi ini.",
    product: "AP-1516D Air Purifier",
    avatar: "BS",
  },
  {
    id: "t2",
    name: "Sari Dewi",
    location: "Tangerang Selatan",
    rating: 5,
    text: "Water purifier Coway mengubah hidup keluarga kami. Air minum jadi lebih segar, anak-anak mau minum air lebih banyak. Service tim Coway juga responsif banget!",
    product: "CP-07DP Water Purifier",
    avatar: "SD",
  },
  {
    id: "t3",
    name: "Ahmad Fauzi",
    location: "Bekasi",
    rating: 5,
    text: "Awalnya ragu, tapi setelah trial 30 hari langsung yakin beli. Air dari Coway benar-benar beda rasanya — lebih segar dan bersih. Recommended banget!",
    product: "CP-07RP Water Purifier",
    avatar: "AF",
  },
  {
    id: "t4",
    name: "Linda Kusuma",
    location: "Bogor",
    rating: 5,
    text: "Rumah dekat jalan raya, polusi parah. Sejak pasang Coway AP-1019C, sakit kepala berkurang drastis dan tidur jadi lebih nyenyak. Produk ini worth every penny!",
    product: "AP-1019C Air Purifier",
    avatar: "LK",
  },
  {
    id: "t5",
    name: "Rini Wulandari",
    location: "Depok",
    rating: 5,
    text: "Customer service Coway sangat helpful. Proses instalasi cepat dan teknisi profesional. Sudah rekomendasikan ke semua keluarga dan teman-teman saya.",
    product: "AP-1516D Air Purifier",
    avatar: "RW",
  },
  {
    id: "t6",
    name: "Hendra Wijaya",
    location: "Jakarta Barat",
    rating: 5,
    text: "Investasi terbaik untuk kesehatan keluarga. Filter di Coway memang mahal tapi worthed! Air putihnya enak banget, nggak perlu beli galon lagi. Hemat juga!",
    product: "CP-07DP Water Purifier",
    avatar: "HW",
  },
];

export const faqItems: FAQItem[] = [
  {
    id: "f1",
    question: "Apakah produk Coway tersedia di seluruh Indonesia?",
    answer:
      "Ya, Coway tersedia di seluruh Indonesia. Kami melayani pengiriman dan instalasi ke Jakarta, Bogor, Depok, Tangerang, Bekasi, Surabaya, Bandung, Medan, dan kota-kota besar lainnya. Hubungi kami untuk informasi ketersediaan di kota Anda.",
  },
  {
    id: "f2",
    question: "Berapa harga produk Coway Indonesia?",
    answer:
      "Harga produk Coway bervariasi tergantung seri dan spesifikasi. Air purifier mulai dari Rp 2.500.000 dan water purifier mulai dari Rp 3.500.000. Kami juga menawarkan program sewa (rental) yang terjangkau. Hubungi kami via WhatsApp untuk penawaran terbaik dan harga spesial.",
  },
  {
    id: "f3",
    question: "Apakah ada garansi untuk produk Coway?",
    answer:
      "Ya! Semua produk Coway dilengkapi garansi resmi. Air purifier mendapat garansi unit 2 tahun dan garansi filter 1 tahun. Water purifier mendapat garansi unit 2 tahun dengan dukungan after-sales service dari tim teknisi terlatih kami.",
  },
  {
    id: "f4",
    question: "Seberapa sering filter harus diganti?",
    answer:
      "Frekuensi penggantian filter tergantung pada kualitas udara/air dan intensitas penggunaan. Umumnya pre-filter diganti setiap 1-2 bulan, HEPA/Carbon filter setiap 6-12 bulan, dan RO membrane setiap 1-2 tahun. Produk Coway dilengkapi indikator penggantian filter otomatis.",
  },
  {
    id: "f5",
    question: "Apakah ada program cicilan atau sewa untuk produk Coway?",
    answer:
      "Ya, kami menyediakan program pembelian cicilan 0% dan program sewa (rental) bulanan yang sangat terjangkau. Program rental mencakup perawatan gratis, penggantian filter, dan layanan teknisi. Hubungi kami untuk detail program terbaik sesuai kebutuhan Anda.",
  },
  {
    id: "f6",
    question: "Bagaimana proses instalasi produk Coway?",
    answer:
      "Instalasi dilakukan oleh teknisi profesional terlatih Coway. Setelah pembelian dikonfirmasi, tim kami akan menghubungi Anda untuk menjadwalkan kunjungan instalasi dalam 1-3 hari kerja. Instalasi biasanya memakan waktu 30-60 menit dan disertai demo penggunaan produk.",
  },
];

export const benefits: Benefit[] = [
  {
    id: "b1",
    icon: "shield",
    title: "Teknologi Korea Terdepan",
    description:
      "Didukung riset dan inovasi lebih dari 50 tahun dari Korea, Coway menghadirkan teknologi purifikasi terbaik di kelasnya.",
  },
  {
    id: "b2",
    icon: "award",
    title: "#1 Air Purifier di Korea",
    description:
      "Telah menjadi merek nomor 1 di Korea selama 10 tahun berturut-turut dan dipercaya lebih dari 10 juta keluarga di seluruh dunia.",
  },
  {
    id: "b3",
    icon: "leaf",
    title: "Ramah Lingkungan",
    description:
      "Kurangi limbah plastik dari air minum kemasan. Satu unit Coway menggantikan ribuan botol plastik setiap tahunnya.",
  },
  {
    id: "b4",
    icon: "headset",
    title: "After-Sales Service Terpercaya",
    description:
      "Tim teknisi terlatih siap membantu Anda 7 hari seminggu. Perawatan rutin dan penggantian filter ditangani oleh para profesional.",
  },
  {
    id: "b5",
    icon: "cpu",
    title: "Smart IoT Connectivity",
    description:
      "Pantau dan kendalikan produk Coway dari mana saja melalui aplikasi smartphone. Monitor kualitas udara dan air secara real-time.",
  },
  {
    id: "b6",
    icon: "percent",
    title: "Cicilan 0% & Program Rental",
    description:
      "Dapatkan udara dan air bersih tanpa harus mengorbankan anggaran. Tersedia program cicilan 0% dan sewa bulanan yang fleksibel.",
  },
];

export const stats: Stat[] = [
  { value: "10 Juta+", label: "Keluarga Terlayani" },
  { value: "50+", label: "Tahun Pengalaman" },
  { value: "99.97%", label: "Efisiensi Filter Partikel" },
  { value: "30+", label: "Negara Jangkauan" },
];
