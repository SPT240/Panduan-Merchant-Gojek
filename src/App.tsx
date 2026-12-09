import { useState, type ReactNode } from "react";

type IconName =
  | "arrow"
  | "bag"
  | "chart"
  | "check"
  | "chevron"
  | "clock"
  | "menu"
  | "phone"
  | "receipt"
  | "store"
  | "x";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    bag: (
      <>
        <path d="M6 8h12l1 12H5L6 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    chart: (
      <>
        <path d="M4 19V9" />
        <path d="M10 19V5" />
        <path d="M16 19v-7" />
        <path d="M22 19H2" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </>
    ),
    phone: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="3" />
        <path d="M10 5h4M11 18h2" />
      </>
    ),
    receipt: (
      <>
        <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
        <path d="M9 8h6M9 12h5" />
      </>
    ),
    store: (
      <>
        <path d="M4 10v10h16V10" />
        <path d="M3 10 5 4h14l2 6" />
        <path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
        <path d="M9 20v-5h6v5" />
      </>
    ),
    x: (
      <>
        <path d="m6 6 12 12" />
        <path d="m18 6-12 12" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const steps = [
  {
    number: "01",
    icon: "store" as IconName,
    title: "Daftarkan usahamu",
    description:
      "Unduh aplikasi GoBiz, isi data pemilik dan usaha, lalu unggah dokumen yang diminta.",
    note: "Siapkan KTP, rekening bank, dan data usaha.",
  },
  {
    number: "02",
    icon: "phone" as IconName,
    title: "Atur profil & menu",
    description:
      "Lengkapi jam operasional, alamat, foto, nama menu, harga, dan ketersediaan produk.",
    note: "Gunakan foto terang dan nama menu yang jelas.",
  },
  {
    number: "03",
    icon: "receipt" as IconName,
    title: "Terima pesanan",
    description:
      "Saat notifikasi masuk, periksa detail pesanan, terima, lalu segera siapkan produk.",
    note: "Pastikan volume notifikasi selalu aktif.",
  },
  {
    number: "04",
    icon: "chart" as IconName,
    title: "Pantau pendapatan",
    description:
      "Lihat riwayat transaksi, pencairan dana, dan performa penjualan langsung di aplikasi.",
    note: "Evaluasi menu terlaris secara rutin.",
  },
];

const faqs = [
  {
    question: "Apa itu GoBiz?",
    answer:
      "GoBiz adalah aplikasi untuk mitra usaha Gojek yang membantu mengelola pesanan GoFood, menu, pembayaran, promosi, dan laporan usaha dari satu tempat.",
  },
  {
    question: "Apakah mendaftar merchant harus memiliki restoran besar?",
    answer:
      "Tidak. Berbagai skala usaha dapat mendaftar, termasuk usaha rumahan dan UMKM, selama memenuhi dokumen serta ketentuan pendaftaran yang berlaku.",
  },
  {
    question: "Bagaimana jika stok salah satu menu habis?",
    answer:
      "Buka daftar menu di GoBiz, pilih produk terkait, lalu ubah statusnya menjadi tidak tersedia agar pelanggan tidak dapat memesannya untuk sementara.",
  },
  {
    question: "Kapan dana hasil penjualan masuk?",
    answer:
      "Jadwal pencairan mengikuti metode dan ketentuan yang aktif pada akun merchant. Detail transaksi dan status pencairan dapat dilihat di menu laporan GoBiz.",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f7f8f2] text-[#17241d]">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-[#f7f8f2]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#beranda" className="flex items-center gap-3" aria-label="Beranda MitraTumbuh">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#087c43] text-white">
              <Icon name="store" className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-lg font-extrabold leading-none tracking-[-0.04em]">
                MitraTumbuh
              </span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.22em] text-[#6f7d75]">
                Panduan merchant
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-semibold lg:flex">
            <a className="nav-link" href="#manfaat">
              Manfaat
            </a>
            <a className="nav-link" href="#langkah">
              Cara menggunakan
            </a>
            <a className="nav-link" href="#tips">
              Tips
            </a>
            <a className="nav-link" href="#faq">
              FAQ
            </a>
          </div>

          <a
            href="#langkah"
            className="hidden items-center gap-2 rounded-full bg-[#17241d] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#087c43] lg:flex"
          >
            Mulai belajar
            <Icon name="arrow" className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-11 w-11 place-items-center rounded-full border border-black/10 lg:hidden"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-black/5 bg-[#f7f8f2] px-5 py-5 lg:hidden">
            <div className="flex flex-col gap-1 font-semibold">
              {[
                ["Manfaat", "#manfaat"],
                ["Cara menggunakan", "#langkah"],
                ["Tips", "#tips"],
                ["FAQ", "#faq"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  className="rounded-xl px-4 py-3 hover:bg-white"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section id="beranda" className="relative pt-32 lg:pt-40">
        <div className="hero-glow" />
        <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-24 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:px-8 lg:pb-32">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#087c43]/20 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#087c43]">
              <span className="h-2 w-2 rounded-full bg-[#22c874]" />
              Panduan mudah untuk UMKM
            </div>
            <h1 className="max-w-3xl text-[clamp(3.25rem,7vw,6.6rem)] font-black leading-[0.92] tracking-[-0.065em]">
              Kelola usaha,{" "}
              <span className="relative inline-block text-[#087c43]">
                makin mudah.
                <svg
                  className="absolute -bottom-2 left-1 w-[96%] text-[#b8e157]"
                  viewBox="0 0 420 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 14C104 4 292 2 417 7"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[#617067]">
              Pelajari cara menggunakan aplikasi GoBiz untuk menerima pesanan, mengatur menu, dan
              memantau perkembangan usaha dalam satu genggaman.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#langkah" className="primary-button">
                Pelajari langkahnya
                <Icon name="arrow" className="h-5 w-5" />
              </a>
              <a href="#simulasi" className="secondary-button">
                <Icon name="phone" className="h-5 w-5" />
                Lihat simulasi
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-[#516159]">
              {["Praktis dipahami", "Cocok untuk pemula", "Panduan bertahap"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#dff1d0] text-[#087c43]">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">
            <div className="absolute -left-5 top-20 h-28 w-28 rounded-full bg-[#b8e157] blur-[1px]" />
            <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full border-[42px] border-[#dff1d0]" />
            <div className="relative ml-auto w-[83%] rounded-[2.5rem] bg-[#087c43] p-5 shadow-[0_35px_80px_rgba(7,72,42,.2)] sm:p-8">
              <div className="rounded-[1.8rem] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#87938c]">Ringkasan hari ini</p>
                    <p className="mt-1 font-extrabold">Warung Nusantara</p>
                  </div>
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-[#e6f6dc] text-[#087c43]">
                    <Icon name="store" />
                  </div>
                </div>
                <div className="mt-6 rounded-2xl bg-[#17241d] p-5 text-white">
                  <p className="text-xs text-white/60">Total penjualan</p>
                  <div className="mt-2 flex items-end justify-between gap-3">
                    <p className="text-2xl font-black tracking-tight sm:text-3xl">Rp1.248.000</p>
                    <span className="rounded-full bg-[#b8e157] px-2.5 py-1 text-xs font-bold text-[#17241d]">
                      +18%
                    </span>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#f2f4ed] p-4">
                    <Icon name="bag" className="h-5 w-5 text-[#087c43]" />
                    <p className="mt-4 text-2xl font-black">24</p>
                    <p className="text-xs text-[#758078]">Pesanan</p>
                  </div>
                  <div className="rounded-2xl bg-[#f2f4ed] p-4">
                    <Icon name="clock" className="h-5 w-5 text-[#087c43]" />
                    <p className="mt-4 text-2xl font-black">12 mnt</p>
                    <p className="text-xs text-[#758078]">Waktu rata-rata</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#e7ebe4] p-3.5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#fff1ca] text-[#9b6600]">
                    <Icon name="receipt" className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold">Pesanan baru #A-128</p>
                    <p className="truncate text-[11px] text-[#7a867f]">2 Nasi Ayam · 1 Es Teh</p>
                  </div>
                  <span className="rounded-full bg-[#087c43] px-3 py-1.5 text-[10px] font-bold text-white">
                    Terima
                  </span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-7 left-0 rounded-2xl bg-[#fff5d6] p-4 shadow-xl shadow-black/5 sm:left-3">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#ffcf4b]">
                  <Icon name="chart" />
                </span>
                <div>
                  <p className="text-[11px] text-[#7d765f]">Performa tokomu</p>
                  <p className="text-sm font-extrabold">Terus meningkat!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="manfaat" className="bg-[#17241d] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow text-[#b8e157]">Kenapa GoBiz?</p>
              <h2 className="section-title mt-4 max-w-md text-white">
                Satu aplikasi, banyak kemudahan.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-white/60 lg:justify-self-end">
              Dari pesanan pertama hingga laporan penjualan, semua fitur penting tersedia untuk
              membantu operasional usaha jadi lebih rapi dan efisien.
            </p>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-3">
            {[
              {
                icon: "bag" as IconName,
                title: "Pesanan terorganisir",
                text: "Terima dan kelola pesanan pelanggan secara real-time tanpa pencatatan manual.",
              },
              {
                icon: "receipt" as IconName,
                title: "Menu mudah diatur",
                text: "Ubah harga, stok, foto, dan ketersediaan produk kapan saja langsung dari aplikasi.",
              },
              {
                icon: "chart" as IconName,
                title: "Usaha lebih terukur",
                text: "Pantau transaksi dan performa penjualan untuk mengambil keputusan yang lebih baik.",
              },
            ].map((benefit) => (
              <article
                key={benefit.title}
                className="group bg-[#17241d] p-8 transition hover:bg-[#1d3025] lg:p-10"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#b8e157] text-[#17241d] transition group-hover:-rotate-3 group-hover:scale-105">
                  <Icon name={benefit.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-8 text-xl font-extrabold">{benefit.title}</h3>
                <p className="mt-3 leading-7 text-white/55">{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="langkah" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Mulai dari sini</p>
            <h2 className="section-title mt-4">Empat langkah menjadi merchant siap jualan.</h2>
            <p className="mt-5 text-lg leading-8 text-[#66746c]">
              Ikuti prosesnya secara berurutan agar tokomu cepat siap menerima pesanan.
            </p>
          </div>
          <div className="relative mt-16 overflow-hidden rounded-[2.5rem] bg-[#17241d] text-white">
            <div className="grid lg:grid-cols-[.9fr_1.1fr]">
              <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
                <div className="mb-6 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#b8e157] text-[#17241d]">
                    <Icon name="phone" className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#b8e157]">
                    Video panduan
                  </span>
                </div>
                <h3 className="max-w-lg text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl">
                  Lihat langsung cara menggunakan merchant Gojek.
                </h3>
                <p className="mt-5 max-w-lg leading-7 text-white/60">
                  Video ini memperlihatkan rangkaian langkah penggunaan secara langsung. Tonton
                  hingga selesai, lalu gunakan empat ringkasan di bawah sebagai pengingat.
                </p>
                <div className="mt-8 flex flex-wrap gap-3 text-xs font-bold">
                  <span className="rounded-full border border-white/15 px-4 py-2.5">
                    Durasi 2 menit
                  </span>
                  <span className="rounded-full border border-white/15 px-4 py-2.5">
                    Panduan langkah demi langkah
                  </span>
                </div>
              </div>
              <div className="relative flex min-h-[560px] items-center justify-center overflow-hidden bg-[#087c43] p-8">
                <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[48px] border-[#b8e157]/20" />
                <div className="absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-[#b8e157]/20" />
                <div className="relative w-full max-w-[270px] overflow-hidden rounded-[2rem] border-[6px] border-[#0d1812] bg-black shadow-[0_28px_70px_rgba(0,0,0,.35)]">
                  <video
                    className="aspect-[9/20] w-full bg-black object-contain"
                    controls
                    playsInline
                    preload="metadata"
                    poster="/panduan-langkah-poster.jpg"
                    aria-label="Video panduan langkah menggunakan merchant Gojek"
                  >
                    <source src="/panduan-langkah-merchant.mp4" type="video/mp4" />
                    Browser Anda tidak mendukung pemutar video.
                  </video>
                </div>
              </div>
            </div>
          </div>
          <div className="relative mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            <div className="absolute left-[10%] right-[10%] top-12 hidden border-t-2 border-dashed border-[#cbd4c7] lg:block" />
            {steps.map((step) => (
              <article
                key={step.number}
                className="step-card relative rounded-3xl border border-[#dfe5dc] bg-white p-6"
              >
                <div className="relative z-10 flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e5f5da] text-[#087c43]">
                    <Icon name={step.icon} className="h-6 w-6" />
                  </span>
                  <span className="text-4xl font-black tracking-[-0.05em] text-[#e1e6de]">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-extrabold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#69766f]">{step.description}</p>
                <div className="mt-6 border-t border-[#edf0eb] pt-5 text-xs font-semibold leading-5 text-[#4a5a51]">
                  <span className="mr-2 text-[#087c43]">Tips:</span>
                  {step.note}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="simulasi" className="px-5 pb-24 lg:px-8 lg:pb-32">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#e7f2dd] lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p className="eyebrow">Simulasi pesanan</p>
            <h2 className="section-title mt-4">Saat pesanan masuk, jangan panik.</h2>
            <p className="mt-5 max-w-xl leading-7 text-[#627068]">
              Periksa nama menu dan catatan pelanggan, tekan tombol terima, lalu siapkan pesanan
              sesuai estimasi waktu.
            </p>
            <ol className="mt-8 space-y-4">
              {[
                "Pastikan detail dan stok menu tersedia",
                "Tekan “Terima pesanan” sebelum waktu habis",
                "Siapkan, kemas, lalu serahkan kepada driver",
              ].map((item, index) => (
                <li key={item} className="flex items-center gap-4 font-semibold">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#087c43] text-xs font-black text-white">
                    {index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
          <div className="relative flex min-h-[500px] items-end justify-center bg-[#087c43] px-6 pt-14">
            <div className="absolute left-10 top-10 h-20 w-20 rounded-full border-2 border-[#b8e157]/40" />
            <div className="absolute right-12 top-24 h-5 w-5 rounded-full bg-[#b8e157]" />
            <div className="phone-shell relative w-full max-w-[320px] rounded-t-[2.8rem] border-[8px] border-b-0 border-[#17241d] bg-[#f8f9f5] px-5 pb-8 pt-4 shadow-2xl">
              <div className="mx-auto h-5 w-24 rounded-full bg-[#17241d]" />
              <div className="mt-7 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-[#7b867f]">Pesanan baru</p>
                  <p className="font-black">#GF-2048</p>
                </div>
                <span className="rounded-full bg-[#fff0c2] px-2.5 py-1 text-[10px] font-bold">
                  08:42
                </span>
              </div>
              <div className="my-5 h-px bg-[#e4e8e1]" />
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#e5f5da] text-sm font-black">
                    2x
                  </span>
                  <div>
                    <p className="text-sm font-bold">Nasi Ayam Sambal</p>
                    <p className="text-[10px] text-[#7a857e]">Level pedas: sedang</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#e5f5da] text-sm font-black">
                    1x
                  </span>
                  <div>
                    <p className="text-sm font-bold">Es Teh Manis</p>
                    <p className="text-[10px] text-[#7a857e]">Sedikit es</p>
                  </div>
                </div>
              </div>
              <div className="my-5 h-px bg-[#e4e8e1]" />
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#7a857e]">Total</span>
                <span className="font-black">Rp52.000</span>
              </div>
              <button className="mt-6 w-full rounded-xl bg-[#087c43] py-3.5 text-sm font-bold text-white">
                Terima pesanan
              </button>
              <button className="mt-2 w-full py-2 text-xs font-bold text-[#6e7a73]">
                Tolak pesanan
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="tips" className="border-y border-[#dfe5dc] bg-white py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
          <div>
            <p className="eyebrow">Tips merchant</p>
            <h2 className="section-title mt-4">Biar pelanggan datang lagi.</h2>
            <p className="mt-5 max-w-md leading-7 text-[#68756e]">
              Kebiasaan sederhana bisa membuat operasional lebih lancar dan pengalaman pelanggan
              jadi lebih baik.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [
                "01",
                "Perbarui stok",
                "Nonaktifkan menu yang habis agar tidak mengecewakan pelanggan.",
              ],
              [
                "02",
                "Respons dengan cepat",
                "Segera terima pesanan dan siapkan sesuai waktu yang ditentukan.",
              ],
              ["03", "Jaga kualitas", "Gunakan kemasan aman, bersih, dan cocok untuk perjalanan."],
              [
                "04",
                "Cek laporan",
                "Amati menu favorit dan waktu ramai untuk menyusun strategi jualan.",
              ],
            ].map(([number, title, text]) => (
              <article key={number} className="rounded-2xl bg-[#f3f5ef] p-6">
                <span className="text-xs font-black text-[#087c43]">{number}</span>
                <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#68756e]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.7fr_1.3fr] lg:px-8">
          <div>
            <p className="eyebrow">Pertanyaan umum</p>
            <h2 className="section-title mt-4">Masih bingung?</h2>
            <p className="mt-5 leading-7 text-[#68756e]">
              Temukan jawaban singkat seputar penggunaan GoBiz untuk merchant.
            </p>
          </div>
          <div className="border-t border-[#ced6cc]">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={faq.question} className="border-b border-[#ced6cc]">
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-5 py-6 text-left text-lg font-extrabold"
                    aria-expanded={isOpen}
                  >
                    {faq.question}
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#cbd3c9] transition ${isOpen ? "rotate-90 bg-[#087c43] text-white" : ""}`}
                    >
                      <Icon name="chevron" className="h-4 w-4" />
                    </span>
                  </button>
                  <div className={`faq-answer ${isOpen ? "faq-answer-open" : ""}`}>
                    <p className="max-w-2xl pb-6 leading-7 text-[#68756e]">{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 pb-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-[2.5rem] bg-[#b8e157] px-8 py-12 text-center lg:flex-row lg:px-14 lg:py-14 lg:text-left">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.14em] text-[#315329]">
              Siap mulai?
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-black tracking-[-0.04em] sm:text-4xl">
              Ubah setiap pesanan jadi peluang untuk tumbuh.
            </h2>
          </div>
          <a
            href="#langkah"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#17241d] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1"
          >
            Pelajari sekarang
            <Icon name="arrow" className="h-5 w-5" />
          </a>
        </div>
      </section>

      <footer className="px-5 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-[#dce2d9] pt-8 text-sm text-[#69766f] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 font-extrabold text-[#17241d]">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#087c43] text-white">
              <Icon name="store" className="h-4 w-4" />
            </span>
            MitraTumbuh
          </div>
          <p>Materi edukasi untuk tugas sekolah · Bukan situs resmi Gojek</p>
          <a href="#beranda" className="font-bold text-[#087c43]">
            Kembali ke atas ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
