# Design System — Personalized Birthday Landing Page (`Kamu`)

> Dokumen ini merupakan **Phase 2 — Design System** yang disusun berdasarkan hasil observasi website referensi (`chocolate-tone-747444.framer.app`) dan disesuaikan dengan preferensi personalisasi: **Bahasa Indonesia (gaya hangat & santai aku–kamu)**, **tema warna Pink & Ungu**, **foto cutout masa kecil transparan pada Hero**, dan **penutup Section 05 tanpa kue & lilin (Opsi A)**.

---

## 1. Tech & Architecture Principles

- **Stack**: Native HTML5, CSS3 modular (tanpa Tailwind/CSS framework), Vanilla JavaScript ES6+ (tanpa React/Vue/Next.js).
- **Navigasi & Arsitektur Tampilan (Opsi B — View Switcher)**: Section 01 (`Birthday Wall`) berfungsi sebagai **Halaman Utama** (`#beranda`) dengan **1 tombol `Lanjut →`** di bawah `MusicPill`. Section 02–04 memiliki panah kecil `←` di kiri atas dan tombol `Lanjut →` di kanan atas; Section 05 memiliki `←` dan tombol akhir `← Beranda`. Perpindahan antar-tampilan dilakukan tanpa reload (via hash routing `#beranda`, `#memories`, `#wishes`, `#letter`, `#finale`) agar lagu di `MusicPill` tetap berjalan, dilengkapi *Mini Music Pill* di pojok kanan bawah saat di tampilan lain.
- **Kustomisasi Terpusat**: Seluruh konten teks, nama penerima (`Kamu`), nama pengirim, daftar lagu, caption, surat, dan daftar foto dikelola melalui `js/config.js`.
- **Styling Terpusat**: Seluruh warna, tipografi, radius, shadow, dan timing animasi dikelola melalui `css/variables.css`.
- **Hosting**: Static deployment siap Vercel via GitHub repository.

---

## 2. Color Palette & CSS Tokens

### A. Core Brand & Text Tokens

| Token CSS | Hex / Value | Penggunaan |
|---|---|---|
| `--color-text-primary` | `#4B1D52` | Teks utama pada seluruh section terang (Sec 01–04) & teks di atas tombol Rose Pink |
| `--color-text-muted` | `rgba(75, 29, 82, 0.72)` | Label eyebrow sekunder & teks instruksi ringan |
| `--color-accent-rose` | `#F4B8D4` | Primary button (`Kembali ke atas ↑`, kontrol aktif/hover) |
| `--color-accent-plum` | `#9B4D96` | Highlight, ikon, fokus aksesibilitas, aksen dekoratif |
| `--color-flip-back` | `#F3D5EA` | Background sisi belakang kartu Flip Memory (Sec 03) |
| `--color-music-pill` | `#5E275F` | Base background glassmorphism komponen MusicPill (Sec 01) |
| `--color-dark-bg` | `#22132D` | Background Section 05 (Candlelit / Twilight Finale) |
| `--color-finale-primary` | `#FFEAF4` | Teks utama (judul & closing note) di Section 05 |
| `--color-finale-secondary` | `#DFC3F2` | Eyebrow & footer credit di Section 05 |

### B. Section Backgrounds & Surfaces

| Token CSS | Hex / Value | Penggunaan |
|---|---|---|
| `--bg-sec-01` | `#FDF0F6` | Background Section 01 (Birthday Wall / Hero) — *Soft Blush Pink* |
| `--bg-sec-02` | `#F1E8FB` | Background Section 02 (Scrapbook) — *Soft Lavender* |
| `--bg-sec-03` | `#FDF0F6` | Background Section 03 (Turn a Memory) — *Soft Blush Pink* |
| `--bg-sec-04` | `#F6EEFA` | Background Section 04 (Birthday Letter) — *Pale Lilac Cream* |
| `--bg-sec-05` | `#22132D` | Background Section 05 (Twilight Finale) — *Deep Twilight Purple* |
| `--surface-paper` | `#FFFDFB` | Frame polaroid & sisi depan Flip Card |
| `--surface-tape` | `rgba(217, 191, 230, 0.72)` | Masking tape semi-transparan di atas polaroid |
| `--surface-clothespin` | `#C4A484` | Penjepit kayu pada hanging photo wall (Sec 05) |
| `--color-clothesline` | `rgba(223, 195, 242, 0.45)` | Tali gantungan horizontal di Sec 05 |

### C. Glassmorphism & Shadows

