# Portofolio Anwar Ibrahim — Interactive Game Portfolio

Portofolio interaktif bergaya game petualangan bertingkat (7 level + zona bonus "Lain-lain") milik **Anwar Ibrahim**, mahasiswa Teknik Informatika (TI) ITG. Pengunjung berjalan ke kanan melewati tiap level sambil mendengarkan efek suara langkah dan lompatan. Isi levelnya: perkenalan diri, tanaman kemampuan (skill), proyek kampus, undangan digital, proyek pondok pesantren, aplikasi kasir & toko, lalu kontak.

Dibuat dengan React, TypeScript, Vite, CSS, dan PWA.

## Alamat produksi

- GitHub Pages: https://anwarib17.github.io/portofolio-anwar-ibrahim/
- Freebuff: https://portofolio-anwar-ibrahim-r7s7he.freebuff.site/

GitHub Pages terbit otomatis setiap ada push ke branch `main` lewat `.github/workflows/deploy.yml`.

## Coba / demo

- Freebuff preview (kalau masih aktif): https://portofolio-anwar-ibrahim-r7s7he-preview.freebuff.site
- Coba di komputer sendiri:

```bash
npm install
npm run dev
```

Buka `http://localhost:3002` di browser. Butuh Node.js 20 atau lebih baru.

Untuk membuat versi siap unggah:

```bash
npm run build
npm run preview
```

## Cara pakai

- **Jalan:** tekan tombol panah kiri/kanan (atau A/D), scroll mouse, atau geser layar di HP. Ada juga tombol ◀ ▶ di kanan bawah untuk HP.
- **Lompat:** tekan tombol panah atas (atau W/Spasi) di laptop, atau tombol ▲ di kanan bawah pada HP.
- **Menu lompat level:** klik menu level di kanan atas untuk langsung menuju level tertentu.
- **Detail proyek:** klik kartu proyek untuk membuka penjelasan dan tautannya.
- **Level 2 "Tanaman Kemampuan":** menampilkan 7 skill (React, TypeScript, HTML & CSS, PHP & MySQL, Git & GitHub, Supabase & backend, PWA & mode offline). Makin tinggi tanamannya, makin tinggi nilainya. Di HP, geser tanaman ke kiri untuk melihat semuanya.

## Teknologi

- React 19 + TypeScript
- Vite 7
- CSS biasa (tanpa framework), dengan efek suara dari Web Audio API
- PWA: situs portofolio ini sendiri berupa satu halaman statis; dukungan PWA (bisa dipasang dan jalan tanpa internet) dipakai pada proyek yang ditampilkan, misalnya Keuangan Pondok Tajalidin dan Away Fotocopy

## Struktur folder

```
.
├─ index.html                 Halaman utama
├─ public/
│  ├─ favicon.svg
│  └─ images/                 Tangkapan layar dan gambar proyek
├─ src/
│  ├─ App.tsx                 Logika game: level, jalan, lompat, menu
│  ├─ main.tsx                Titik masuk React + impor CSS
│  ├─ sfx.ts                  Efek suara jalan dan lompat
│  ├─ styles.css              Gaya utama
│  ├─ skills-mobile.css       Pengaturan jarak tanaman skill di layar HP
│  ├─ components/
│  │  ├─ PixelCharacter.tsx   Karakter pemain
│  │  └─ ProjectModal.tsx     Pop-up detail proyek
│  └─ data/
│     └─ projects.ts          SEMUA data proyek, skill, dan level
├─ .github/workflows/deploy.yml   Deploy otomatis ke GitHub Pages
├─ freebuff-sites-build/      Berkas manifest untuk deploy ke Freebuff
├─ SITE.md                    Catatan situs terbit
└─ vite.config.ts
```

### Mengubah data proyek dan skill

Semua teks, gambar, dan tautan ada di **`src/data/projects.ts`**:

- `profile` — nama, peran, asal, tanggal lahir, perkenalan, dan kontak.
- `categories` — daftar kategori dan proyek di dalamnya.
- `skills` — 7 skill beserta angka 0–100 (tampil sebagai tanaman di Level 2).
- `levels` — urutan level game, judul tiap level, dan kategori yang dipakai.
- `comingSoon` — teks kartu kosong di kategori "Lain-lain".

Aturan singkat:

1. Tulis `""` (string kosong) kalau data belum ada. Website menampilkan "Belum diisi".
2. Tanda `placeholder: true` menampilkan label "Data contoh" di kartu proyek. Ganti ke `false` setelah data asli diisi.
3. Gambar disimpan di `public/images/`. Ganti path di data kalau nama file berubah.

Setelah mengedit data, jalankan `npm run build`, lalu push ke `main` (GitHub Pages) dan deploy ulang ke Freebuff.

## Catatan

- Sebagian data proyek di `src/data/projects.ts` masih placeholder atau contoh, dan beberapa tautan repositori/demo belum diisi (misalnya tautan repo Undangan Isra Mi'raj).
- Tautan demo proyek yang sudah terbit masih memakai alamat preview. Ganti ke alamat produksi kalau situs proyeknya sudah dipublish.
- Tautan repositori proyek hanya diisi kalau repositorinya boleh dibuka publik.

## Lisensi

Belum ada lisensi untuk repositori ini. Semua hak cipta milik Anwar Ibrahim.
