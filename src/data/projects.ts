// ============================================================
//  SEMUA DATA PORTOFOLIO ADA DI FILE INI.
//  Cukup edit file ini untuk mengganti teks, gambar, dan tautan.
//
//  Aturan singkat:
//  - Tulis "" (string kosong) kalau data belum ada.
//    Website akan menampilkan "Belum diisi".
//  - Tanda `placeholder: true` memunculkan label
//    "Data contoh" di kartu proyek. Ganti ke false setelah
//    judul, deskripsi, dan gambar sudah asli.
//  - Gambar ada di folder `public/images/`.
//    Contoh path: "images/undangan-isra-miraj.jpg"
// ============================================================

export type ProjectLink = {
  label: string
  /** Tulis "" kalau tautan belum ada. */
  url: string
  kind: 'demo' | 'repo' | 'dokumen'
}

export type Project = {
  id: string
  title: string
  summary: string
  /** Satu paragraf = satu item array. */
  description: string[]
  image: string
  imageAlt: string
  /** true = masih memakai gambar/teks contoh. */
  placeholder: boolean
  tags: string[]
  links: ProjectLink[]
}

export type Category = {
  id: string
  title: string
  description: string
  projects: Project[]
}

// ------------------------------------------------------------
//  PROFIL
// ------------------------------------------------------------
export const profile = {
  name: 'Anwar Ibrahim',
  role: 'Pembuat undangan digital, website, dan aplikasi sederhana',
  greeting: 'Halo, saya',
  birthplace: 'Garut',
  birthDate: '18 September 2004',
  intro:
    'Saya Anwar Ibrahim, asal Garut, lahir 18 September 2004. Saya membuat undangan digital, website, dan aplikasi untuk kebutuhan sehari-hari. Mulai dari acara keagamaan, proyek kampus, kegiatan pesantren, sampai toko dan kasir.',
  about:
    'Halaman ini adalah satu tempat untuk melihat semua proyek yang sudah saya kerjakan. Pilih kartu proyek untuk membaca penjelasan lengkap dan membuka tautannya.',
  /** Isi sesuai data asli. "" = belum diisi. */
  contact: {
    email: 'ibrahimeri.127@gmail.com',
    whatsapp: '085864949665',
    github: 'https://github.com/AnwarIb17',
  },
}

