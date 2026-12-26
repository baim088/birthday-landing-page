/**
 * ==========================================================================
 * Invite Page Script (/invite) — Stage 1 Dodge + Pink Date Card + Audio
 * ==========================================================================
 */

import { SITE_CONFIG } from './config.js';

function applyInviteConfig() {
  const inv = SITE_CONFIG.invite;
  if (!inv) return;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && typeof text === 'string') el.textContent = text;
  };

  const askImg = document.getElementById('invite-ask-img');
  if (askImg && inv.askPhoto) askImg.src = inv.askPhoto;

  setText('invite-ask-eyebrow', inv.askEyebrow);
  setText('invite-ask-title', inv.askTitle);
  setText('invite-ask-subtitle', inv.askSubtitle);
  setText('invite-yes-btn', inv.yesLabel);
  setText('invite-no-btn', inv.noLabel);

  const c = inv.card;
  if (!c) return;

  setText('invite-card-eyebrow', c.eyebrow);
  setText('invite-card-script', c.scriptTitle);
  setText('invite-card-highlight', c.highlightTitle);
  setText('invite-card-recipient', c.recipientLine);

  const bodyEl = document.getElementById('invite-card-body');
  if (bodyEl && Array.isArray(c.paragraphs)) {
    bodyEl.innerHTML = '';
    c.paragraphs.forEach((line) => {
      const p = document.createElement('p');
      p.textContent = line;
      bodyEl.appendChild(p);
    });
  }

  setText('invite-date-label', c.dateLabel);
  setText('invite-date-value', c.dateValue);
  setText('invite-time-label', c.timeLabel);
  setText('invite-time-value', c.timeValue);
  setText('invite-place-label', c.placeLabel);
  setText('invite-place-value', c.placeValue);

  const mapsLink = document.getElementById('invite-maps-link');
  if (mapsLink) {
    if (c.mapsUrl) mapsLink.href = c.mapsUrl;
    if (c.mapsLabel) mapsLink.textContent = `${c.mapsLabel} 📍`;
  }
}

function initInviteMusic() {
  const track = SITE_CONFIG.music?.tracks?.[0];
  const pill = document.getElementById('invite-music-pill');
  const playBtn = document.getElementById('invite-music-play-btn');
  const playIcon = document.getElementById('invite-music-play-icon');
  const label = document.getElementById('invite-music-label');

  if (!track || !track.src || !pill || !playBtn) {
    return { startMusic: () => {} };
  }

  if (label) {
    label.textContent = `${track.artist} — ${track.title}`;
  }

  const audio = new Audio();
  audio.preload = 'metadata';
  audio.loop = true;
  audio.src = track.src;

  const setIcon = (playing) => {
    if (!playIcon) return;
    playIcon.innerHTML = playing
      ? '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>'
      : '<path d="M8 5v14l11-7z"/>';
    playBtn.setAttribute('aria-label', playing ? 'Jeda lagu' : 'Putar lagu');
  };

  const startMusic = () => {
    pill.hidden = false;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setIcon(true))
        .catch(() => setIcon(false));
    } else {
      setIcon(!audio.paused);
    }
  };

  playBtn.addEventListener('click', () => {
    if (audio.paused) {
      startMusic();
    } else {
      audio.pause();
      setIcon(false);
    }
  });

  return { startMusic };
}

function launchConfetti(count = 65) {
  const canvas = document.getElementById('invite-confetti');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const rootStyles = getComputedStyle(document.documentElement);
  const readVar = (name, fallback) =>
    rootStyles.getPropertyValue(name).trim() || fallback;
  const colors = [
    readVar('--confetti-1', '#DCE5CC'),
    readVar('--confetti-2', '#5B7052'),
    readVar('--confetti-3', '#EFE2BF'),
    readVar('--confetti-4', '#D4A359'),
    readVar('--confetti-5', '#354534'),
  ];
  const pieces = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 140,
    w: 7 + Math.random() * 6,
    h: 5 + Math.random() * 6,
    vx: (Math.random() - 0.5) * 3.2,
    vy: 2.2 + Math.random() * 3.2,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.16,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 0.95,
  }));

  let rafId = null;
  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = 0;

    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      if (p.y > canvas.height * 0.72) {
        p.alpha = Math.max(0, p.alpha - 0.025);
      }
      if (p.alpha > 0 && p.y < canvas.height + 30) {
        alive += 1;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    });

    if (alive > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cancelAnimationFrame(rafId);
    }
  };

  requestAnimationFrame(tick);
}

function initInviteInteractions() {
  const stageAsk = document.getElementById('invite-stage-ask');
  const stageCard = document.getElementById('invite-stage-card');
  const arena = document.getElementById('invite-arena');
  const yesBtn = document.getElementById('invite-yes-btn');
  const noBtn = document.getElementById('invite-no-btn');
  const subtitleEl = document.getElementById('invite-ask-subtitle');

  const { startMusic } = initInviteMusic();

  const dodgePhrases = [
    'Yakin nih? 🥺',
    'Jangan pencet ini dong',
    'Eits nggak kena!',
    'Gabisa, harus mau!',
    'Tombol ini rusak wkwk',
  ];

  let dodgeCount = 0;

  const dodgeNoButton = (e) => {
    if (e) e.preventDefault();
    if (!noBtn || !yesBtn || !arena) return;

    dodgeCount += 1;
    const maxShiftX = Math.min(115, Math.max(60, (arena.clientWidth - noBtn.offsetWidth) / 2 - 8));
    const offsets = [
      [maxShiftX * 0.72, -26],
      [-maxShiftX * 0.85, 18],
      [maxShiftX * 0.9, 20],
      [-maxShiftX * 0.74, -28],
      [0, -34],
    ];
    const [ox, oy] = offsets[(dodgeCount - 1) % offsets.length];
    const noScale = Math.max(0.76, 1 - dodgeCount * 0.05);
    const yesScale = Math.min(1.28, 1 + dodgeCount * 0.07);

    noBtn.style.transform = `translate(${ox}px, ${oy}px) scale(${noScale})`;
    noBtn.textContent =
      dodgePhrases[Math.min(dodgeCount - 1, dodgePhrases.length - 1)];
    yesBtn.style.transform = `scale(${yesScale})`;

    if (dodgeCount >= 2 && subtitleEl) {
      subtitleEl.textContent = 'udah pencet Mauuu aja sih 🤭';
    }
  };

  if (noBtn) {
    noBtn.addEventListener('mouseenter', dodgeNoButton);
    noBtn.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') {
        dodgeNoButton(e);
      }
    });
    noBtn.addEventListener('click', dodgeNoButton);
  }

  if (yesBtn && stageAsk && stageCard) {
    yesBtn.addEventListener('click', () => {
      startMusic();

      stageAsk.classList.add('is-leaving');
      window.setTimeout(() => {
        stageAsk.hidden = true;
        stageAsk.classList.remove('is-active', 'is-leaving');
        stageCard.hidden = false;
        stageCard.classList.add('is-active', 'is-entering');
        window.scrollTo({ top: 0, behavior: 'auto' });
        launchConfetti(70);
      }, 210);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  applyInviteConfig();
  initInviteInteractions();
});
