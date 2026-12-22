# Interactive Birthday Landing Page Template

Website landing page ulang tahun interaktif berbasis **HTML5, CSS3 modular, dan Vanilla JavaScript (ES6+)** tanpa framework, siap deploy statis ke **Vercel**.

## Struktur Project

```text
birthday-landing-page/
├── DESIGN.md
├── index.html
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
│   └── responsive.css
└── js/
    ├── config.js
    ├── main.js
    ├── animations.js
    └── interactions.js
```

## Kustomisasi Cepat

1. **Teks, Surat, Nama, & Daftar Foto**: Edit `js/config.js`.
2. **Warna & Tipografi**: Edit `css/variables.css`.
3. **Lagu Latar (`.mp3`)**: Simpan file MP3 di `assets/music/happy-birthday.mp3` (atau ubah path `src` di `js/config.js`).

## Preview Lokal & Deploy ke Vercel

- Buka dengan server lokal sederhana (agar ES Module `type="module"` berjalan):
  ```bash
  npx serve .
  ```
- Push repository ini ke GitHub, lalu import ke **Vercel** (Framework Preset: **Other**, Build Command kosong, Output Directory `.`).