// ------------------------------------------------------------
//  KATEGORI & PROYEK
// ------------------------------------------------------------
export const categories: Category[] = [
  {
    id: 'undangan-digital',
    title: 'Undangan Digital',
    description:
      'Undangan online untuk acara keagamaan dan keluarga, bisa dibuka lewat tautan di HP.',
    projects: [
      {
        id: 'undangan-isra-miraj-tajalliddin',
        title: "Undangan Isra Mi'raj Nabi Muhammad SAW 1448 H — Pondok Pesantren Tajalliddin",
        summary:
          "Undangan online Isra Mi'raj 1448 H untuk Pondok Pesantren Tajalliddin, Sukarasa, Samarang, Garut. Tamu membuka undangan lewat tautan di HP.",
        description: [
          "Undangan digital untuk kegiatan Isra Mi'raj Nabi Muhammad SAW 1448 H di Pondok Pesantren Tajalliddin, Sukarasa, Samarang, Garut. Acara berlangsung Sabtu–Ahad, 2–3 Januari 2027.",
          'Tamu membuka undangan lewat tautan di HP. Di dalamnya ada penghitung waktu mundur, rangkaian acara (Istighosah bersama Ustadz Ahmad Subarnas, Tabligh Akbar bersama Ustadz KH. Ucu Najmudin, M.Pd., C.Ht., CH., dan hiburan NGAWANG), peta lokasi, informasi infaq beserta konfirmasi transfer, galeri foto kegiatan, dan musik pengiring.',
        ],
        image: 'images/undangan-isra-miraj.jpg',
        imageAlt: "Tampilan sampul undangan Isra Mi'raj 1448 H Pondok Pesantren Tajalliddin",
        placeholder: false,
        tags: ['Undangan digital', 'Acara keagamaan', 'Pondok pesantren'],
        links: [
          {
            label: 'Buka Undangan',
            url: 'https://isra-miraj-1448h-ponpes-tajalliddin-vugtzp-preview.freebuff.site',
            kind: 'demo',
          },
          { label: 'Repositori', url: '', kind: 'repo' },
        ],
      },
    ],
  },
  {
    id: 'proyek-kampus',
    title: 'Website Proyek Kampus',
    description: 'Website yang dibuat untuk tugas, organisasi, atau kegiatan di kampus.',
    projects: [
      {
        id: 'proyek-kampus-1',
        title: 'Proyek Kampus (belum diisi)',
        summary: 'Data proyek kampus belum diisi.',
        description: [
          'Belum ada data proyek kampus yang bisa ditampilkan. Isi judul, penjelasan, gambar, dan tautan di src/data/projects.ts setelah datanya tersedia.',
        ],
        image: 'images/proyek-kampus.svg',
        imageAlt: 'Gambar placeholder proyek kampus',
        placeholder: true,
        tags: ['Website', 'Kampus'],
        links: [
          { label: 'Demo', url: '', kind: 'demo' },
          { label: 'Repositori', url: '', kind: 'repo' },
        ],
      },
    ],
  },
  {
    id: 'proyek-pondok',
    title: 'Proyek Pondok Pesantren',
    description: 'Proyek digital untuk kegiatan pondok, santri, dan acara pesantren.',
    projects: [
      {
        id: 'proyek-pondok-1',
        title: 'Proyek Pondok (belum diisi)',
        summary: 'Data proyek pondok belum diisi.',
        description: [
          'Belum ada data proyek pondok lain yang bisa ditampilkan. Undangan Isra Mi\'raj Tajalliddin ada di kategori Undangan Digital. Isi judul, penjelasan, gambar, dan tautan proyek pondok di src/data/projects.ts setelah datanya tersedia.',
        ],
        image: 'images/proyek-pondok.svg',
        imageAlt: 'Gambar placeholder proyek pondok pesantren',
        placeholder: true,
        tags: ['Pesantren', 'Website'],
        links: [
          { label: 'Demo', url: '', kind: 'demo' },
          { label: 'Repositori', url: '', kind: 'repo' },
        ],
      },
    ],
  },
  {
    id: 'kasir-toko',
    title: 'Aplikasi Kasir & Toko',
    description:
      'Aplikasi untuk mencatat transaksi, produk, dan kebutuhan operasional toko.',
    projects: [
      {
        id: 'away-fotocopy',
        title: 'Away Fotocopy — Toko ATK & Fotocopy',
        summary:
          'Aplikasi toko ATK & fotocopy: kasir, stok, barcode, kategori, pelanggan, utang, laporan, dan alur kas.',
        description: [
          'Aplikasi toko untuk Away Fotocopy, usaha ATK dan fotocopy. Fiturnya antara lain kasir, stok barang, barcode, kategori, pelanggan, utang, laporan, dan alur kas.',
          'Data tersimpan otomatis di server dan di perangkat. Aplikasi tetap bisa dipakai saat internet putus, dan bisa dipasang di layar utama HP seperti aplikasi biasa.',
          'Untuk peninjau, tersedia mode tamu (hanya baca). Tombol "Masuk sebagai tamu" ada di halaman masuk. Peninjau bisa melihat daftar barang, laporan, dan tampilan kasir dengan data contoh. Tidak ada data yang bisa diubah atau disimpan.',
        ],
        image: 'images/away-fotocopy.jpg',
        imageAlt: 'Tampilan halaman masuk aplikasi Away Fotocopy — Toko ATK & Fotocopy',
        placeholder: false,
        tags: ['Toko', 'Kasir', 'Fotokopi', 'ATK'],
        links: [
          {
            label: 'Buka Aplikasi',
            url: 'https://away-fotocopy-w3si1e-preview.freebuff.site',
            kind: 'demo',
          },
          {
            label: 'Mode Tamu (Hanya Baca)',
            url: 'https://away-fotocopy-mode-tamu-6s3p5r-preview.freebuff.site',
            kind: 'demo',
          },
          { label: 'Repositori', url: '', kind: 'repo' },
        ],
      },
    ],
  },
  {
    id: 'lain-lain',
    title: 'Lain-lain',
    description:
      'Ruang untuk proyek tambahan ke depan, di luar empat kategori di atas.',
    projects: [],
  },
]

