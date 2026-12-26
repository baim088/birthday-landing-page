# Interactive Birthday Landing Page Template

Website landing page ulang tahun interaktif berbasis **HTML5, CSS3 modular, dan Vanilla JavaScript (ES6+)** tanpa framework, siap deploy statis ke **Vercel** — lengkap dengan halaman pembuka (*intro gate*), scrapbook interaktif, kartu ucapan flip 3D, surat animasi amplop, arsip rahasia, dan halaman undangan (`/invite`).

## Struktur Project

```text
birthday-landing-page/
├── DESIGN.md
├── index.html
├── invite.html
├── vercel.json
├── README.md
├── assets/
│   ├── images/
│   │   ├── placeholders/hero-cutout.svg
│   │   └── placeholders/
│   ├── music/
│   │   └── happy-birthday.mp3
│   └── icons/
├── css/
│   ├── variables.css
│   ├── style.css
│   ├── animations.css
│   ├── responsive.css
│   └── invite.css
└── js/
    ├── config.js
    ├── main.js
    ├── animations.js
    ├── interactions.js
    └── invite.js
```

## Kustomisasi Cepat

1. **Teks, Surat, Nama, Daftar Foto, & Undangan (`/invite`)**: Edit `js/config.js`.
2. **Warna & Tipografi**: Edit `css/variables.css`.
3. **Lagu Latar (`.mp3`)**: Simpan file MP3 di `assets/music/happy-birthday.mp3` (atau ubah path `src` di `js/config.js`).
4. **Halaman `/invite`**: Akses lewat tombol di bagian akhir (`#finale`) atau langsung `/invite`.

## Preview Lokal & Deploy ke Vercel

- Buka dengan server lokal sederhana (agar ES Module `type="module"` berjalan):
  ```bash
  npx serve .
  ```
- Push repository ini ke GitHub, lalu import ke **Vercel** (Framework Preset: **Other**, Build Command kosong, Output Directory `.`). Konfigurasi `cleanUrls: true` di `vercel.json` otomatis membuat `/invite` bisa dibuka tanpa `.html`.
