/**
 * ==========================================================================
 * Interactions Module — MusicPill, Peelable Stickers, Scrapbook, Flip Cards
 * ==========================================================================
 */

const PLAY_ICON = '<path d="M8 5v14l11-7z"/>';
const PAUSE_ICON = '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>';

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

/**
 * Fallback melody synthesizer jika file MP3 belum ditambahkan oleh user.
 */
function createFallbackSynth() {
  let ctx = null;
  let timerId = null;
  let progressId = null;
  let isPlaying = false;
  let elapsed = 0;
  const totalDuration = 24;
  const notes = [
    392.0, 392.0, 440.0, 392.0, 523.25, 493.88, 392.0, 392.0, 440.0, 392.0,
    587.33, 523.25,
  ];
  let noteIdx = 0;

  const playNote = (freq) => {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.72);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.75);
  };

  return {
    get playing() {
      return isPlaying;
    },
    get currentTime() {
      return elapsed;
    },
    get duration() {
      return totalDuration;
    },
    seek(ratio) {
      elapsed = Math.max(0, Math.min(totalDuration, ratio * totalDuration));
    },
    start(onTick) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === "suspended") ctx.resume();

      isPlaying = true;
      playNote(notes[noteIdx % notes.length]);
      noteIdx += 1;

      timerId = window.setInterval(() => {
        playNote(notes[noteIdx % notes.length]);
        noteIdx += 1;
      }, 650);

      progressId = window.setInterval(() => {
        elapsed = (elapsed + 0.25) % totalDuration;
        onTick(elapsed, totalDuration);
      }, 250);
    },
    stop() {
      isPlaying = false;
      window.clearInterval(timerId);
      window.clearInterval(progressId);
    },
  };
}

function extractYouTubeId(track) {
  if (!track) return "";
  if (track.youtubeId) return track.youtubeId.trim();
  if (!track.youtubeUrl) return "";
  try {
    const url = new URL(track.youtubeUrl);
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace("/", "").trim();
    }
    return url.searchParams.get("v") || "";
  } catch {
    return "";
  }
}

let ytApiPromise = null;
function loadYouTubeIframeAPI() {
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => {
      reject(new Error("YouTube IFrame API timeout"));
    }, 8000);

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeout);
      if (typeof prevReady === "function") prevReady();
      resolve(window.YT);
    };

    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      window.clearTimeout(timeout);
      reject(new Error("Failed to load YouTube IFrame API"));
    };
    document.head.appendChild(script);
  });

  return ytApiPromise;
}