- **MusicPill Glass**:
  - Background: `#5E275F` dengan radial highlights (`rgba(255,255,255,0.22)`, `rgba(244,184,212,0.20)`, `rgba(180,140,255,0.18)`)
  - Backdrop: `blur(18px) saturate(1.4)`
  - Border: `1.2px solid rgba(255, 255, 255, 0.30)`
  - Shadow: `0 12px 40px rgba(34, 19, 45, 0.28)`
  - Progress Bar Fill: `linear-gradient(90deg, rgba(255, 234, 244, 0.95), #F4B8D4)`
- **Polaroid Shadow**: `0 2px 4px rgba(75, 29, 82, 0.08), 0 12px 24px rgba(75, 29, 82, 0.14)`
- **Flip Card Shadow**: `0 10px 25px rgba(75, 29, 82, 0.13)`
- **Hero Cutout Soft Drop Shadow**: `drop-shadow(0 14px 28px rgba(75, 29, 82, 0.16))`

---

## 3. Typography System

### A. Font Families (Google Fonts)
1. **Display & Editorial Serif**: `'Fraunces', Georgia, serif` (Weight: `400`, `600`)
2. **Handwriting / Personal Touch**: `'Caveat', cursive` (Weight: `500`)
3. **Micro Labels & Eyebrows**: `'DM Sans', system-ui, sans-serif` (Weight: `400`, `500`)
4. **UI Controls (MusicPill & Buttons)**: `'Inter', 'DM Sans', system-ui, sans-serif` (Weight: `400`, `500`, `600`)

### B. Type Scale

| Role | Font Family | Weight | Desktop Size | Mobile Size | Line Height | Letter Spacing |
|---|---|---|---|---|---|---|
| Hero H1 | `Fraunces` | `600` | `clamp(52px, 7vw, 100px)` | `52px` | `1.0` | `-0.01em` |
| Finale H2 (Sec 05) | `Fraunces` | `600` | `clamp(40px, 5vw, 72px)` | `40px` | `1.1` | `0` |
| Scrapbook H2 (Sec 02) | `Fraunces` | `600` | `clamp(38px, 4.5vw, 64px)` | `38px` | `1.1` | `0` |
| Flip Cards H2 (Sec 03) | `Fraunces` | `600` | `clamp(34px, 4vw, 54px)` | `34px` | `1.1` | `0` |
| Letter Body (Sec 04) | `Fraunces` | `400` | `clamp(23px, 3vw, 34px)` | `23px` | `1.65` | `0` |
| Hidden Scrapbook Msg | `Caveat` | `500` | `clamp(38px, 4.5vw, 64px)` | `38px` | `1.2` | `0` |
| Letter Greeting | `Caveat` | `500` | `clamp(42px, 4.2vw, 60px)` | `42px` | `1.2` | `0` |
| Hero Subtitle | `Caveat` | `500` | `clamp(28px, 3vw, 44px)` | `28px` | `1.2` | `0` |
| Letter Sign-off | `Caveat` | `500` | `clamp(28px, 2.5vw, 36px)` | `28px` | `1.2` | `0` |
| Finale Closing | `Caveat` | `500` | `30px` | `26px` | `1.2` | `0` |
| Flip Card Back Note | `Caveat` | `500` | `27px` | `25px` | `1.25` | `0` |
| Flip Card Front Caption | `Caveat` | `500` | `26px` | `24px` | `1.2` | `0` |
| Instruction / Scroll Prompt | `Caveat` | `500` | `24px` | `22px` | `1.2` | `0` |
| Polaroid Caption | `Caveat` | `500` | `22px` | `19px` | `1.0` | `0` |
| Section Eyebrow | `DM Sans` | `400` | `11px` | `11px` | `1.5` | `2px` (uppercase) |
| Footer Credit | `DM Sans` | `400` | `10px` | `10px` | `1.5` | `2px` (uppercase) |

---

## 4. Spacing & Layout Guidelines

### A. Container Widths
- **Hero Content (`Sec 01`)**: `max-width: 1120px`, centered flex column, `gap: 20px`.
- **Standard Sections (`Sec 02`, `Sec 03`, `Sec 05` header/footer)**: `max-width: 1080px`, centered.
- **Editorial Letter (`Sec 04`)**: `max-width: 800px`, left-aligned (`align-items: flex-start`), `gap: 40px`.
- **Edge-to-Edge Hanging Wall (`Sec 05`)**: `width: 100%`, full-bleed tanpa max-width.

### B. Section Paddings

