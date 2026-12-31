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
    description: 'Website dan program yang dibuat untuk tugas, praktikum, dan organisasi di kampus.',
    projects: [
      {
        id: 'web-modern-ui',
        title: 'anwar.dev — Portofolio Pribadi (Next.js)',
        summary:
          'Portofolio pribadi bertema gelap dengan Next.js 16, Tailwind CSS, shadcn/ui, dan animasi Motion.',
        description: [
          'Proyek Tugas Modul 9 Praktikum Pemrograman Web 2026: eksplorasi library desain dan UI modern di Next.js 16.',
          'Dibangun dengan TypeScript, Tailwind CSS v4, komponen shadcn/ui, animasi Motion, dan ikon Lucide React. Efek visualnya memakai gaya Aceternity UI dan Magic UI.',
        ],
        image: 'images/web-modern-ui.webp',
        imageAlt: 'Tampilan beranda portofolio anwar.dev dengan tema gelap',
        placeholder: false,
        tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Tugas praktikum'],
        links: [
          {
            label: 'Repositori',
            url: 'https://github.com/AnwarIb17/web-modern-ui',
            kind: 'repo',
          },
        ],
      },
      {
        id: 'crud-mahasiswa',
        title: 'CRUD Data Mahasiswa — Express & MySQL',
        summary: 'Aplikasi web untuk menambah, melihat, mengubah, dan menghapus data mahasiswa.',
        description: [
          'Aplikasi CRUD data mahasiswa dengan server Express dan database MySQL (db_kampus).',
          'Halaman depan dibuat dengan HTML, CSS, dan JavaScript. Aplikasi dijalankan di komputer lokal dengan MySQL.',
        ],
        image: 'images/crud-mahasiswa.webp',
        imageAlt: 'Tampilan halaman CRUD data mahasiswa dengan tabel data',
        placeholder: false,
        tags: ['Express', 'MySQL', 'JavaScript'],
        links: [
          {
            label: 'Repositori',
            url: 'https://github.com/AnwarIb17/crud-mahasiswa',
            kind: 'repo',
          },
        ],
      },
      {
        id: 'grafkom-parkiran',
        title: 'Simulasi Parkiran 3D — Grafika Komputer',
        summary:
          'Tugas Besar kelompok 3: simulasi area parkiran 3D dengan mobil yang bisa dikendalikan.',
        description: [
          'Tugas Besar Praktikum Grafika Komputer yang dikerjakan berkelompok oleh Kelompok 3.',
          'Program ditulis dengan C++ dan OpenGL (GLUT). Pengguna bisa menggerakkan mobil, memutar kamera, dan menyalakan lampu di area parkiran.',
        ],
        image: 'images/grafkom-parkiran.webp',
        imageAlt: 'Tampilan simulasi area parkiran 3D: mobil, bangunan, dan pohon',
        placeholder: false,
        tags: ['C++', 'OpenGL', 'Grafika komputer', 'Tugas besar'],
        links: [
          {
            label: 'Repositori',
            url: 'https://github.com/AnwarIb17/TB_Prak_Grafkom_Kelompok3_parkiran',
            kind: 'repo',
          },
        ],
      },
      {
        id: 'lab-alat-uml',
        title: 'Sistem Peminjaman Alat Laboratorium — Diagram UML',
        summary:
          'Rancangan sistem peminjaman dan pengembalian alat laboratorium dalam diagram UML.',
        description: [
          'Proyek praktikum perancangan sistem: memodelkan alur peminjaman alat laboratorium, mulai dari use case, skenario, activity diagram, sampai sequence diagram.',
          'Diagram dibuat dengan draw.io dan disimpan per pertemuan di repositori.',
        ],
        image: 'images/uml-alat-lab.webp',
        imageAlt: 'Diagram kelas UML sistem peminjaman alat laboratorium',
        placeholder: false,
        tags: ['UML', 'Perancangan sistem', 'Praktikum'],
        links: [
          {
            label: 'Repositori',
            url: 'https://github.com/AnwarIb17/IFRWP5149_2406017_LabAlat',
            kind: 'repo',
          },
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
        id: 'keuangan-pondok-tajalidin',
        title: 'Keuangan Pondok Tajalidin — Aplikasi PWA',
        summary:
          'Aplikasi keuangan pondok yang jalan tanpa internet: infak per kelas, program dan cicilan, pengeluaran, laporan PDF, dan tunggakan.',
        description: [
          'Aplikasi web (PWA) untuk bendahara Pondok Pesantren Tajalidin. Mencatat infak tiap kelas per bulan, program beserta peserta dan cicilannya, pengeluaran, laporan bulanan siap cetak PDF, dan daftar tunggakan.',
          'Data tersimpan di perangkat, jadi aplikasi tetap jalan tanpa internet. Sinkronisasi antar perangkat lewat Supabase bersifat opsional. Aplikasi bisa dikunci dengan PIN dan dipasang di HP atau laptop seperti aplikasi biasa.',
        ],
        image: 'images/keuangan-pondok-tajalidin.webp',
        imageAlt: 'Tampilan dashboard Keuangan Pondok Tajalidin dengan kartu saldo, infak, sisa tagihan, dan program',
        placeholder: false,
        tags: ['PWA', 'React', 'TypeScript', 'Keuangan'],
        links: [
          {
            label: 'Buka Aplikasi',
            url: 'https://anwarib17.github.io/keuangan-pondok-tajalidin/',
            kind: 'demo',
          },
          {
            label: 'Repositori',
            url: 'https://github.com/AnwarIb17/keuangan-pondok-tajalidin',
            kind: 'repo',
          },
        ],
      },
      {
        id: 'sistem-keuangan-tajalliddin',
        title: 'Sistem Keuangan Pondok Pesantren Tajalliddin',
        summary:
          'Aplikasi keuangan pondok: kas operasional, infaq, keuangan alumni, laporan, dan grafik.',
        description: [
          'Aplikasi web berbasis PHP dan MySQL untuk mencatat keuangan operasional Pondok Pesantren Tajalliddin.',
          'Fitur operasional: input infaq enam kelas, pemasukan lain, pengeluaran dengan kategori dinamis, laporan bulanan dan tahunan, serta dashboard dengan grafik.',
          'Fitur keuangan alumni: data alumni, program atau kegiatan, pelacakan pembayaran dengan status lunas, belum lunas, atau minus, serta ekspor Excel dan PDF. Akses dilindungi login dengan session.',
        ],
        image: 'images/keuangan-tajalliddin.webp',
        imageAlt: 'Tampilan dashboard Pondok Keuangan dengan kartu ringkasan dan grafik',
        placeholder: false,
        tags: ['PHP', 'MySQL', 'Keuangan', 'Pesantren'],
        links: [
          {
            label: 'Repositori',
            url: 'https://github.com/AnwarIb17/SISTEM-KEUANGAN-TAJALLIDDIN',
            kind: 'repo',
          },
        ],
      },
      {
        id: 'web-tajalliddin',
        title: 'Sistem Informasi Pesantren — Tajalliddin',
        summary:
          'Aplikasi PHP dengan tiga peran: admin, bendahara, dan guru untuk data santri, nilai, dan infaq.',
        description: [
          'Aplikasi web PHP untuk mengelola data Pondok Pesantren Tajalliddin dengan tiga peran pengguna.',
          'Admin mengelola data santri dan guru, tahun ajaran, penugasan mata pelajaran, tagihan infaq, persetujuan, dan ranking. Bendahara mencatat infaq harian, impor infaq, dan rekap saldo. Guru mengisi nilai santri, impor nilai, melihat grafik perkembangan, dan rekap nilai kelas.',
        ],
        image: 'images/web-tajalliddin.webp',
        imageAlt: 'Tampilan halaman login PP. Tajalliddin',
        placeholder: false,
        tags: ['PHP', 'MySQL', 'Data santri', 'Pesantren'],
        links: [
          {
            label: 'Repositori',
            url: 'https://github.com/AnwarIb17/web-tajalliddin',
            kind: 'repo',
          },
        ],
      },
      {
        id: 'hikam-web',
        title: 'Al-Hikam Visual — Kajian Digital Kitab Al-Hikam',
        summary:
          'Aplikasi web untuk membaca kajian Kitab Al-Hikam dengan teks Arab, terjemahan, dan syarah.',
        description: [
          'Aplikasi web interaktif untuk menyelami Kitab Al-Hikam karya Imam Ibnu Atha\'illah, dengan rujukan syarah Al-\'Allamah Ibn \'Abbad ar-Rundi dan Kitab At-Tanwir.',
          'Berisi teks Arab berharakat, terjemahan, rincian syarah, indeks katalog dengan pencarian dan filter, pagination, serta mode gelap dan terang yang tersimpan otomatis di perangkat.',
        ],
        image: 'images/hikam-web.webp',
        imageAlt: 'Tampilan beranda Al-Hikam Visual dengan judul kajian dan daftar hikmah',
        placeholder: false,
        tags: ['Kitab', 'Kajian', 'Web', 'Pesantren'],
        links: [
          {
            label: 'Buka Aplikasi',
            url: 'https://anwarib17.github.io/HIKAM-WEB/',
            kind: 'demo',
          },
          {
            label: 'Repositori',
            url: 'https://github.com/AnwarIb17/HIKAM-WEB',
            kind: 'repo',
          },
        ],
      },
      {
        id: 'nilai-santri',
        title: 'Aplikasi Nilai Santri',
        summary:
          'Aplikasi web React + TypeScript (Vite) untuk input dan approval nilai santri di Pondok Pesantren Tajalliddin, dengan peran admin, guru, wali kelas, dan pimpinan.',
        description: [
          'Aplikasi web React + TypeScript (Vite) untuk input dan approval nilai santri di Pondok Pesantren Tajalliddin. Mendukung peran admin, guru, wali kelas, dan pimpinan pondok.',
          'Guru menginput nilai per mata pelajaran per bulan; admin dan wali kelas menyetujui. Dilengkapi data santri, permintaan perubahan nilai, ranking, tahun ajaran, kelas & mapel, pemetaan guru, akun pengguna, dan audit log (riwayat perubahan).',
          'Data memakai Supabase, dengan mode demo lokal yang tersimpan di browser pengunjung.',
          'Tampilan hijau emerald, kartu putih bulat, dan navigasi bawah di HP.',
        ],
        image: 'images/nilai-santri.jpg',
        imageAlt: 'Tampilan dashboard Aplikasi Nilai Santri dengan menu dan ringkasan admin',
        placeholder: false,
        tags: ['React', 'TypeScript', 'Vite', 'Supabase'],
        links: [
          {
            label: 'Buka Aplikasi',
            url: 'https://anwarib17.github.io/nilai-santri/',
            kind: 'demo',
          },
          {
            label: 'Repositori',
            url: 'https://github.com/AnwarIb17/nilai-santri',
            kind: 'repo',
          },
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
          'Aplikasi kasir toko ATK & fotocopy: kasir, transaksi, barang dan jasa, stok, kategori, alur kas, laporan, pelanggan dan utang, cadangan, kelola pengguna, mode tamu baca-saja, dan bisa dipakai offline.',
        description: [
          'Aplikasi kasir toko untuk Away Fotocopy, usaha ATK dan fotocopy. Fiturnya antara lain kasir dan transaksi, barang dan jasa, stok, kategori, alur kas, laporan, pelanggan dan utang, cadangan data, kelola pengguna, serta mode tamu baca-saja. Aplikasi bisa dipakai offline.',
          'Di versi demo publik, data tersimpan di browser pengunjung dan tersedia data contoh.',
        ],
        image: 'images/away-fotocopy.jpg',
        imageAlt: 'Tampilan halaman masuk aplikasi Away Fotocopy — Toko ATK & Fotocopy',
        placeholder: false,
        tags: ['Toko', 'Kasir', 'Fotokopi', 'ATK'],
        links: [
          {
            label: 'Buka Aplikasi',
            url: 'https://anwarib17.github.io/away-fotocopy-app/',
            kind: 'demo',
          },
          {
            label: 'Repositori',
            url: 'https://github.com/AnwarIb17/away-fotocopy-app',
            kind: 'repo',
          },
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
// ------------------------------------------------------------
export type Skill = {
  name: string
  /** Kemampuan 0–100. */
  level: number
}

export const skills: Skill[] = [
  { name: 'React', level: 80 },
  { name: 'TypeScript', level: 75 },
  { name: 'HTML & CSS', level: 85 },
  { name: 'PHP & MySQL', level: 75 },
  { name: 'Git & GitHub', level: 80 },
  { name: 'Supabase & backend', level: 70 },
  { name: 'PWA & mode offline', level: 75 },
]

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
