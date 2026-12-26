/**
 * ==========================================================================
 * Centralized Personalization Config — Interactive Birthday Landing Page Template
 * Edit file ini untuk mengganti nama, lagu, foto, ucapan, surat, dan undangan.
 * ==========================================================================
 */

export const SITE_CONFIG = {
  meta: {
    pageTitle: "Selamat Ulang Tahun!",
    recipientName: "Kamu",
    senderName: "Seseorang",
    footerCredit: "UNTUKMU • HARI SPESIAL",
  },

  intro: {
    title: "Haii, ada kejutan kecil buat kamu",
    subtitle: "nyalain lagunya dulu yaa",
    buttonAriaLabel: "Klik untuk membuka kejutan",
  },

  hero: {
    eyebrow: "SPECIAL DAY",
    title: "Selamat Ulang Tahun, Kamu!",
    subtitle: "Semoga hal-hal baik selalu menghampiri yaa",
    nextButtonLabel: "Lanjut →",
    nextTarget: "scrapbook",
    cutoutImage: {
      src: "assets/images/placeholders/hero-cutout.svg",
      fallbackSrc: "assets/images/placeholders/hero-cutout.svg",
      alt: "Ilustrasi ulang tahun",
    },
    wallPhotos: [
      {
        id: "wall-01",
        src: "assets/images/placeholders/photo-03.svg",
        alt: "Foto kenangan 1",
        caption: "Hari spesialmu",
      },
      {
        id: "wall-02",
        src: "assets/images/placeholders/photo-01.svg",
        alt: "Foto kenangan 3",
        caption: "Waktunya dirayakan!",
      },
      {
        id: "wall-03",
        src: "assets/images/placeholders/photo-02.svg",
        alt: "Foto kenangan 2",
        caption: "Senyum favoritku",
      },
    ],
  },

  music: {
    tracks: [
      {
        title: "Happy Birthday — Instrumental",
        artist: "Music Box",
        src: "",
        cover: "assets/images/placeholders/album-cover.svg",
      },
    ],
  },

  scrapbook: {
    eyebrow: "01 / MEMORIES",
    title: "Hari yang spesial",
    instruction: "Coba deh geser foto-fotonya",
    hiddenMessage: "Terima kasih sudah selalu ada di ceritaku.",
    photos: [
      { id: "mem-01", src: "assets/images/placeholders/photo-01.svg" },
      { id: "mem-02", src: "assets/images/placeholders/photo-02.svg" },
      { id: "mem-03", src: "assets/images/placeholders/photo-03.svg" },
      { id: "mem-04", src: "assets/images/placeholders/photo-04.svg" },
      { id: "mem-05", src: "assets/images/placeholders/photo-05.svg" },
      { id: "mem-06", src: "assets/images/placeholders/photo-06.svg" },
      { id: "mem-07", src: "assets/images/placeholders/photo-01.svg" },
      { id: "mem-08", src: "assets/images/placeholders/photo-02.svg" },
    ],
  },

  flipCards: {
    eyebrow: "02 / WISHES",
    title: "Doa buat kamu",
    instruction: "Coba klik kartunya",
    cards: [
      {
        id: "flip-01",
        src: "assets/images/placeholders/photo-04.svg",
        frontCaption: "Harapan pertama",
        backMessage:
          "Semoga harimu penuh tawa, kejutan manis, dan hal-hal kecil yang bikin kamu senyum.",
      },
      {
        id: "flip-02",
        src: "assets/images/placeholders/photo-05.svg",
        frontCaption: "Untuk langkahmu",
        backMessage:
          "Semoga semua mimpi dan rencana yang lagi kamu kejar pelan-pelan dimudahkan.",
      },
      {
        id: "flip-03",
        src: "assets/images/placeholders/photo-06.svg",
        frontCaption: "Selalu bahagia",
        backMessage:
          "Makasih sudah bikin banyak hari terasa lebih ringan. Selamat ulang tahun!",
      },
    ],
  },

  letter: {
    eyebrow: "03 / LETTER",
    greeting: "Untuk Kamu,",
    body: "Hari ini hari spesialmu, dan aku cuma mau bilang terima kasih sudah hadir dan bikin banyak hal terasa lebih baik.\n\nSemoga di usia yang baru ini kamu selalu sehat, bahagia, dikelilingi hal-hal baik, dan terus bertumbuh menuju semua impianmu.",
    signOff: "Dari seseorang,",
  },

  finale: {
    eyebrow: "04 / FINALE",
    title: "Satu lagi buat kamu",
    closingNote: "Semoga semua hal baik selalu menyertaimu!",
    hangingPhotos: [
      { id: "hang-01", src: "assets/images/placeholders/photo-01.svg" },
      { id: "hang-02", src: "assets/images/placeholders/photo-02.svg" },
      { id: "hang-03", src: "assets/images/placeholders/photo-03.svg" },
      { id: "hang-04", src: "assets/images/placeholders/photo-04.svg" },
      { id: "hang-05", src: "assets/images/placeholders/photo-05.svg" },
      { id: "hang-06", src: "assets/images/placeholders/photo-06.svg" },
      { id: "hang-07", src: "assets/images/placeholders/photo-01.svg" },
      { id: "hang-08", src: "assets/images/placeholders/photo-02.svg" },
      { id: "hang-09", src: "assets/images/placeholders/photo-03.svg" },
      { id: "hang-10", src: "assets/images/placeholders/photo-04.svg" },
    ],
  },

  stickers: [
    "SPESIAL",
    "MEMORIES",
    "HALO KAMU",
    "CATATAN",
    "SIMPAN INI",
    "RAHASIA",
    "UNTUKMU",
    "BAB BARU",
    "SELAMAT",
    "MANIS",
    "HARI INI",
    "WISHES",
  ],

  secret: {
    triggerLabel: "jangan diklik 🤫",
    eyebrow: "BONUS",
    title: "Ketauan kepo 🤭",
    subtitle: "Arsip rahasia yang bisa kamu isi foto-foto random.",
    photos: [
      { id: "sec-01", src: "assets/images/placeholders/photo-01.svg" },
      { id: "sec-02", src: "assets/images/placeholders/photo-02.svg" },
      { id: "sec-03", src: "assets/images/placeholders/photo-03.svg" },
      { id: "sec-04", src: "assets/images/placeholders/photo-04.svg" },
      { id: "sec-05", src: "assets/images/placeholders/photo-05.svg" },
      { id: "sec-06", src: "assets/images/placeholders/photo-06.svg" },
      { id: "sec-07", src: "assets/images/placeholders/photo-01.svg" },
      { id: "sec-08", src: "assets/images/placeholders/photo-02.svg" },
      { id: "sec-09", src: "assets/images/placeholders/photo-03.svg" },
      { id: "sec-10", src: "assets/images/placeholders/photo-04.svg" },
    ],
  },

  invite: {
    triggerLabel: "Buka undangan spesial ✨",
    askPhoto: "assets/images/placeholders/photo-01.svg",
    askEyebrow: "BIRTHDAY SPECIAL",
    askTitle: "Mau jalan bareng aku nggak?",
    askSubtitle: "janji bakal seru deh, ikut aja duluu 🤭",
    yesLabel: "Mauuu ❤️",
    noLabel: "Nggak dulu",
    card: {
      eyebrow: "DATE INVITATION",
      scriptTitle: "Celebrating Your",
      highlightTitle: "Special Day",
      recipientLine: "SPECIAL COFFEE DATE • FOR YOU",
      paragraphs: [
        "Aku pengen ngajak kamu jalan berdua sebentar buat ngerayain hari spesialmu, ngobrol santai sambil ngopi sore.",
        "Luangin waktumu yaa, ditunggu banget!",
      ],
      dateLabel: "SABTU",
      dateValue: "28 Des 2026",
      timeLabel: "JAM",
      timeValue: "16.00 WIB",
      placeLabel: "COFFEE SHOP",
      placeValue: "Jakarta Pusat",
      mapsLabel: "Cek di Maps",
      mapsUrl: "https://maps.google.com/?q=Jakarta+Pusat",
    },
  },
};