| Section | Desktop (`>= 1200px`) | Tablet (`810px–1199px`) | Mobile (`<= 809px`) |
|---|---|---|---|
| `01 • Birthday Wall` | `32px 32px 56px` | `32px 32px 56px` | `48px 24px` |
| `02 • The Scrapbook` | `80px 32px` | `80px 32px` | `48px 24px` |
| `03 • Turn a Memory` | `80px 32px` | `80px 32px` | `48px 24px` |
| `04 • A Birthday Letter` | `90px 32px 100px` | `90px 32px 100px` | `48px 24px` |
| `05 • One Last Wish` | `70px 0 48px` | `64px 0 48px` | `48px 0 40px` |

---

## 5. Component Guidelines

### A. Hero Centerpiece Cutout (Pengganti Kue SVG di Sec 01)
- Menggunakan foto masa kecil `Kamu` yang sudah dihapus background hijaunya menjadi PNG/WebP transparan.
- **Placement & Style (Opsi 1 — Soft Fade di atas MusicPill)**:
  - Lebar container: `~320px–380px` desktop, `~220px–250px` mobile.
  - Posisi berada di tengah *Pinned Photo Wall*, bagian bawah menyentuh / duduk tepat di atas batas atas *MusicPill*.
  - Bagian terbawah gambar diberi soft fade menggunakan CSS mask (`mask-image: linear-gradient(to bottom, #000 78%, transparent 100%)`) agar potongan bahu/baju menyatu mulus ke latar `#FDF0F6`.
  - Dikelilingi 4 polaroid miring di desktop (`-12deg`, `+10deg`, `+7deg`, `-8deg`) dan 2 polaroid di mobile (`Wall photo 03` & `04` disembunyikan di mobile agar tidak padat).

### B. Polaroid Frame (Sec 01, Sec 02, Sec 05)
- Background `#FFFDFB`, `padding: 10px 10px 14px`, foto `object-fit: cover`.
- **Masking Tape** (Sec 01 & Sec 02): `65px × 22px`, background `--surface-tape`, posisi `top: -9px; left: 50%; transform: translateX(-50%) rotate(-5deg)`.
- **Clothespin** (Sec 05): `10px × 25px`, background `--surface-clothespin`, `border-radius: 2px`, posisi `top: -15px; left: 50%; transform: translateX(-50%)`.
- **Draggable Variant (Sec 02)**: `cursor: grab` / `grabbing`, `touch-action: none`, `user-select: none`, mendukung pointer drag 2D bebas di atas stage (`h: 750px` desktop, `850px` tablet, `987px` mobile) untuk membuka pesan tersembunyi di tengah.

### C. MusicPill Glass Player (Sec 01)
- Ukuran: `width: 420px; max-width: 100%; min-height: 128px; border-radius: 32px; padding: 20px 24px`.
- Isi: Album thumbnail (`80×80px`, `border-radius: 14px`), judul lagu (dengan marquee otomatis jika panjang), nama artis/catatan singkat, tombol `Previous` / `Play-Pause` / `Next` (`36×36px` bulat), dan progress bar interaktif (`height: 8px`, bisa diklik untuk seek) beserta timestamp `0:00 / durasi`.
- Terhubung dengan `<audio>` native HTML5 memakai file musik di `assets/music/` (atau fallback Web Audio chime lembut jika audio belum diisi).

### D. 3D Flip Memory Card (Sec 03)
- Grid 3 kolom desktop (`repeat(3, minmax(240px, 1fr))`, `gap: 32px`), tablet `repeat(3, minmax(180px, 1fr))` (`gap: 20px`), mobile stack vertikal (`gap: 35px`).
- Kemiringan kartu default: Kartu 1 `-3deg`, Kartu 2 `+4deg`, Kartu 3 `-3deg` (saat di-hover/dibuka tetap halus).
- **Front**: `#FFFDFB`, foto `height: 260px`, caption `Caveat 26px`.
- **Back**: `#F3D5EA`, teks catatan `Caveat 27px` rata tengah vertikal & horizontal.
- Implementasi aksesibel dengan `<button>` / `aria-pressed` dan `perspective: 1200px` + `transform-style: preserve-3d`.

### E. Peelable Decorative Stickers (12 stiker singkat aesthetic)
- Tersebar di tepi section sebagai elemen interaktif ringan yang bisa ditarik/dikupas atau digeser (`canvas` / SVG + pointer & keyboard `Space` + `Arrow`).
- Ukuran: `220×220px` desktop, `180×180px` tablet, `150×150px` mobile (offset `-25px` dari tepi layar).
- Label singkat aesthetic berbahasa Indonesia: misal `SPESIAL`, `KENANGAN`, `HALO KAMU`, `CATATAN`, `SIMPAN INI`, `RAHASIA`, `UNTUKMU`, `BAB BARU`.

