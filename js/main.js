/**
 * ==========================================================================
 * Main Entrypoint — Interactive Birthday Landing Page Template
 * Menghubungkan config.js, rendering section, animasi, dan interaksi.
 * ==========================================================================
 */

import { SITE_CONFIG } from "./config.js";
import {
  initScrollLetterReveal,
  initEntranceAnimations,
} from "./animations.js";
import {
  initMusicPill,
  initPeelStickers,
  initScrapbookDrag,
  initFlipCards,
  initViewRouter,
  initInteractions,
} from "./interactions.js";

function createElement(tag, className, attrs = {}) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  Object.entries(attrs).forEach(([key, val]) => {
    if (val !== undefined && val !== null) el.setAttribute(key, val);
  });
  return el;
}

function createPolaroidCard(
  photo,
  extraClass = "",
  showCaption = true,
  loadingMode = "eager",
) {
  const figure = createElement("figure", `polaroid ${extraClass}`.trim());
  figure.style.margin = "0";

  const tape = createElement("span", "polaroid__tape", {
    "aria-hidden": "true",
  });
  const photoBox = createElement("div", "polaroid__photo");
  const img = createElement("img", "", {
    src: photo.src,
    alt: photo.alt || photo.caption || "Foto kenangan",
    loading: loadingMode,
    decoding: "async",
  });
  photoBox.appendChild(img);

  figure.append(tape, photoBox);

  if (showCaption && photo.caption) {
    const caption = createElement("figcaption", "polaroid__caption");
    caption.textContent = photo.caption;
    figure.appendChild(caption);
  }

  return figure;
}

function createStickerNode(label, modifierClass, variantIndex = 0) {
  const rootStyles = getComputedStyle(document.documentElement);
  const readVar = (name, fallback) =>
    rootStyles.getPropertyValue(name).trim() || fallback;
  const stroke = readVar("--sticker-stroke", "#FFFDF8");
  const palettes = [
    { fill: readVar("--sticker-fill-1", "#DCE5CC"), stroke },
    { fill: readVar("--sticker-fill-2", "#F1E3C2"), stroke },
    { fill: readVar("--sticker-fill-3", "#EBF0E1"), stroke },
  ];
  const palette = palettes[variantIndex % palettes.length];

  const wrapper = createElement("div", `peel-sticker ${modifierClass}`);
  const btn = createElement("button", "peel-sticker__btn", {
    type: "button",
    "aria-label": `Stiker dekoratif: ${label}. Seret atau tekan spasi untuk menggeser.`,
    "aria-pressed": "false",
  });

  const badge = createElement("span", "peel-sticker__badge");
  badge.innerHTML = `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path
        d="M60 6 L71 21 L88 13 L91 31 L109 32 L103 49 L117 60 L103 71 L109 88 L91 89 L88 107 L71 99 L60 114 L49 99 L32 107 L29 89 L11 88 L17 71 L3 60 L17 49 L11 32 L29 31 L32 13 L49 21 Z"
        fill="${palette.fill}"
        stroke="${palette.stroke}"
        stroke-width="4.5"
        stroke-linejoin="round"
      />
    </svg>
  `;

  const text = createElement("span", "peel-sticker__label");
  text.textContent = label;
  badge.appendChild(text);
  btn.appendChild(badge);
  wrapper.appendChild(btn);
  return wrapper;
}