export function initMusicPill(tracks = []) {
  const playBtn = document.getElementById("music-play-btn");
  const prevBtn = document.getElementById("music-prev-btn");
  const nextBtn = document.getElementById("music-next-btn");
  const playIcon = document.getElementById("music-play-icon");
  const titleEl = document.getElementById("music-track-title");
  const artistEl = document.getElementById("music-track-artist");
  const coverImg = document.querySelector(".music-pill__cover img");
  const progressBar = document.getElementById("music-progress-bar");
  const progressFill = document.getElementById("music-progress-fill");
  const currentTimeEl = document.getElementById("music-time-current");
  const durationEl = document.getElementById("music-time-duration");
  const statusEl = document.getElementById("music-status-label");
  const miniPlayBtn = document.getElementById("mini-music-play-btn");
  const miniPlayIcon = document.getElementById("mini-music-play-icon");
  const miniLabel = document.getElementById("mini-music-label");

  if (!playBtn || !tracks.length) return;

  let currentIndex = 0;
  let mode = "idle";
  let fallbackReason = "Mode nada pratinjau";
  let ytPlayer = null;
  let ytReady = false;
  let ytPlaying = false;
  let ytPollTimer = null;
  let pendingPlay = false;

  const audio = new Audio();
  audio.preload = "metadata";
  const synth = createFallbackSynth();

  const stopYtPolling = () => {
    window.clearInterval(ytPollTimer);
    ytPollTimer = null;
  };

  const updateTitleMarquee = () => {
    if (!titleEl || !titleEl.parentElement) return;
    titleEl.classList.remove("is-scrolling");
    const overflow = titleEl.scrollWidth - titleEl.parentElement.clientWidth;
    if (overflow > 4) {
      titleEl.style.setProperty("--marquee-offset", `-${overflow + 8}px`);
      titleEl.classList.add("is-scrolling");
    }
  };

  const updateProgressUI = (current, total) => {
    const pct =
      total > 0 ? Math.min(100, Math.max(0, (current / total) * 100)) : 0;
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressBar)
      progressBar.setAttribute("aria-valuenow", String(Math.round(pct)));
    if (currentTimeEl) currentTimeEl.textContent = formatTime(current);
    if (durationEl) durationEl.textContent = formatTime(total);
  };

  const setPlayButtonState = (playing) => {
    if (playIcon) playIcon.innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
    playBtn.setAttribute("aria-label", playing ? "Jeda lagu" : "Putar lagu");
    if (miniPlayIcon) miniPlayIcon.innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
    if (miniPlayBtn)
      miniPlayBtn.setAttribute(
        "aria-label",
        playing ? "Jeda lagu" : "Putar lagu",
      );
  };

  const startYtPolling = () => {
    stopYtPolling();
    ytPollTimer = window.setInterval(() => {
      if (!ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
      const cur = ytPlayer.getCurrentTime() || 0;
      const dur = ytPlayer.getDuration() || 0;
      updateProgressUI(cur, dur);
    }, 250);
  };

  const ensureYouTubeHost = () => {
    let host = document.getElementById("yt-player-host");
    if (!host) {
      host = document.createElement("div");
      host.id = "yt-player-host";
      host.setAttribute("aria-hidden", "true");
      host.style.cssText =
        "position:fixed;right:0;bottom:0;width:200px;height:200px;transform:scale(0.01);transform-origin:bottom right;pointer-events:none;overflow:hidden;z-index:1;";
      const inner = document.createElement("div");
      inner.id = "yt-player-iframe";
      host.appendChild(inner);
      document.body.appendChild(host);
    }
    return "yt-player-iframe";
  };

  const switchToFallbackSynth = (
    autoplay = false,
    reason = "Mode nada pratinjau",
  ) => {
    mode = "fallback";
    fallbackReason = reason;
    stopYtPolling();
    ytPlaying = false;
    audio.pause();
    if (autoplay) {
      synth.start(updateProgressUI);
      setPlayButtonState(true);
      updateProgressUI(synth.currentTime, synth.duration);
      if (statusEl) statusEl.textContent = fallbackReason;
    } else {
      setPlayButtonState(false);
      if (statusEl) statusEl.textContent = "Play lagunya yaa";
    }
  };

  const initYouTubeForTrack = async (videoId, autoplay = false) => {
    mode = "youtube";
    ytReady = false;
    pendingPlay = autoplay;
    if (statusEl)
      statusEl.textContent = autoplay ? "Memuat YouTube..." : "Siap diputar";

    try {
      const YT = await loadYouTubeIframeAPI();
      if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
        ytReady = true;
        if (autoplay || pendingPlay) {
          ytPlayer.loadVideoById(videoId);
        } else {
          ytPlayer.cueVideoById(videoId);
        }
        return;
      }

      const mountId = ensureYouTubeHost();
      const playerVars = {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        playsinline: 1,
        rel: 0,
      };

      ytPlayer = new YT.Player(mountId, {
        width: "200",
        height: "200",
        videoId,
        playerVars,
        events: {
          onReady: () => {
            ytReady = true;
            const dur = ytPlayer.getDuration ? ytPlayer.getDuration() : 0;
            if (dur > 0) updateProgressUI(0, dur);
            if (pendingPlay) {
              pendingPlay = false;
              ytPlayer.playVideo();
              window.setTimeout(() => {
                if (
                  mode === "youtube" &&
                  !ytPlaying &&
                  ytPlayer.getPlayerState?.() !== 1 &&
                  ytPlayer.getPlayerState?.() !== 3
                ) {
                  setPlayButtonState(false);
                  if (statusEl) statusEl.textContent = "Ketuk Play lagi";
                }
              }, 1800);
            }
          },
          onStateChange: (event) => {
            if (event.data === YT.PlayerState.PLAYING) {
              ytPlaying = true;
              setPlayButtonState(true);
              startYtPolling();
              if (statusEl) statusEl.textContent = "Lagi muter ♪";
            } else if (event.data === YT.PlayerState.PAUSED) {
              ytPlaying = false;
              setPlayButtonState(false);
              stopYtPolling();
              if (statusEl) statusEl.textContent = "Lagi di-pause";
            } else if (event.data === YT.PlayerState.BUFFERING) {
              if (statusEl) statusEl.textContent = "Memuat lagu...";
            } else if (event.data === YT.PlayerState.ENDED) {
              ytPlaying = false;
              stopYtPolling();
              if (tracks.length > 1) {
                loadTrack(currentIndex + 1, true);
              } else {
                setPlayButtonState(false);
                if (statusEl) statusEl.textContent = "Udah selesai ♪";
              }
            }
          },
          onError: (event) => {
            const code = event?.data;
            console.warn("YouTube Player error code:", code);
            const shouldPlayNow = pendingPlay || ytPlaying;
            pendingPlay = false;
            const restricted = code === 101 || code === 150;
            switchToFallbackSynth(
              shouldPlayNow,
              restricted
                ? `YouTube dibatasi (${code})`
                : `YouTube error (${code ?? "unknown"})`,
            );
          },
        },
      });
    } catch (err) {
      console.warn("YouTube API init failed:", err);
      const shouldPlayNow = pendingPlay;
      pendingPlay = false;
      switchToFallbackSynth(shouldPlayNow, "YouTube diblokir/offline");
    }
  };

  const loadTrack = (index, autoplay = false) => {
    currentIndex = (index + tracks.length) % tracks.length;
    const track = tracks[currentIndex];
    synth.stop();
    stopYtPolling();
    audio.pause();
    ytPlaying = false;
    pendingPlay = false;

    if (titleEl) titleEl.textContent = track.title;
    if (artistEl) artistEl.textContent = track.artist;
    if (miniLabel) miniLabel.textContent = `${track.artist} — ${track.title}`;
    if (coverImg && track.cover) {
      coverImg.dataset.fallback =
        track.fallbackCover || "assets/images/placeholders/album-cover.svg";
      coverImg.src = track.cover;
    }
    updateProgressUI(0, 0);
    setPlayButtonState(false);
    requestAnimationFrame(updateTitleMarquee);

    const ytId = extractYouTubeId(track);
    if (ytId) {
      initYouTubeForTrack(ytId, autoplay);
      return;
    }

    if (track.src) {
      mode = "audio";
      if (statusEl) statusEl.textContent = "Play lagunya yaa";
      audio.src = track.src;
      audio.load();
      if (autoplay) togglePlayback(true);
      return;
    }

    switchToFallbackSynth(autoplay);
  };

  const togglePlayback = async (forcePlay = null) => {
    const currentlyPlaying =
      (mode === "youtube" && (ytPlaying || pendingPlay)) ||
      (mode === "audio" && !audio.paused) ||
      (mode === "fallback" && synth.playing);

    const shouldPlay = forcePlay !== null ? forcePlay : !currentlyPlaying;

    if (!shouldPlay) {
      pendingPlay = false;
      if (
        mode === "youtube" &&
        ytPlayer &&
        typeof ytPlayer.pauseVideo === "function"
      ) {
        ytPlayer.pauseVideo();
      }
      audio.pause();
      synth.stop();
      stopYtPolling();
      ytPlaying = false;
      setPlayButtonState(false);
      if (statusEl) statusEl.textContent = "Lagi di-pause";
      return;
    }

    if (mode === "youtube") {
      if (ytReady && ytPlayer && typeof ytPlayer.playVideo === "function") {
        ytPlayer.playVideo();
      } else {
        pendingPlay = true;
        setPlayButtonState(true);
        if (statusEl) statusEl.textContent = "Memuat lagu...";
      }
      return;
    }

    if (mode === "fallback") {
      synth.start(updateProgressUI);
      setPlayButtonState(true);
      if (statusEl) statusEl.textContent = fallbackReason;
      return;
    }

    try {
      await audio.play();
      setPlayButtonState(true);
      if (statusEl) statusEl.textContent = "Lagi muter ♪";
    } catch {
      switchToFallbackSynth(true);
    }
  };

  audio.addEventListener("loadedmetadata", () => {
    if (mode === "audio") updateProgressUI(audio.currentTime, audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    if (mode === "audio") updateProgressUI(audio.currentTime, audio.duration);
  });

  audio.addEventListener("ended", () => {
    if (mode !== "audio") return;
    if (tracks.length > 1) {
      loadTrack(currentIndex + 1, true);
    } else {
      audio.currentTime = 0;
      setPlayButtonState(false);
      if (statusEl) statusEl.textContent = "Udah selesai ♪";
    }
  });

  playBtn.addEventListener("click", () => togglePlayback());
  if (miniPlayBtn) {
    miniPlayBtn.addEventListener("click", () => togglePlayback());
  }
  const introStartBtn = document.getElementById("intro-start-btn");
  if (introStartBtn) {
    introStartBtn.addEventListener("click", () => togglePlayback(true));
  }

  const restartOrStep = (delta) => {
    if (tracks.length <= 1) {
      if (
        mode === "youtube" &&
        ytPlayer &&
        typeof ytPlayer.seekTo === "function"
      ) {
        ytPlayer.seekTo(0, true);
        updateProgressUI(0, ytPlayer.getDuration() || 0);
      } else if (mode === "fallback") {
        synth.seek(0);
        updateProgressUI(0, synth.duration);
      } else {
        audio.currentTime = 0;
      }
      return;
    }
    const wasPlaying = ytPlaying || !audio.paused || synth.playing;
    loadTrack(currentIndex + delta, wasPlaying);
  };

  if (prevBtn) prevBtn.addEventListener("click", () => restartOrStep(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => restartOrStep(1));

  if (progressBar) {
    const seekToRatio = (ratio) => {
      const clamped = Math.max(0, Math.min(1, ratio));
      if (
        mode === "youtube" &&
        ytPlayer &&
        typeof ytPlayer.getDuration === "function"
      ) {
        const dur = ytPlayer.getDuration() || 0;
        if (dur > 0) {
          ytPlayer.seekTo(clamped * dur, true);
          updateProgressUI(clamped * dur, dur);
        }
      } else if (mode === "fallback") {
        synth.seek(clamped);
        updateProgressUI(synth.currentTime, synth.duration);
      } else if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = clamped * audio.duration;
        updateProgressUI(audio.currentTime, audio.duration);
      }
    };

    progressBar.addEventListener("click", (e) => {
      const rect = progressBar.getBoundingClientRect();
      seekToRatio((e.clientX - rect.left) / rect.width);
    });

    progressBar.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const delta = e.key === "ArrowRight" ? 5 : -5;
      if (
        mode === "youtube" &&
        ytPlayer &&
        typeof ytPlayer.getDuration === "function"
      ) {
        const dur = ytPlayer.getDuration() || 0;
        if (dur > 0)
          seekToRatio(((ytPlayer.getCurrentTime() || 0) + delta) / dur);
      } else if (mode === "fallback") {
        seekToRatio((synth.currentTime + delta) / synth.duration);
      } else if (Number.isFinite(audio.duration) && audio.duration > 0) {
        seekToRatio((audio.currentTime + delta) / audio.duration);
      }
    });
  }

  window.addEventListener("resize", updateTitleMarquee);
  loadTrack(0, false);
}

