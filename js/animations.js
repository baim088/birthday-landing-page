/**
 * ==========================================================================
 * Animations Module — Scroll-driven, Envelope & Entrance Animations
 * ==========================================================================
 */

export function initEntranceAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.reveal-hero').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }
}

export function initScrollLetterReveal() {
  const section = document.getElementById('birthday-letter');
  const envelopeStage = document.getElementById('letter-envelope-stage');
  const envelopeBtn = document.getElementById('envelope-btn');
  const paper = document.getElementById('letter-paper');
  const closeBtn = document.getElementById('letter-close-btn');
  const signOff = section ? section.querySelector('.letter-signoff') : null;
  if (!section || !envelopeStage || !envelopeBtn || !paper) return;

  let revealTimers = [];
  let isTransitioning = false;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clearTimers = () => {
    revealTimers.forEach((id) => window.clearTimeout(id));
    revealTimers = [];
  };

  const revealAllNow = () => {
    clearTimers();
    section.querySelectorAll('.letter-word').forEach((w) => w.classList.add('is-revealed'));
    if (signOff) signOff.classList.add('is-revealed');
  };

  const playWordReveal = () => {
    const words = Array.from(section.querySelectorAll('.letter-word'));
    if (!words.length) return;

    if (prefersReduced) {
      revealAllNow();
      return;
    }

    clearTimers();
    words.forEach((w) => w.classList.remove('is-revealed'));
    if (signOff) signOff.classList.remove('is-revealed');

    const stepMs = 45;
    words.forEach((wordEl, idx) => {
      const id = window.setTimeout(() => {
        wordEl.classList.add('is-revealed');
      }, 150 + idx * stepMs);
      revealTimers.push(id);
    });

    if (signOff) {
      const signOffId = window.setTimeout(() => {
        signOff.classList.add('is-revealed');
      }, 220 + words.length * stepMs);
      revealTimers.push(signOffId);
    }
  };

  const resetToEnvelope = () => {
    clearTimers();
    isTransitioning = false;
    paper.hidden = true;
    envelopeBtn.classList.remove('is-opening');
    envelopeStage.classList.remove('is-leaving');
    envelopeStage.hidden = false;
    section.querySelectorAll('.letter-word').forEach((w) => w.classList.remove('is-revealed'));
    if (signOff) signOff.classList.remove('is-revealed');
  };

  const openEnvelope = () => {
    if (isTransitioning || !paper.hidden) return;
    isTransitioning = true;

    if (prefersReduced) {
      envelopeStage.hidden = true;
      paper.hidden = false;
      revealAllNow();
      isTransitioning = false;
      return;
    }

    envelopeBtn.classList.add('is-opening');

    const leaveId = window.setTimeout(() => {
      envelopeStage.classList.add('is-leaving');
    }, 640);
    revealTimers.push(leaveId);

    const showPaperId = window.setTimeout(() => {
      envelopeStage.hidden = true;
      paper.hidden = false;
      isTransitioning = false;
      playWordReveal();
    }, 960);
    revealTimers.push(showPaperId);
  };

  envelopeBtn.addEventListener('click', openEnvelope);

  if (closeBtn) {
    closeBtn.addEventListener('click', resetToEnvelope);
  }

  window.addEventListener('viewchange', (e) => {
    if (e.detail && e.detail.viewId === 'birthday-letter') {
      resetToEnvelope();
    } else {
      clearTimers();
    }
  });
}
