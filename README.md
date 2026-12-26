# Interactive Birthday Landing Page

> **Live Demo:** [https://demo-bday.vercel.app](https://demo-bday.vercel.app)

[![Preview Halaman Beranda](docs/preview.png)](https://demo-bday.vercel.app)

Template website ucapan ulang tahun interaktif berbasis **HTML5, CSS3 modular, dan Vanilla JavaScript (ES6+)** tanpa framework maupun proses build. Seluruh konten (nama, foto, lagu, doa, surat, hingga undangan) cukup diubah dari satu file konfigurasi sehingga mudah dikustomisasi dan siap langsung di-deploy ke **Vercel**.

---

## Fitur Utama

Website ini terdiri dari beberapa bagian interaktif yang berurutan:

1. **Welcome Gate (`#intro-gate`)** — Halaman pembuka dengan tombol hati untuk memulai kejutan sekaligus menyalakan musik.
2. **Halaman Beranda / Birthday Wall (`#birthday-wall`)** — Ucapan utama dengan polaroid dinding, ilustrasi *cutout*, stiker dekoratif yang bisa digeser, serta pemutar musik (*Music Pill*).
3. **Scrapbook (`#scrapbook`)** — Tumpukan foto polaroid yang dapat digeser (*drag & drop*) untuk menemukan pesan tersembunyi di baliknya.
4. **Kartu Doa 3D (`#flip-cards`)** — Kartu polaroid dengan animasi *flip* 3D saat diklik untuk membaca harapan dan ucapan.
5. **Surat Amplop (`#birthday-letter`)** — Amplop interaktif yang dapat dibuka untuk membaca surat panjang, lalu dilipat kembali.
6. **Twilight Finale (`#twilight-finale`)** — Galeri foto gantung berjalan (*clothesline marquee*) bernuansa malam lengkap dengan tombol menuju halaman undangan.
7. **Arsip Rahasia (`#secret-vault`)** — Galeri bonus (*easter egg*) yang terbuka melalui tombol *"jangan diklik 🤫"* di bagian footer.
8. **Halaman Undangan (`invite.html` / `/invite`)** — Halaman ajakan interaktif lengkap dengan kartu detail hari, jam, lokasi, dan tautan Google Maps.

---

## Cara Menjalankan di Komputer Lokal

Karena website ini menggunakan JavaScript **ES Modules** (`type="module"`), jalankan melalui **local server** (jangan dibuka langsung dengan klik dua kali file `index.html`).

Pilih salah satu cara berikut dari folder root proyek:

### Opsi 1 — Menggunakan Node.js (`npx`)
```bash
npx serve .
```

### Opsi 2 — Menggunakan Python
```bash
python -m http.server 8080
```

Setelah server berjalan, buka alamat yang tampil di terminal melalui browser (misalnya `http://localhost:8080` atau `http://localhost:3000`).

---

## Panduan Kustomisasi Cepat

Semua pengaturan konten utama dipusatkan agar kamu tidak perlu repot mengedit banyak file HTML.

| Bagian yang Ingin Diubah | File Tujuan | Keterangan |
| :--- | :--- | :--- |
| **Nama, ucapan, surat, daftar foto, stiker, & undangan** | `js/config.js` | Edit objek `SITE_CONFIG` (`meta`, `intro`, `hero`, `scrapbook`, `flipCards`, `letter`, `finale`, `secret`, `invite`). |
| **Foto & ilustrasi** | `assets/images/` | Simpan fotomu di folder ini, lalu perbarui path `src` di `js/config.js` (bawaan menggunakan SVG placeholder di `assets/images/placeholders/`). |
| **Lagu latar (`.mp3`)** | `assets/music/` & `js/config.js` | Taruh file MP3 (misal `happy-birthday.mp3`) di `assets/music/`, lalu isi `music.tracks[0].src` di `js/config.js`. Jika dikosongkan (`""`), pemutar musik otomatis memakai nada melodi pratinjau bawaan browser. |
| **Warna, font, & gaya visual** | `css/variables.css` | Tema bawaan menggunakan palet **Warm Butter & Sage**. Ubah token warna (termasuk intro, amplop, stiker, & konfeti), jenis font, *shadow*, atau durasi animasi langsung dari satu file ini. |

> **Tips:** Untuk membuka halaman undangan secara langsung saat menguji, klik tombol **"Buka undangan spesial ✨"** di akhir halaman (`#twilight-finale`) atau akses `invite.html` (`/invite` saat sudah di-deploy di Vercel).

---

## Struktur Proyek

```text
birthday-landing-page/
├── index.html                    # Halaman utama (intro gate hingga arsip rahasia)
├── invite.html                   # Halaman undangan spesial (/invite)
├── vercel.json                   # Konfigurasi clean URLs untuk Vercel
├── DESIGN.md                     # Catatan sistem desain & tata letak
├── README.md                     # Dokumentasi proyek
├── docs/
│   └── preview.png               # Screenshot pratinjau halaman beranda
├── assets/
│   ├── images/
│   │   └── placeholders/         # SVG bawaan (hero-cutout, album-cover, photo-01..06)
│   └── music/
│       └── README.md             # Petunjuk penambahan file audio MP3
├── css/
│   ├── variables.css             # Token warna, tipografi, shadow, dan durasi animasi
│   ├── style.css                 # Gaya utama semua section
│   ├── animations.css            # Keyframes dan transisi interaktif
│   ├── responsive.css            # Penyesuaian tampilan mobile & tablet
│   └── invite.css                # Gaya khusus halaman undangan
└── js/
    ├── config.js                 # Pusat konfigurasi konten & personalisasi
    ├── main.js                   # Entrypoint rendering halaman utama
    ├── animations.js             # Animasi masuk & transisi surat
    ├── interactions.js           # Logika pemutar musik, drag polaroid, flip card, & navigasi
    └── invite.js                 # Logika interaktif halaman undangan
```

---

## Deploy ke Vercel

Proyek ini murni statis sehingga bisa langsung di-deploy secara gratis ke **Vercel**:

1. Push repository ini ke GitHub.
2. Buka [Vercel](https://vercel.com/) → **Add New Project** → pilih repository ini.
3. Gunakan pengaturan berikut:
   - **Framework Preset:** `Other`
   - **Build Command:** *(kosongkan)*
   - **Output Directory:** `.`
4. Klik **Deploy**.

File `vercel.json` sudah menyertakan `"cleanUrls": true` sehingga halaman undangan otomatis dapat diakses lewat alamat `/invite` tanpa ekstensi `.html`.

---

## Teknologi yang Digunakan

- **HTML5** semantik
- **CSS3** modular (CSS Variables, Flexbox, Grid, 3D Transform)
- **Vanilla JavaScript (ES6+ Modules)** tanpa library atau framework eksternal
- **Google Fonts** (`Fraunces`, `Caveat`, `DM Sans`, `Inter`)
