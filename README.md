# Portofolio Anwar Ibrahim

Website portofolio pribadi bergaya game platform side-scrolling. Pengunjung berjalan ke kanan melewati 7 level: perkenalan diri, skill, proyek kampus, undangan digital, proyek pondok, kasir & toko, lalu kontak. Ada zona bonus "Lain-lain" untuk proyek tambahan.

Dibuat dengan React + TypeScript + Vite.

## Cara bermain

- **Laptop:** scroll mouse, tekan tombol panah kiri/kanan (atau A/D) untuk berjalan. Spasi, panah atas, atau W untuk lompat. Pilih level dari menu di kanan atas untuk melompat langsung.
- **HP:** geser layar ke kiri/kanan, atau tahan tombol ◀ ▶ di kanan bawah. Tombol ▲ untuk lompat.
- Klik papan proyek untuk membuka detail dan tautannya.

## Tautan terbit

- Preview publik: https://portofolio-anwar-ibrahim-r7s7he-preview.freebuff.site
- GitHub Pages: https://anwarib17.github.io/portofolio-anwar-ibrahim/ (terbit otomatis setiap push ke branch `main`)
- Repositori: https://github.com/AnwarIb17/portofolio-anwar-ibrahim
- Info situs lain ada di `SITE.md`.

## Cara menjalankan

Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev
```

Buka `http://localhost:3002`.

Untuk membuat versi siap unggah:

```bash
npm run build
npm run preview
```

## Mengedit data

Semua teks, gambar, dan tautan ada di **`src/data/projects.ts`**.

- `profile` — nama, asal, tanggal lahir, peran, perkenalan, dan kontak.
- `categories` — daftar kategori dan proyek di dalamnya.
- `skills` dan `skillsNote` — nama kemampuan dan angka 0–100 (tampil sebagai tanaman di Level 2).
- `levels` — urutan level game, judul tiap level, dan kategori mana yang dipakai.
- `comingSoon` — teks kartu kosong di kategori "Lain-lain".

Aturan singkat:

1. Tulis `""` (string kosong) kalau data belum ada. Website menampilkan "Belum diisi".
2. Tanda `placeholder: true` menampilkan label "Data contoh" di kartu proyek. Ganti ke `false` setelah data asli diisi.
3. Gambar disimpan di `public/images/`. Ganti file `.svg` dengan gambar asli (misalnya `.jpg` atau `.png`), lalu ubah path di data. Contoh: `"images/away-fotocopy.jpg"`.

## Data yang sudah diisi

- **Undangan Isra Mi'raj Tajalliddin**: judul, deskripsi, tangkapan layar asli, dan tautan demo ke undangan yang sudah terbit.
- **Away Fotocopy — Toko ATK & Fotocopy**: deskripsi fitur, tangkapan layar asli, dan tautan demo ke aplikasi yang sudah terbit.
- **Kontak**: email, nomor WhatsApp, dan profil GitHub Anwar.

Tautan demo memakai alamat preview publik situs masing-masing. Ganti ke alamat produksi kalau situsnya sudah dipublish ke produksi.

## Data yang perlu diisi Anwar

1. **Foto atau tangkapan layar asli** untuk Proyek Kampus dan Proyek Pondok, disimpan di `public/images/`.
2. **Tautan repositori** tiap proyek (`links[].url` dengan `kind: 'repo'`). Isi kalau repositorinya ada dan boleh dibuka publik.
3. **Skill asli** di `skills`: ganti nama kemampuan dan angka 0–100 (angka sekarang masih perkiraan).
4. **Data Proyek Kampus dan Proyek Pondok**: ganti judul, deskripsi, gambar, dan tautan. Keduanya masih placeholder.
5. **Proyek tambahan** untuk kategori "Lain-lain": tambahkan objek proyek baru ke `projects` di kategori tersebut.
6. **Teks perkenalan** (`profile.intro`, `profile.about`, `profile.role`) jika ingin disesuaikan.
7. Setelah data pengganti diisi, ubah `placeholder: true` menjadi `placeholder: false` di proyek tersebut.