export function initPeelStickers() {
  const buttons = document.querySelectorAll(".peel-sticker__btn");

  buttons.forEach((btn) => {
    let offsetX = 0;
    let offsetY = 0;
    let startX = 0;
    let startY = 0;
    let dragging = false;

    const applyTransform = (scale = 1, tilt = 0) => {
      btn.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${scale}) rotate(${tilt}deg)`;
    };

    btn.addEventListener("pointerdown", (e) => {
      dragging = true;
      startX = e.clientX - offsetX;
      startY = e.clientY - offsetY;
      btn.classList.add("is-dragging");
      btn.setPointerCapture(e.pointerId);
      applyTransform(1.08, 6);
    });

    btn.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      offsetX = e.clientX - startX;
      offsetY = e.clientY - startY;
      applyTransform(1.08, Math.max(-18, Math.min(18, offsetX * 0.08)));
    });

    const stopDrag = () => {
      if (!dragging) return;
      dragging = false;
      btn.classList.remove("is-dragging");
      btn.setAttribute("aria-pressed", "true");
      applyTransform(1, 0);
    };

    btn.addEventListener("pointerup", stopDrag);
    btn.addEventListener("pointercancel", stopDrag);

    btn.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        const pressed = btn.getAttribute("aria-pressed") === "true";
        btn.setAttribute("aria-pressed", String(!pressed));
        offsetX = pressed ? 0 : 18;
        offsetY = pressed ? 0 : -12;
        applyTransform(pressed ? 1 : 1.06, pressed ? 0 : 8);
      }
    });
  });
}

export function initScrapbookDrag() {
  const cards = document.querySelectorAll(".scrapbook-polaroid");
  if (!cards.length) return;

  let highestZ = 30;

  cards.forEach((card) => {
    let dx = 0;
    let dy = 0;
    let startX = 0;
    let startY = 0;
    let dragging = false;
    const rot = Number(card.dataset.rot || 0);

    const applyPos = (scale = 1) => {
      card.style.transform = `translate3d(calc(-50% + ${dx}px), calc(-50% + ${dy}px), 0) rotate(${rot}deg) scale(${scale})`;
    };

    card.addEventListener("pointerdown", (e) => {
      dragging = true;
      highestZ += 1;
      card.style.zIndex = String(highestZ);
      startX = e.clientX - dx;
      startY = e.clientY - dy;
      card.classList.add("is-dragging");
      card.setPointerCapture(e.pointerId);
      applyPos(1.04);
    });

    card.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      dy = e.clientY - startY;
      applyPos(1.04);
    });

    const stopDrag = () => {
      if (!dragging) return;
      dragging = false;
      card.classList.remove("is-dragging");
      applyPos(1);
    };

    card.addEventListener("pointerup", stopDrag);
    card.addEventListener("pointercancel", stopDrag);

    card.addEventListener("keydown", (e) => {
      const step = 28;
      if (e.key === "ArrowLeft") dx -= step;
      else if (e.key === "ArrowRight") dx += step;
      else if (e.key === "ArrowUp") dy -= step;
      else if (e.key === "ArrowDown") dy += step;
      else return;

      e.preventDefault();
      highestZ += 1;
      card.style.zIndex = String(highestZ);
      applyPos(1);
    });
  });
}

export function initFlipCards() {
  const cards = document.querySelectorAll(".flip-card");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    });
  });
}

export function initViewRouter() {
  const sections = Array.from(document.querySelectorAll("[data-view]"));
  const miniPill = document.getElementById("mini-music-pill");
  if (!sections.length) return;

  const hashToView = {
    "#intro": "intro-gate",
    "#beranda": "birthday-wall",
    "#memories": "scrapbook",
    "#wishes": "flip-cards",
    "#letter": "birthday-letter",
    "#finale": "twilight-finale",
    "#secret": "secret-vault",
  };

  const viewToHash = Object.fromEntries(
    Object.entries(hashToView)
      .filter(([, view]) => view !== "intro-gate")
      .map(([hash, view]) => [view, hash]),
  );

  const viewBgMap = {
    "intro-gate": "var(--bg-sec-01)",
    "birthday-wall": "var(--bg-sec-01)",
    scrapbook: "var(--bg-sec-02)",
    "flip-cards": "var(--bg-sec-03)",
    "birthday-letter": "var(--bg-sec-04)",
    "twilight-finale": "var(--bg-sec-05)",
    "secret-vault": "var(--bg-sec-02)",
  };

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  let transitionTimer = null;
  let currentViewId = null;

  const activateView = (targetSection, resolvedId) => {
    sections.forEach((sec) => {
      const isMatch = sec === targetSection;
      sec.hidden = !isMatch;
      sec.classList.remove("is-leaving", "is-entering");
      sec.classList.toggle("is-active", isMatch);
      if (isMatch) {
        void sec.offsetWidth;
        sec.classList.add("is-entering");
      }
    });

    currentViewId = resolvedId;

    if (miniPill) {
      miniPill.hidden =
        resolvedId === "intro-gate" || resolvedId === "birthday-wall";
    }

    window.scrollTo({ top: 0, behavior: "auto" });
    window.dispatchEvent(
      new CustomEvent("viewchange", { detail: { viewId: resolvedId } }),
    );
  };

  const showView = (viewId, updateHash = true, animate = true) => {
    const targetSection =
      sections.find((sec) => sec.dataset.view === viewId) || sections[0];
    const resolvedId = targetSection.dataset.view;

    if (transitionTimer) {
      window.clearTimeout(transitionTimer);
      transitionTimer = null;
    }

    if (resolvedId === currentViewId && !targetSection.hidden) {
      return;
    }

    document.body.style.backgroundColor =
      viewBgMap[resolvedId] || "var(--bg-sec-01)";

    if (
      updateHash &&
      viewToHash[resolvedId] &&
      window.location.hash !== viewToHash[resolvedId]
    ) {
      history.pushState(null, "", viewToHash[resolvedId]);
    }

    const outgoingSection = sections.find((sec) => !sec.hidden);
    if (
      !animate ||
      prefersReduced ||
      !outgoingSection ||
      outgoingSection === targetSection
    ) {
      activateView(targetSection, resolvedId);
      return;
    }

    sections.forEach((sec) => {
      if (sec !== outgoingSection) {
        sec.hidden = true;
        sec.classList.remove("is-active", "is-leaving", "is-entering");
      }
    });

    outgoingSection.classList.remove("is-entering");
    outgoingSection.classList.add("is-leaving");

    transitionTimer = window.setTimeout(() => {
      transitionTimer = null;
      activateView(targetSection, resolvedId);
    }, 180);
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-nav-target]");
    if (!trigger) return;
    const nextView = trigger.getAttribute("data-nav-target");
    if (nextView) {
      showView(nextView, true, true);
    }
  });

  window.addEventListener("hashchange", () => {
    const fromHash = hashToView[window.location.hash] || "intro-gate";
    showView(fromHash, false, true);
  });

  const initialView = hashToView[window.location.hash] || "intro-gate";
  showView(initialView, false, false);
}

export function initInteractions() {
  // Section 02, 03, 05 interactions ditambahkan bertahap
}
