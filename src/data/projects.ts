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
        title: "Undangan Isra Mi'raj Nabi Muhammad SAW 1448 H â€” Pondok Pesantren Tajalliddin",
        summary:
          "Undangan online Isra Mi'raj 1448 H untuk Pondok Pesantren Tajalliddin, Sukarasa, Samarang, Garut. Tamu membuka undangan lewat tautan di HP.",
        description: [
          "Undangan digital untuk kegiatan Isra Mi'raj Nabi Muhammad SAW 1448 H di Pondok Pesantren Tajalliddin, Sukarasa, Samarang, Garut. Acara berlangsung Sabtuâ€“Ahad, 2â€“3 Januari 2027.",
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
        title: 'anwar.dev â€” Portofolio Pribadi (Next.js)',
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
        title: 'CRUD Data Mahasiswa â€” Express & MySQL',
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
        title: 'Simulasi Parkiran 3D â€” Grafika Komputer',
        summary:
          'Tugas Besar kelompok 3: simulasi area parkiran 3D dengan mobil yang bisa dikendalikan.',
        description: [
          'Tugas Besar Praktikum Grafika Komputer yang dikÄ™\˜Z˜ZØ[ˆ™\šÙ[Û\ÚÈÛZÙ[Û\ÚÈË‰Ëˆ	Ô›ÙÜ˜[H][\È[™Ø[ˆÊÊÈ[ˆÜ[‘Ó
ÓU
Kˆ[™Ùİ[˜Hš\ØHY[™ÙÙ\˜ZÚØ[ˆ[Øš[Y[]]\ˆØ[Y\˜K[ˆY[X[ZØ[ˆ[\HH\™XH\šÚ\˜[‹‰ËˆKˆ[XYÙNˆ	Ú[XYÙ\ËÙÜ˜YšÛÛK\\šÚ\˜[‹ÙXœ	Ëˆ[XYÙP[ˆ	Õ[\[[ˆÚ[][\ÚH\™XH\šÚ\˜[ˆÑˆ[Øš[˜[™İ[˜[‹[ˆÚÛ‰ËˆXÙZÛ\ˆ˜[ÙKˆYÜÎˆÉĞÊÊÉË	ÓÜ[‘Ó	Ë	ÑÜ˜YšZØHÛÛ\]\‰Ë	ÕYØ\È™\Ø\‰×Kˆ[šÜÎˆÂˆÂˆX™[ˆ	Ô™\ÜÚ]ÜšIËˆ\›ˆ	ÚÎ‹ËÙÚ]X‹˜ÛÛKĞ[Ø\’XŒMËÕ—Ô˜Z×ÑÜ˜YšÛÛWÒÙ[Û\ÚÌ×Ü\šÚ\˜[‰ËˆÚ[™ˆ	Ü™\ÉËˆKˆKˆKˆÂˆYˆ	ÛX‹X[]][[	Ëˆ]Nˆ	ÔÚ\İ[H[Z[š˜[X[ˆ[]X›Ü˜]Üš][H8 %XYÜ˜[HSS	Ëˆİ[[X\N‚ˆ	Ô˜[˜Ø[™Ø[ˆÚ\İ[H[Z[š˜[X[ˆ[ˆ[™Ù[X˜[X[ˆ[]X›Ü˜]Üš][H[[HXYÜ˜[HSS‰Ëˆ\ØÜš\[ÛˆÂˆ	Ô›ŞYZÈ˜ZİZİ[H\˜[˜Ø[™Ø[ˆÚ\İ[NˆY[[Ù[Ø[ˆ[\ˆ[Z[š˜[X[ˆ[]X›Ü˜]Üš][K][ZH\šH\ÙHØ\ÙKÚÙ[˜\š[ËXİ]š]HXYÜ˜[KØ[\ZHÙ\]Y[˜ÙHXYÜ˜[K‰Ëˆ	ÑXYÜ˜[HXX][™Ø[ˆ˜]Ëš[È[ˆ\Ú[\[ˆ\ˆ\[]X[ˆH™\ÜÚ]ÜšK‰ËˆKˆ[XYÙNˆ	Ú[XYÙ\Ëİ[[X[][X‹ÙXœ	Ëˆ[XYÙP[ˆ	ÑXYÜ˜[HÙ[\ÈSSÚ\İ[H[Z[š˜[X[ˆ[]X›Ü˜]Üš][IËˆXÙZÛ\ˆ˜[ÙKˆYÜÎˆÉÕSS	Ë	Ô\˜[˜Ø[™Ø[ˆÚ\İ[IË	Ô˜ZİZİ[I×Kˆ[šÜÎˆÂˆÂˆX™[ˆ	Ô™\ÜÚ]ÜšIËˆ\›ˆ	ÚÎ‹ËÙÚ]X‹˜ÛÛKĞ[Ø\’XŒMËÒQ”•ÔLMWÌŒM×ÓX[]	ËˆÚ[™ˆ	Ü™\ÉËˆKˆKˆKˆKˆKˆÂˆYˆ	Ü›ŞYZË\Û™ÚÉËˆ]Nˆ	Ô›ŞYZÈÛ™ÚÈ\Ø[™[‰Ëˆ\ØÜš\[Ûˆ	Ô›ŞYZÈYÚ][[ZÈÙYÚX][ˆÛ™ÚËØ[šK[ˆXØ\˜H\Ø[™[‹‰Ëˆ›Ú™XİÎˆÂˆÂˆYˆ	ÚÙ]X[™Ø[‹\Û™ÚË]Z˜[Y[‰Ëˆ]Nˆ	ÒÙ]X[™Ø[ˆÛ™ÚÈZ˜[Y[ˆ8 %\ZØ\ÚHĞIËˆİ[[X\N‚ˆ	Ğ\ZØ\ÚHÙ]X[™Ø[ˆÛ™ÚÈX[™È˜[[ˆ[œH[\›™]ˆ[™˜ZÈ\ˆÙ[\Ë›ÙÜ˜[H[ˆÚXÚ[[‹[™Ù[X\˜[‹\Ü˜[ˆ‹[ˆ[™ÙØZØ[‹‰Ëˆ\ØÜš\[ÛˆÂˆ	Ğ\ZØ\ÚHÙXˆ
ĞJH[ZÈ™[™Z\˜HÛ™ÚÈ\Ø[™[ˆZ˜[Y[‹ˆY[˜Ø]][™˜ZÈX\Ù[\È\ˆ[[‹›ÙÜ˜[H™\Ù\H\Ù\™H[ˆÚXÚ[[›XK[™Ù[X\˜[‹\Ü˜[ˆ[[˜[ˆÚX\Ù]ZÈ‹[ˆY\ˆ[™ÙØZØ[‹‰Ëˆ	Ñ]H\œÚ[\[ˆH\˜[™ÚØ]˜YH\ZØ\ÚH]\˜[[ˆ[œH[\›™]ˆÚ[šÜ›Ûš\Ø\ÚH[\ˆ\˜[™ÚØ]]Ø]İ\X˜\ÙH™\œÚY˜]ÜÚ[Û˜[ˆ\ZØ\ÚHš\ØHZİ[˜ÚH[™Ø[ˆSˆ[ˆ\\Ø[™ÈH]]H\ÜÙ\\H\ZØ\ÚHšX\ØK‰ËˆKˆ[XYÙNˆ	Ú[XYÙ\ËÚÙ]X[™Ø[‹\Û™ÚË]Z˜[Y[‹ÙXœ	Ëˆ[XYÙP[ˆ	Õ[\[[ˆ\Ú›Ø\™Ù]X[™Ø[ˆÛ™ÚÈZ˜[Y[ˆ[™Ø[ˆØ\HØ[Ë[™˜ZËÚ\ØHYÚZ[‹[ˆ›ÙÜ˜[IËˆXÙZÛ\ˆ˜[ÙKˆYÜÎˆÉÔĞIË	Ô™XXİ	Ë	Õ\TØÜš\	Ë	ÒÙ]X[™Ø[‰×Kˆ[šÜÎˆÂˆÂˆX™[ˆ	ĞZØH\ZØ\ÚIËˆ\›ˆ	ÚÎ‹ËØ[Ø\šXŒMË™Ú]X‹š[ËÚÙ]X[™Ø[‹\Û™ÚË]Z˜[Y[‹ÉËˆÚ[™ˆ	Ù[[ÉËˆKˆÂˆX™[ˆ	Ô™\ÜÚ]ÜšIËˆ\›ˆ	ÚÎ‹ËÙÚ]X‹˜ÛÛKĞ[Ø\’XŒMËÚÙ]X[™Ø[‹\Û™ÚË]Z˜[Y[‰ËˆÚ[™ˆ	Ü™\ÉËˆKˆKˆKˆÂˆYˆ	ÜÚ\İ[KZÙ]X[™Ø[‹]Z˜[Y[‰Ëˆ]Nˆ	ÔÚ\İ[HÙ]X[™Ø[ˆÛ™ÚÈ\Ø[™[ˆZ˜[Y[‰Ëˆİ[[X\N‚ˆ	Ğ\ZØ\ÚHÙ]X[™Ø[ˆÛ™ÚÎˆØ\ÈÜ\˜\Ú[Û˜[[™˜\KÙ]X[™Ø[ˆ[[[šK\Ü˜[‹[ˆÜ˜YšZË‰Ëˆ\ØÜš\[ÛˆÂˆ	Ğ\ZØ\ÚHÙXˆ™\˜˜\Ú\È[ˆ^TÔS[ZÈY[˜Ø]]Ù]X[™Ø[ˆÜ\˜\Ú[Û˜[Û™ÚÈ\Ø[™[ˆZ˜[Y[‹‰Ëˆ	Ñš]\ˆÜ\˜\Ú[Û˜[ˆ[œ][™˜\H[˜[HÙ[\Ë[X\İZØ[ˆZ[‹[™Ù[X\˜[ˆ[™Ø[ˆØ]YÛÜšH[˜[Z\Ë\Ü˜[ˆ[[˜[ˆ[ˆZ[˜[‹Ù\H\Ú›Ø\™[™Ø[ˆÜ˜YšZË‰Ëˆ	Ñš]\ˆÙ]X[™Ø[ˆ[[[šNˆ]H[[[šK›ÙÜ˜[H]]HÙYÚX][‹[XØZØ[ˆ[X˜^X\˜[ˆ[™Ø[ˆİ]\È[˜\Ë™[[H[˜\Ë]]HZ[\ËÙ\HZÜÜÜˆ^Ù[[ˆ‹ˆZÜÙ\È[[™[™ÚHÙÚ[ˆ[™Ø[ˆÙ\ÜÚ[Û‹‰ËˆKˆ[XYÙNˆ	Ú[XYÙ\ËÚÙ]X[™Ø[‹]Z˜[Y[‹ÙXœ	Ëˆ[XYÙP[ˆ	Õ[\[[ˆ\Ú›Ø\™Û™ÚÈÙ]X[™Ø[ˆ[™Ø[ˆØ\Hš[™ÚØ\Ø[ˆ[ˆÜ˜YšZÉËˆXÙZÛ\ˆ˜[ÙKˆYÜÎˆÉÔ	Ë	Ó^TÔS	Ë	ÒÙ]X[™Ø[‰Ë	Ô\Ø[™[‰×Kˆ[šÜÎˆÂˆÂˆX™[ˆ	Ô™\ÜÚ]ÜšIËˆ\›ˆ	ÚÎ‹ËÙÚ]X‹˜ÛÛKĞ[Ø\’XŒMËÔÒTÕSKRÑUPS‘ĞS‹URSQS‰ËˆÚ[™ˆ	Ü™\ÉËˆKˆKˆKˆÂˆYˆ	İÙX‹]Z˜[Y[‰Ëˆ]Nˆ	ÔÚ\İ[H[™›Ü›X\ÚH\Ø[™[ˆ8 %Z˜[Y[‰Ëˆİ[[X\N‚ˆ	Ğ\ZØ\ÚH[™Ø[ˆYØH\˜[ˆYZ[‹™[™Z\˜K[ˆİ\H[ZÈ]HØ[šKš[ZK[ˆ[™˜\K‰Ëˆ\ØÜš\[ÛˆÂˆ	Ğ\ZØ\ÚHÙXˆ[ZÈY[™Ù[ÛH]HÛ™ÚÈ\Ø[™[ˆZ˜[Y[ˆ[™Ø[ˆYØH\˜[ˆ[™Ùİ[˜K‰Ëˆ	ĞYZ[ˆY[™Ù[ÛH]HØ[šH[ˆİ\KZ[ˆZ˜\˜[‹[YØ\Ø[ˆX]H[Z˜\˜[‹YÚZ[ˆ[™˜\K\œÙ]ZX[‹[ˆ˜[šÚ[™Ëˆ™[™Z\˜HY[˜Ø]][™˜\H\šX[‹[\Üˆ[™˜\K[ˆ™ZØ\Ø[Ëˆİ\HY[™Ú\ÚHš[ZHØ[šK[\Üˆš[ZKY[Z]Ü˜YšZÈ\šÙ[X˜[™Ø[‹[ˆ™ZØ\š[ZHÙ[\Ë‰ËˆKˆ[XYÙNˆ	Ú[XYÙ\ËİÙX‹]Z˜[Y[‹ÙXœ	Ëˆ[XYÙP[ˆ	Õ[\[[ˆ[[X[ˆÙÚ[ˆˆZ˜[Y[‰ËˆXÙZÛ\ˆ˜[ÙKˆYÜÎˆÉÔ	Ë	Ó^TÔS	Ë	Ñ]HØ[šIË	Ô\Ø[™[‰×Kˆ[šÜÎˆÂˆÂˆX™[ˆ	Ô™\ÜÚ]ÜšIËˆ\›ˆ	ÚÎ‹ËÙÚ]X‹˜ÛÛKĞ[Ø\’XŒMËİÙX‹]Z˜[Y[‰ËˆÚ[™ˆ	Ü™\ÉËˆKˆKˆKˆÂˆYˆ	ÚZØ[K]ÙX‰Ëˆ]Nˆ	Ğ[RZØ[Hš\İX[8 %ØZšX[ˆYÚ][Ú]Xˆ[RZØ[IËˆİ[[X\N‚ˆ	Ğ\ZØ\ÚHÙXˆ[ZÈY[X˜XØHØZšX[ˆÚ]Xˆ[RZØ[H[™Ø[ˆZÜÈ\˜X‹\š™[XZ[‹[ˆŞX\˜Z‰Ëˆ\ØÜš\[ÛˆÂˆ	Ğ\ZØ\ÚHÙXˆ[\˜ZİYˆ[ZÈY[Y[[ZHÚ]Xˆ[RZØ[HØ\XH[X[HX›H]W	Ú[Z[™Ø[ˆZZØ[ˆŞX\˜Z[W	Ğ[[XZX›ˆ	ĞX˜˜Y\‹T[™H[ˆÚ]Xˆ]U[Ú\‹‰Ëˆ	Ğ™\š\ÚHZÜÈ\˜Xˆ™\š\˜ZØ]\š™[XZ[‹š[˜ÚX[ˆŞX\˜Z[™ZÜÈØ][ÙÈ[™Ø[ˆ[˜Ø\šX[ˆ[ˆš[\‹YÚ[˜][Û‹Ù\H[ÙHÙ[\[ˆ\˜[™ÈX[™È\œÚ[\[ˆİÛX]\ÈH\˜[™ÚØ]‰ËˆKˆ[XYÙNˆ	Ú[XYÙ\ËÚZØ[K]ÙX‹ÙXœ	Ëˆ[XYÙP[ˆ	Õ[\[[ˆ™\˜[™H[RZØ[Hš\İX[[™Ø[ˆY[ØZšX[ˆ[ˆY\ˆZÛXZ	ËˆXÙZÛ\ˆ˜[ÙKˆYÜÎˆÉÒÚ]X‰Ë	ÒØZšX[‰Ë	ÕÙX‰Ë	Ô\Ø[™[‰×Kˆ[šÜÎˆÂˆÂˆX™[ˆ	ĞZØH\ZØ\ÚIËˆ\›ˆ	ÚÎ‹ËØ[Ø\šXŒMË™Ú]X‹š[ËÒRĞSKUÑP‹ÉËˆÚ[™ˆ	Ù[[ÉËˆKˆÂˆX™[ˆ	Ô™\ÜÚ]ÜšIËˆ\›ˆ	ÚÎ‹ËÙÚ]X‹˜ÛÛKĞ[Ø\’XŒMËÒRĞSKUÑP‰ËˆÚ[™ˆ	Ü™\ÉËˆKˆKˆKˆÂˆYˆ	Ûš[ZK\Ø[šIËˆ]Nˆ	Ğ\ZØ\ÚHš[ZHØ[šIËˆİ[[X\N‚ˆ	Ğ\ZØ\ÚHÙXˆ™XXİ
È\TØÜš\
š]JH[ZÈ[œ][ˆ\›İ˜[š[ZHØ[šHHÛ™ÚÈ\Ø[™[ˆZ˜[Y[‹[™Ø[ˆ\˜[ˆYZ[‹İ\KØ[HÙ[\Ë[ˆ[\[˜[‹‰Ëˆ\ØÜš\[ÛˆÂˆ	Ğ\ZØ\ÚHÙXˆ™XXİ
È\TØÜš\
š]JH[ZÈ[œ][ˆ\›İ˜[š[ZHØ[šHHÛ™ÚÈ\Ø[™[ˆZ˜[Y[‹ˆY[™Zİ[™È\˜[ˆYZ[‹İ\KØ[HÙ[\Ë[ˆ[\[˜[ˆÛ™Ü‹‰Ëˆ	Ñİ\HY[™Ú[œ]š[ZH\ˆX]H[Z˜\˜[ˆ\ˆ[[ÈYZ[ˆ[ˆØ[HÙ[\ÈY[Y]ZZKˆ[[™ÚØ\H]HØ[šK\›Z[X[ˆ\X˜Z[ˆš[ZK˜[šÚ[™ËZ[ˆZ˜\˜[‹Ù[\È	ˆX\[[Y]X[ˆİ\KZİ[ˆ[™Ùİ[˜K[ˆ]Y]ÙÈ
š]Ø^X]\X˜Z[ŠK‰Ëˆ	Ñ]HY[XZØZHİ\X˜\ÙK[™Ø[ˆ[ÙH[[ÈÚØ[X[™È\œÚ[\[ˆHœ›İÜÙ\ˆ[™İ[š[™Ë‰Ëˆ	Õ[\[[ˆZ˜]H[Y\˜[Ø\H]Z[][ˆ˜]šYØ\ÚH˜]ØZH‰ËˆKˆ[XYÙNˆ	Ú[XYÙ\ËÛš[ZK\Ø[šKšœÉËˆ[XYÙP[ˆ	Õ[\[[ˆ\Ú›Ø\™\ZØ\ÚHš[ZHØ[šH[™Ø[ˆY[H[ˆš[™ÚØ\Ø[ˆYZ[‰ËˆXÙZÛ\ˆ˜[ÙKˆYÜÎˆÉÔ™XXİ	Ë	Õ\TØÜš\	Ë	Õš]IË	Ôİ\X˜\ÙI×Kˆ[šÜÎˆÂˆÂˆX™[ˆ	ĞZØH\ZØ\ÚIËˆ\›ˆ	ÚÎ‹ËØ[Ø\šXŒMË™Ú]X‹š[ËÛš[ZK\Ø[šKÉËˆÚ[™ˆ	Ù[[ÉËˆKˆÂˆX™[ˆ	Ô™\ÜÚ]ÜšIËˆ\›ˆ	ÚÎ‹ËÙÚ]X‹˜ÛÛKĞ[Ø\’XŒMËÛš[ZK\Ø[šIËˆÚ[™ˆ	Ü™\ÉËˆKˆKˆKˆKˆKˆÂˆYˆ	ÚØ\Ú\‹]ÚÛÉËˆ]Nˆ	Ğ\ZØ\ÚHØ\Ú\ˆ	ˆÚÛÉËˆ\ØÜš\[Û‚ˆ	Ğ\ZØ\ÚH[ZÈY[˜Ø]]˜[œØZÜÚK›ÙZË[ˆÙX]Z[ˆÜ\˜\Ú[Û˜[ÚÛË‰Ëˆ›Ú™XİÎˆÂˆÂˆYˆ	Ø]Ø^KY›İØÛÜIËˆ]Nˆ	Ğ]Ø^H›İØÛÜH8 %ÚÛÈUÈ	ˆ›İØÛÜIËˆİ[[X\N‚ˆ	Ğ\ZØ\ÚHØ\Ú\ˆÚÛÈUÈ	ˆ›İØÛÜNˆØ\Ú\‹˜[œØZÜÚK˜\˜[™È[ˆ˜\ØKİÚËØ]YÛÜšK[\ˆØ\Ë\Ü˜[‹[[™ÙØ[ˆ[ˆ][™ËØY[™Ø[‹Ù[ÛH[™Ùİ[˜K[ÙH[]H˜XØK\ØZ˜K[ˆš\ØH\ZØZHÙ™›[™K‰Ëˆ\ØÜš\[ÛˆÂˆ	Ğ\ZØ\ÚHØ\Ú\ˆÚÛÈ[ZÈ]Ø^H›İØÛÜK\ØZHUÈ[ˆ›İØÛÜKˆš]\›XH[\˜HZ[ˆØ\Ú\ˆ[ˆ˜[œØZÜÚK˜\˜[™È[ˆ˜\ØKİÚËØ]YÛÜšK[\ˆØ\Ë\Ü˜[‹[[™ÙØ[ˆ[ˆ][™ËØY[™Ø[ˆ]KÙ[ÛH[™Ùİ[˜KÙ\H[ÙH[]H˜XØK\ØZ˜Kˆ\ZØ\ÚHš\ØH\ZØZHÙ™›[™K‰Ëˆ	ÑH™\œÚH[[ÈX›ZË]H\œÚ[\[ˆHœ›İÜÙ\ˆ[™İ[š[™È[ˆ\œÙYXH]HÛÛÚ‰ËˆKˆ[XYÙNˆ	Ú[XYÙ\ËØ]Ø^KY›İØÛÜKšœÉËˆ[XYÙP[ˆ	Õ[\[[ˆ[[X[ˆX\İZÈ\ZØ\ÚH]Ø^H›İØÛÜH8 %ÚÛÈUÈ	ˆ›İØÛÜIËˆXÙZÛ\ˆ˜[ÙKˆYÜÎˆÉÕÚÛÉË	ÒØ\Ú\‰Ë	Ñ›İÚÛÜIË	ĞUÉ×Kˆ[šÜÎˆÂˆÂˆX™[ˆ	ĞZØH\ZØ\ÚIËˆ\›ˆ	ÚÎ‹ËØ[Ø\šXŒMË™Ú]X‹š[ËØ]Ø^KY›İØÛÜKX\ÉËˆÚ[™ˆ	Ù[[ÉËˆKˆÂˆX™[ˆ	Ô™\ÜÚ]ÜšIËˆ\›ˆ	ÚÎ‹ËÙÚ]X‹˜ÛÛKĞ[Ø\’XŒMËØ]Ø^KY›İØÛÜKX\	ËˆÚ[™ˆ	Ü™\ÉËˆKˆKˆKˆKˆKˆÂˆYˆ	ÛZ[‹[Z[‰Ëˆ]Nˆ	ÓZ[‹[Z[‰Ëˆ\ØÜš\[Û‚ˆ	ÔX[™È[ZÈ›ŞYZÈ[X˜Z[ˆÙH\[‹HX\ˆ[\]Ø]YÛÜšHH]\Ë‰Ëˆ›Ú™XİÎˆ×KˆK—B‚‹ÊŠˆ]HZÜÈ[ZÈØ\Hœ›ŞYZÈ™\šZİ]XHˆHØ]YÛÜšHZ[‹[Z[‹ˆ
‹Â™^ÜÛÛœİÛÛZ[™ÔÛÛÛˆHÂˆ]Nˆ	ÔX[™È[ZÈ›ŞYZÈ™\šZİ]XIËˆ^ˆ	Ô›ŞYZÈ˜\Hš\ØH][X˜ZØ[ˆØ\[ˆØZ˜KˆZØHÜ˜ËÙ]KÜ›Ú™XİËË[H[X˜ZØ[ˆ›ŞYZÈÙHY\ˆØ]YÛÜšH“Z[‹[Z[ˆ‹‰ËŸB‚‹ËÈKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKB‹ËÈÒÒS
]™[ˆ8 %[\[ÙX˜YØZH[˜[X[ˆH[šXHØ[YJB‹ËÈ[™ÚØH8 $ÌLˆ[™ÙÚH[˜[X[ˆY[™ÚZİ]H[™ÚØH[šK‚‹ËÈKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKB™^Ü\HÚÚ[HÂˆ˜[YNˆİš[™ÂˆÊŠˆÙ[X[\X[ˆ8 $ÌLˆ
‹Âˆ]™[ˆ[X™\‚ŸB‚™^ÜÛÛœİÚÚ[ÎˆÚÚ[×HHÂˆÈ˜[YNˆ	Ô™XXİ	Ë]™[ˆKˆÈ˜[YNˆ	Õ\TØÜš\	Ë]™[ˆÍHKˆÈ˜[YNˆ	ÒS	ˆÔÔÉË]™[ˆHKˆÈ˜[YNˆ	Ô	ˆ^TÔS	Ë]™[ˆÍHKˆÈ˜[YNˆ	ÑÚ]	ˆÚ]X‰Ë]™[ˆKˆÈ˜[YNˆ	Ôİ\X˜\ÙH	ˆ˜XÚÙ[™	Ë]™[ˆÌKˆÈ˜[YNˆ	ÔĞH	ˆ[ÙHÙ™›[™IË]™[ˆÍHK—B‚‹ËÈKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKB‹ËÈT•USˆU‘ST’SSSˆĞSQB‹ËÈHÚ[™ˆ	Ú[›ÉÈ	ÜÚÚ[ÉÈ	Ü›Ú™XİÉÈ	Ø›Û\ÉÈ	ØÛÛXİ	Â‹ËÈH›Ú™XİÈÈ›Û\ÈY[XZØZHØ]YÛÜRY\šHY\ˆØ]YÛÜšY\ÈH]\Ë‚‹ËÈH›Û\ÎˆYHHYZÈX™\šH›Û[Üˆ]™[‚‹ËÈKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKB™^Ü\H]™[Ú[™H	Ú[›ÉÈ	ÜÚÚ[ÉÈ	Ü›Ú™XİÉÈ	Ø›Û\ÉÈ	ØÛÛXİ	Â‚™^Ü\H]™[HÂˆYˆİš[™Âˆ]Nˆİš[™ÂˆXY[™Îˆİš[™ÂˆİX]Nˆİš[™ÂˆÊŠˆ[[ÚšHÙXÚ[[ZÈY[H]H]™[ˆ
‹ÂˆXÛÛˆİš[™ÂˆÚ[™ˆ]™[Ú[™ˆØ]YÛÜRYÎˆİš[™Âˆ›Û\ÏÎˆ›ÛÛX[‚ŸB‚™^ÜÛÛœİ]™[Îˆ]™[×HHÂˆÂˆYˆ	Ú[›ÉËˆ]Nˆ	Ô\šÙ[˜[[ˆ\šIËˆXY[™Îˆ	Ò[ËØ^XH[Ø\ˆXœ˜Z[IËˆİX]Nˆ	ÒÙ[˜[[ˆ[K]ZËˆ˜[[ˆÙHØ[˜[ˆ[ZÈY[][ZH\š˜[[˜[‹‰ËˆXÛÛˆ	ü'äbÉËˆÚ[™ˆ	Ú[›ÉËˆKˆÂˆYˆ	ÜÚÚ[ÉËˆ]Nˆ	ÔÚÚ[	ËˆXY[™Îˆ	Õ[˜[X[ˆÙ[X[\X[‰ËˆİX]Nˆ	ÓXZÚ[ˆ[™ÙÚH[˜[X[›XKXZÚ[ˆXZ\ˆÙ[X[\X[›XK‰ËˆXÛÛˆ	ü'ã,IËˆÚ[™ˆ	ÜÚÚ[ÉËˆKˆÂˆYˆ	Û]™[ZØ[\\ÉËˆ]Nˆ	Ô›ŞYZÈØ[\\ÉËˆXY[™Îˆ	ÕÙXœÚ]H›ŞYZÈØ[\\ÉËˆİX]Nˆ	ÕÙXœÚ]H[ZÈYØ\ËÜ™Ø[š\Ø\ÚK]]HÙYÚX][ˆØ[\\Ë‰ËˆXÛÛˆ	ü'ã¤ÉËˆÚ[™ˆ	Ü›Ú™XİÉËˆØ]YÛÜRYˆ	Ü›ŞYZËZØ[\\ÉËˆKˆÂˆYˆ	Û]™[][™[™Ø[‰Ëˆ]Nˆ	Õ[™[™Ø[ˆYÚ][	ËˆXY[™Îˆ	Õ[™[™Ø[ˆYÚ][	ËˆİX]Nˆ	Õ[™[™Ø[ˆÛ›[™HX[™Èš\ØHXZØH]Ø]]][ˆH‰ËˆXÛÛˆ	ü'ä£	ËˆÚ[™ˆ	Ü›Ú™XİÉËˆØ]YÛÜRYˆ	İ[™[™Ø[‹YYÚ][	ËˆKˆÂˆYˆ	Û]™[\Û™ÚÉËˆ]Nˆ	Ô›ŞYZÈÛ™ÚÉËˆXY[™Îˆ	Ô›ŞYZÈÛ™ÚÈ\Ø[™[‰ËˆİX]Nˆ	Ô›ŞYZÈYÚ][[ZÈÙYÚX][ˆÛ™ÚÈ[ˆØ[šK‰ËˆXÛÛˆ	ü'åc	ËˆÚ[™ˆ	Ü›Ú™XİÉËˆØ]YÛÜRYˆ	Ü›ŞYZË\Û™ÚÉËˆKˆÂˆYˆ	Û]™[ZØ\Ú\‰Ëˆ]Nˆ	ÒØ\Ú\ˆ	ˆÚÛÉËˆXY[™Îˆ	Ğ\ZØ\ÚHØ\Ú\ˆ	ˆÚÛÉËˆİX]Nˆ	Ğ\ZØ\ÚH[ZÈY[˜Ø]]˜[œØZÜÚK›ÙZË[ˆÙX]Z[ˆÚÛË‰ËˆXÛÛˆ	ü'æä‰ËˆÚ[™ˆ	Ü›Ú™XİÉËˆØ]YÛÜRYˆ	ÚØ\Ú\‹]ÚÛÉËˆKˆÂˆYˆ	Ø›Û\Ë[Z[‰Ëˆ]Nˆ	ÓZ[‹[Z[‰ËˆXY[™Îˆ	Ö›Û˜H›Û\ÎˆZ[‹[Z[‰ËˆİX]Nˆ	ÔX[™È[ZÈ›ŞYZÈ[X˜Z[ˆÙH\[‹‰ËˆXÛÛˆ	ø«d	ËˆÚ[™ˆ	Ø›Û\ÉËˆØ]YÛÜRYˆ	ÛZ[‹[Z[‰Ëˆ›Û\ÎˆYKˆKˆÂˆYˆ	ØÛÛXİ	Ëˆ]Nˆ	ÒÛÛZÉËˆXY[™Îˆ	ÓX\šH\šX[™ÉËˆİX]Nˆ	ĞYH›ŞYZÈ]]H[™Ú[ˆY[X\OÈX[™ÚHØ^XH]Ø]Ø[ZØ]HØ[˜[[šK‰ËˆXÛÛˆ	ü'äë	ËˆÚ[™ˆ	ØÛÛXİ	ËˆK—B