/** Data teks untuk kartu "proyek berikutnya" di kategori Lain-lain. */
export const comingSoon = {
  title: 'Ruang untuk proyek berikutnya',
  text: 'Proyek baru bisa ditambahkan kapan saja. Buka src/data/projects.ts, lalu tambahkan proyek ke daftar kategori "Lain-lain".',
}

// ------------------------------------------------------------
//  SKILL (Level 2 — tampil sebagai tanaman di dunia game)
//  Angka 0–100. Tinggi tanaman mengikuti angka ini.
//  Angka di bawah masih PERKIRAAN karena belum ada data asli dari Anwar.
// ------------------------------------------------------------
export type Skill = {
  name: string
  /** Kemampuan 0–100. */
  level: number
}

export const skills: Skill[] = [
  { name: 'Desain', level: 70 },
  { name: 'Coding', level: 80 },
  { name: 'Undangan digital', level: 65 },
  { name: 'Aplikasi toko', level: 60 },
]

export const skillsNote =
  'Angka kemampuan masih perkiraan. Sesuaikan nama skill dan angka 0–100 di src/data/projects.ts.'

// ------------------------------------------------------------
//  URUTAN LEVEL PERJALANAN GAME
//  - kind: 'intro' | 'skills' | 'projects' | 'bonus' | 'contact'
//  - projects / bonus memakai categoryId dari daftar categories di atas.
//  - bonus: true = tidak diberi nomor level.
// ------------------------------------------------------------
export type LevelKind = 'intro' | 'skills' | 'projects' | 'bonus' | 'contact'

export type Level = {
  id: string
  title: string
  heading: string
  subtitle: string
  /** Emoji kecil untuk menu peta level. */
  icon: string
  kind: LevelKind
  categoryId?: string
  bonus?: boolean
}

export const levels: Level[] = [
  {
    id: 'intro',
    title: 'Perkenalan Diri',
    heading: 'Halo, saya Anwar Ibrahim',
    subtitle: 'Kenalan dulu, yuk. Jalan ke kanan untuk memulai perjalanan.',
    icon: '👋',
    kind: 'intro',
  },
  {
    id: 'skills',
    title: 'Skill',
    heading: 'Tanaman Kemampuan',
    subtitle: 'Makin tinggi tanamannya, makin mahir kemampuannya.',
    icon: '🌱',
    kind: 'skills',
  },
  {
    id: 'level-kampus',
    title: 'Proyek Kampus',
    heading: 'Website Proyek Kampus',
    subtitle: 'Website untuk tugas, organisasi, atau kegiatan kampus.',
    icon: '🎓',
    kind: 'projects',
    categoryId: 'proyek-kampus',
  },
  {
    id: 'level-undangan',
    title: 'Undangan Digital',
    heading: 'Undangan Digital',
    subtitle: 'Undangan online yang bisa dibuka lewat tautan di HP.',
    icon: '💌',
    kind: 'projects',
    categoryId: 'undangan-digital',
  },
  {
    id: 'level-pondok',
    title: 'Proyek Pondok',
    heading: 'Proyek Pondok Pesantren',
    subtitle: 'Proyek digital untuk kegiatan pondok dan santri.',
    icon: '🕌',
    kind: 'projects',
    categoryId: 'proyek-pondok',
  },
  {
    id: 'level-kasir',
    title: 'Kasir & Toko',
    heading: 'Aplikasi Kasir & Toko',
    subtitle: 'Aplikasi untuk mencatat transaksi, produk, dan kebutuhan toko.',
    icon: '🛒',
    kind: 'projects',
    categoryId: 'kasir-toko',
  },
  {
    id: 'bonus-lain',
    title: 'Lain-lain',
    heading: 'Zona Bonus: Lain-lain',
    subtitle: 'Ruang untuk proyek tambahan ke depan.',
    icon: '⭐',
    kind: 'bonus',
    categoryId: 'lain-lain',
    bonus: true,
  },
  {
    id: 'contact',
    title: 'Kontak',
    heading: 'Mari Terhubung',
    subtitle: 'Ada proyek atau ingin menyapa? Hubungi saya lewat salah satu kanal ini.',
    icon: '📬',
    kind: 'contact',
  },
]