### F. Twilight Finale (Sec 05 — Opsi A Tanpa Kue & Lilin)
- Header inset (`04 / PENUTUP MANIS` — `"Satu kejutan terakhir"`).
- **Hanging Clothesline Marquee**: Full-bleed `height: 270px`, tali horizontal tipis di atas, 6 foto polaroid unik (`175px` lebar, `opacity: 0.88`, `gap: 42px`) diduplikasi untuk infinite smooth loop.
- **Closing Block**:
  - Ucapan penutup (`Caveat 30px`, `#FFEAF4`)
  - Primary Button `"Kembali ke atas ↑"` (`background: #F4B8D4`, `color: #4B1D52`, `padding: 14px 28px`, `border-radius: 30px`, smooth scroll ke atas)
  - Footer Credit (`DM Sans 10px`, `#DFC3F2`, uppercase `letter-spacing: 2px`)

---

## 6. Animation & Motion Guidelines

| Animasi | Target | Trigger | Teknik & Timing |
|---|---|---|---|
| **Entrance Subtle Fade-Up** | Hero title, subtitle, polaroid wall | Initial page load | CSS `@keyframes` / transition (`opacity` + `translateY(14px -> 0)`), `600ms cubic-bezier(0.22, 1, 0.36, 1)`, stagger `80ms` |
| **Hero Cutout Float** | Foto cutout masa kecil `Kamu` | Continuous idle | CSS `@keyframes` sangat halus (`translateY(0 -> -6px -> 0)`), `5s ease-in-out infinite` |
| **Marquee Judul Lagu** | Track title MusicPill (jika overflow) | Continuous saat play | CSS `@keyframes` `12s linear 1.2s infinite` |
| **Progress Bar** | MusicPill bar | Audio `timeupdate` | `transition: width 0.27s cubic-bezier(0.4, 1, 0.7, 1)` |
| **Scrapbook Drag** | 10 Polaroid Sec 02 | Pointer down/move/up | JS `PointerEvent` update `translate3d` + scale `1.03` & shadow lebih dalam saat diangkat |
| **3D Card Flip** | 3 Kartu Sec 03 | Click / Enter / Space | CSS `transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)` (`rotateY(180deg)`) |
| **Word-by-Word Reveal** | 30+ kata surat Sec 04 | Scroll position | `requestAnimationFrame` scroll progress -> word `opacity: 0.16` hingga `1.0` |
| **Clothesline Loop** | Hanging Wall Sec 05 | Continuous idle | CSS `@keyframes` `translateX(0 -> -50%)`, `28s linear infinite` (pause on hover optional) |
| **Reduced Motion** | Seluruh animasi | `@media (prefers-reduced-motion: reduce)` | Matikan animasi continuous/float/marquee, tampilkan teks surat penuh (`opacity: 1`), pertahankan state change instan |

---

## 7. Responsive Breakpoints

- **Desktop**: `min-width: 1200px`
- **Tablet**: `810px` – `1199.98px`
- **Mobile (Priority Experience)**: `max-width: 809.98px`
  - Pastikan tidak ada `horizontal overflow` (`overflow-x: clip` pada wrapper section/clothesline).
  - Target sentuh tombol & flip card minimal `44×44px`.
  - Pastikan drag scrapbook di mobile memakai `touch-action: none` hanya pada kartu (bukan container stage), sehingga user tetap bisa scroll halaman dengan nyaman di area kosong.

---

## 8. Copywriting Tone (Hangat & Santai Aku–Kamu)

Contoh copy default untuk `js/config.js` (mudah diubah kapan saja):
- **Sec 01**: `SEBUAH PERAYAAN KECIL` / `Selamat Ulang Tahun, Kamu!` / `Semoga harimu penuh hal-hal manis` / `Scroll ke bawah buat baca ucapanku ↓`
- **Sec 02**: `01 / KENANGAN KITA` / `Hari yang layak dirayakan` / `Geser foto-fotonya buat nemuin pesan rahasia.` / Pesan di balik foto: `"Setiap momen bareng kamu selalu punya tempat spesial di ceritaku."`
- **Sec 03**: `02 / HARAPAN KECIL` / `Doa & ucapan, khusus buat kamu` / `Ketuk kartunya buat lihat pesan di baliknya.`
- **Sec 04**: `03 / SURAT UNTUKMU` / `Untuk Kamu,` / *[Isi surat personal]* / `Dengan penuh sayang,`
- **Sec 05**: `04 / PENUTUP MANIS` / `Satu kejutan terakhir` / `Semoga ulang tahunmu dipenuhi semua hal yang kamu cintai!` / `Kembali ke atas ↑` / `DIBUAT DENGAN CINTA • [NAMA KAMU]`