function renderSection01Hero() {
  const wallEl = document.getElementById("pinned-photo-wall");
  const musicSlot = document.getElementById("music-pill-slot");
  const heroSection = document.getElementById("birthday-wall");

  if (wallEl) {
    wallEl.innerHTML = "";

    // 3 Polaroid di sekitar foto cutout
    SITE_CONFIG.hero.wallPhotos.forEach((photo, idx) => {
      const card = createPolaroidCard(
        photo,
        `wall-polaroid wall-polaroid--0${idx + 1}`,
      );
      wallEl.appendChild(card);
    });

    // Foto Cutout Transparan (Opsi 1: Soft Fade di atas MusicPill)
    const cutoutWrap = createElement(
      "div",
      "hero-cutout-wrap hero-cutout-float",
    );
    const picture = createElement("picture");
    const webpSource = createElement("source", "", {
      srcset: SITE_CONFIG.hero.cutoutImage.src,
      type: "image/webp",
    });
    const cutoutImg = createElement("img", "hero-cutout-img", {
      src: SITE_CONFIG.hero.cutoutImage.fallbackSrc,
      alt: SITE_CONFIG.hero.cutoutImage.alt,
      decoding: "async",
      fetchpriority: "high",
    });

    picture.append(webpSource, cutoutImg);
    cutoutWrap.appendChild(picture);
    wallEl.appendChild(cutoutWrap);
  }

  if (musicSlot) {
    const firstTrack = SITE_CONFIG.music.tracks[0];
    musicSlot.innerHTML = `
      <div class="music-pill" role="region" aria-label="Pemutar musik ulang tahun">
        <div class="music-pill__cover">
          <img
            src="${firstTrack.cover}"
            alt="Sampul lagu ${firstTrack.title}"
            onerror="if(this.dataset.fallback){this.src=this.dataset.fallback;this.removeAttribute('onerror');}"
            data-fallback="${firstTrack.fallbackCover || "assets/images/placeholders/album-cover.svg"}"
          />
        </div>
        <div class="music-pill__body">
          <div class="music-pill__header">
            <div class="music-pill__meta">
              <div class="music-pill__title-viewport">
                <span class="music-pill__title-inner" id="music-track-title">${firstTrack.title}</span>
              </div>
              <div class="music-pill__artist" id="music-track-artist">${firstTrack.artist}</div>
            </div>
            <div class="music-pill__controls">
              <button type="button" class="music-pill__btn" id="music-prev-btn" aria-label="Lagu sebelumnya">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/>
                </svg>
              </button>
              <button type="button" class="music-pill__btn music-pill__btn--play" id="music-play-btn" aria-label="Putar lagu">
                <svg id="music-play-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </button>
              <button type="button" class="music-pill__btn" id="music-next-btn" aria-label="Lagu berikutnya">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6z"/>
                </svg>
              </button>
            </div>
          </div>
          <div class="music-pill__progress-row">
            <div
              class="music-pill__progress"
              id="music-progress-bar"
              role="slider"
              tabindex="0"
              aria-label="Posisi lagu"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow="0"
            >
              <div class="music-pill__progress-fill" id="music-progress-fill"></div>
            </div>
            <div class="music-pill__time-row">
              <span id="music-time-current">0:00</span>
              <span class="music-pill__status" id="music-status-label">Play lagunya yaa</span>
              <span id="music-time-duration">0:00</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (heroSection) {
    const stickerDefs = [
      {
        label: SITE_CONFIG.stickers[0] || "SPESIAL",
        cls: "peel-sticker--sec1-left",
        idx: 0,
      },
      {
        label: SITE_CONFIG.stickers[2] || "HALO KAMU",
        cls: "peel-sticker--sec1-right",
        idx: 1,
      },
      {
        label: SITE_CONFIG.stickers[6] || "UNTUKMU",
        cls: "peel-sticker--sec1-bottom",
        idx: 2,
      },
    ];
    stickerDefs.forEach((item) => {
      heroSection.appendChild(
        createStickerNode(item.label, item.cls, item.idx),
      );
    });
  }
}

function renderSection02Scrapbook() {
  const stageEl = document.getElementById("scrapbook-stage");
  const sec2 = document.getElementById("scrapbook");

  if (stageEl) {
    const slots = [
      { x: 50, y: 50, rot: -6 },
      { x: 35, y: 42, rot: 7 },
      { x: 65, y: 42, rot: -7 },
      { x: 35, y: 58, rot: -8 },
      { x: 65, y: 58, rot: 8 },
      { x: 50, y: 37, rot: 5 },
      { x: 50, y: 63, rot: -5 },
      { x: 50, y: 49, rot: 3 },
    ];

    SITE_CONFIG.scrapbook.photos.forEach((photo, idx) => {
      const slot = slots[idx % slots.length];
      const card = createPolaroidCard(photo, "scrapbook-polaroid", false);
      card.setAttribute("tabindex", "0");
      card.setAttribute(
        "aria-label",
        `Foto kenangan ${idx + 1}. Geser buat buka pesannya.`,
      );
      card.dataset.rot = String(slot.rot);
      card.style.left = `${slot.x}%`;
      card.style.top = `${slot.y}%`;
      card.style.zIndex = String(10 + idx);
      card.style.transform = `translate3d(-50%, -50%, 0) rotate(${slot.rot}deg)`;
      stageEl.appendChild(card);
    });
  }

  if (sec2) {
    const stickerDefs = [
      {
        label: SITE_CONFIG.stickers[1] || "MEMORIES",
        cls: "peel-sticker--sec2-left",
        idx: 1,
      },
      {
        label: SITE_CONFIG.stickers[3] || "CATATAN",
        cls: "peel-sticker--sec2-right",
        idx: 0,
      },
      {
        label: SITE_CONFIG.stickers[4] || "SIMPAN INI",
        cls: "peel-sticker--sec2-bottom",
        idx: 2,
      },
    ];
    stickerDefs.forEach((item) => {
      sec2.appendChild(createStickerNode(item.label, item.cls, item.idx));
    });
  }
}

function renderSection03FlipCards() {
  const gridEl = document.getElementById("flip-cards-grid");
  const sec3 = document.getElementById("flip-cards");

  if (gridEl) {
    gridEl.innerHTML = "";
    const tilts = [-3, 4, -3];

    SITE_CONFIG.flipCards.cards.forEach((cardData, idx) => {
      const slot = createElement("div", "flip-card-slot");
      slot.style.setProperty("--card-tilt", `${tilts[idx % tilts.length]}deg`);

      const btn = createElement("button", "flip-card", {
        type: "button",
        "aria-pressed": "false",
        "aria-label": `Kartu ucapan ${idx + 1}: ${cardData.frontCaption}. Ketuk untuk membalik kartu.`,
      });

      btn.innerHTML = `
        <div class="flip-card__inner">
          <div class="flip-card__face flip-card__face--front">
            <div class="flip-card__photo">
              <img src="${cardData.src}" alt="${cardData.frontCaption}" loading="lazy" decoding="async" />
            </div>
            <p class="flip-card__front-caption">${cardData.frontCaption}</p>
          </div>
          <div class="flip-card__face flip-card__face--back">
            <p class="flip-card__back-message">${cardData.backMessage}</p>
            <span class="flip-card__back-hint">Klik lagi buat balik</span>
          </div>
        </div>
      `;

      slot.appendChild(btn);
      gridEl.appendChild(slot);
    });
  }

  if (sec3) {
    const stickerDefs = [
      {
        label: SITE_CONFIG.stickers[11] || "WISHES",
        cls: "peel-sticker--sec3-left",
        idx: 0,
      },
      {
        label: SITE_CONFIG.stickers[7] || "BAB BARU",
        cls: "peel-sticker--sec3-right",
        idx: 1,
      },
      {
        label: SITE_CONFIG.stickers[9] || "MANIS",
        cls: "peel-sticker--sec3-bottom",
        idx: 2,
      },
    ];
    stickerDefs.forEach((item) => {
      sec3.appendChild(createStickerNode(item.label, item.cls, item.idx));
    });
  }
}

function renderSection04Letter() {
  const bodyEl = document.getElementById("letter-body");
  const sec4 = document.getElementById("birthday-letter");

  if (bodyEl) {
    bodyEl.innerHTML = "";
    const paragraphs = SITE_CONFIG.letter.body.trim().split(/\n\s*\n+/);
    paragraphs.forEach((paragraphText) => {
      const p = createElement("p", "letter-paragraph");
      const words = paragraphText.trim().split(/\s+/);
      words.forEach((word, idx) => {
        const span = createElement("span", "letter-word");
        span.textContent = idx < words.length - 1 ? `${word} ` : word;
        p.appendChild(span);
      });
      bodyEl.appendChild(p);
    });
  }

  if (sec4) {
    const stickerDefs = [
      {
        label: SITE_CONFIG.stickers[5] || "RAHASIA",
        cls: "peel-sticker--sec4-left",
        idx: 1,
      },
      {
        label: SITE_CONFIG.stickers[10] || "HARI INI",
        cls: "peel-sticker--sec4-right",
        idx: 0,
      },
    ];
    stickerDefs.forEach((item) => {
      sec4.appendChild(createStickerNode(item.label, item.cls, item.idx));
    });
  }
}

function createHangingPolaroid(photo) {
  const figure = createElement("figure", "hanging-polaroid");
  figure.style.margin = "0";

  const pin = createElement("span", "hanging-polaroid__pin", {
    "aria-hidden": "true",
  });
  const photoBox = createElement("div", "hanging-polaroid__photo");
  const img = createElement("img", "", {
    src: photo.src,
    alt: photo.alt || "Foto kenangan",
    loading: "lazy",
    decoding: "async",
  });
  photoBox.appendChild(img);

  figure.append(pin, photoBox);
  return figure;
}

function renderSection05Finale() {
  const wallEl = document.getElementById("hanging-wall");
  if (!wallEl) return;

  wallEl.innerHTML = "";
  const line = createElement("div", "hanging-wall__line", {
    "aria-hidden": "true",
  });
  const track = createElement("div", "clothesline-track");

  for (let copy = 0; copy < 2; copy += 1) {
    const set = createElement("div", "clothesline-set");
    if (copy === 1) set.setAttribute("aria-hidden", "true");
    SITE_CONFIG.finale.hangingPhotos.forEach((photo) => {
      set.appendChild(createHangingPolaroid(photo));
    });
    track.appendChild(set);
  }

  wallEl.append(line, track);
}

function renderSecretVault() {
  const gridEl = document.getElementById("secret-grid");
  if (!gridEl || !SITE_CONFIG.secret) return;

  gridEl.innerHTML = "";
  const tilts = [-4, 3, -2.5, 4, -3, 2.5];

  SITE_CONFIG.secret.photos.forEach((photo, idx) => {
    const card = createPolaroidCard(photo, "secret-polaroid", false, "lazy");
    card.style.setProperty("--secret-tilt", `${tilts[idx % tilts.length]}deg`);
    gridEl.appendChild(card);
  });
}

function applyStaticCopy() {
  document.title = SITE_CONFIG.meta.pageTitle;
  const setText = (selector, value) => {
    const el = document.querySelector(selector);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  };

  if (SITE_CONFIG.intro) {
    setText('[data-config="intro.title"]', SITE_CONFIG.intro.title);
    setText('[data-config="intro.subtitle"]', SITE_CONFIG.intro.subtitle);
    const introBtn = document.getElementById("intro-start-btn");
    if (introBtn && SITE_CONFIG.intro.buttonAriaLabel) {
      introBtn.setAttribute("aria-label", SITE_CONFIG.intro.buttonAriaLabel);
    }
  }

  setText('[data-config="hero.eyebrow"]', SITE_CONFIG.hero.eyebrow);
  const heroTitleEl = document.querySelector('[data-config="hero.title"]');
  if (heroTitleEl) {
    const recipient = SITE_CONFIG.meta.recipientName;
    if (SITE_CONFIG.hero.title.includes(recipient)) {
      const idx = SITE_CONFIG.hero.title.indexOf(recipient);
      const prefix = SITE_CONFIG.hero.title.slice(0, idx);
      const suffix = SITE_CONFIG.hero.title.slice(idx);
      heroTitleEl.innerHTML = `${prefix}<span class="hero-title__name">${suffix}</span>`;
    } else {
      heroTitleEl.textContent = SITE_CONFIG.hero.title;
    }
  }
  setText('[data-config="hero.subtitle"]', SITE_CONFIG.hero.subtitle);

  setText(
    '[data-config="hero.nextButtonLabel"]',
    SITE_CONFIG.hero.nextButtonLabel,
  );

  setText('[data-config="scrapbook.eyebrow"]', SITE_CONFIG.scrapbook.eyebrow);
  setText('[data-config="scrapbook.title"]', SITE_CONFIG.scrapbook.title);
  setText(
    '[data-config="scrapbook.instruction"]',
    SITE_CONFIG.scrapbook.instruction,
  );
  setText(
    '[data-config="scrapbook.hiddenMessage"]',
    SITE_CONFIG.scrapbook.hiddenMessage,
  );

  setText('[data-config="flipCards.eyebrow"]', SITE_CONFIG.flipCards.eyebrow);
  setText('[data-config="flipCards.title"]', SITE_CONFIG.flipCards.title);
  setText(
    '[data-config="flipCards.instruction"]',
    SITE_CONFIG.flipCards.instruction,
  );

  setText('[data-config="letter.eyebrow"]', SITE_CONFIG.letter.eyebrow);
  setText('[data-config="letter.greeting"]', SITE_CONFIG.letter.greeting);
  setText(
    '[data-config="letter.envelopeLabel"]',
    `Untuk ${SITE_CONFIG.meta.recipientName}`,
  );
  setText('[data-config="letter.signOff"]', SITE_CONFIG.letter.signOff);

  setText('[data-config="finale.eyebrow"]', SITE_CONFIG.finale.eyebrow);
  setText('[data-config="finale.title"]', SITE_CONFIG.finale.title);
  setText('[data-config="finale.closingNote"]', SITE_CONFIG.finale.closingNote);
  setText('[data-config="meta.footerCredit"]', SITE_CONFIG.meta.footerCredit);

  if (SITE_CONFIG.secret) {
    setText(
      '[data-config="secret.triggerLabel"]',
      SITE_CONFIG.secret.triggerLabel,
    );
    setText('[data-config="secret.eyebrow"]', SITE_CONFIG.secret.eyebrow);
    setText('[data-config="secret.title"]', SITE_CONFIG.secret.title);
    setText('[data-config="secret.subtitle"]', SITE_CONFIG.secret.subtitle);
  }

  if (SITE_CONFIG.invite) {
    setText(
      '[data-config="invite.triggerLabel"]',
      SITE_CONFIG.invite.triggerLabel,
    );
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyStaticCopy();
  renderSection01Hero();
  renderSection02Scrapbook();
  renderSection03FlipCards();
  renderSection04Letter();
  renderSection05Finale();
  renderSecretVault();
  initEntranceAnimations();
  initScrollLetterReveal();
  initMusicPill(SITE_CONFIG.music.tracks);
  initScrapbookDrag();
  initFlipCards();
  initPeelStickers();
  initViewRouter();
  initInteractions();
});
