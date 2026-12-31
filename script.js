const notes = [
  {
    id: 1,
    category: "everyday",
    title: "i love all that",
    body: "disturb me. update me. show your jealous side. yap non stop. spam me photos/texts. tell me how your day went. show me your fit. call me anytime. i genuinely love all that, so never feel like you're being \"too much\" around me."
  },
  {
    id: 2,
    category: "everyday",
    title: "no need to filter",
    body: "i like the version of you that doesn't try to look composed all the time. the tired one, the overly excited one, even the one complaining about random things. you don't have to edit yourself when we talk."
  },
  {
    id: 3,
    category: "everyday",
    title: "the random updates",
    body: "you don't need a big reason to text me. a picture of your food, a minor inconvenience, or a song you're currently looping — sending those over always makes my day a little better."
  },
  {
    id: 4,
    category: "everyday",
    title: "being quiet together",
    body: "it's nice that we don't always have to fill the silence. just knowing you're there, doing your own thing while i do mine, already feels comfortable enough."
  },
  {
    id: 5,
    category: "reassurance",
    title: "learning the unseen",
    body: "btw i wanna learn things about you that no one has cared enough to get to know. the small habits, the weird triggers, the stuff you usually keep to yourself — i'm actually paying attention."
  },
  {
    id: 6,
    category: "reassurance",
    title: "no rush",
    body: "if you're having a slow day or your social battery is completely drained, take your time. you don't owe me instant replies or fake energy. i'm not going anywhere just because you need a breather."
  },
  {
    id: 7,
    category: "reassurance",
    title: "when things feel heavy",
    body: "you don't always have to be the one figuring everything out on your own. if today feels overwhelming, let me carry some of the noise for a bit, even if it's just by listening."
  },
  {
    id: 8,
    category: "reassurance",
    title: "you're easy to choose",
    body: "loving you doesn't feel like a chore or a puzzle i have to stress over. even on days when things get messy or we're both tired, choosing you is still the easiest decision."
  },
  {
    id: 9,
    category: "year-end",
    title: "before the year ends",
    body: "as this year wraps up, i just want you to know i'm genuinely glad life brought us together. out of everything that happened, having you in my corner was easily the best part of it."
  },
  {
    id: 10,
    category: "year-end",
    title: "ordinary days ahead",
    body: "i'm not just excited for big milestones or fancy trips with you. i'm mostly looking forward to the boring tuesdays, random errands, and figuring out what to eat for the hundredth time."
  },
  {
    id: 11,
    category: "year-end",
    title: "still curious",
    body: "even as we get more used to each other, i don't ever want to stop asking you questions. there's still a lot of you i haven't seen yet, and i'm looking forward to finding out."
  },
  {
    id: 12,
    category: "year-end",
    title: "at our own pace",
    body: "we don't have to rush anything or compare where we are to anyone else. as long as we keep being honest and showing up for each other, we'll be fine."
  },
  {
    id: 13,
    category: "random",
    title: "unfiltered honesty",
    body: "you have this way of grounding me without even trying. one quick call or a stupid joke from you is usually enough to snap me out of a bad mood."
  },
  {
    id: 14,
    category: "random",
    title: "the little details",
    body: "it's funny how quickly i started noticing things that remind me of you — a specific color, a meme you'd definitely laugh at, or something you'd probably complain about."
  },
  {
    id: 15,
    category: "random",
    title: "lucky timing",
    body: "sometimes i still think about how easily we could've missed each other. glad the timing worked out the way it did."
  },
  {
    id: 16,
    category: "random",
    title: "in case you forgot",
    body: "no deep reason for this card. just a quick reminder that you're appreciated more than i probably say out loud."
  }
];

const loader = document.getElementById("loader");
const gateView = document.getElementById("gateView");
const loadingView = document.getElementById("loadingView");
const openGateBtn = document.getElementById("openGateBtn");
const loaderPercent = document.getElementById("loaderPercent");
const liquidGroup = document.getElementById("liquidGroup");
const skipLoaderBtn = document.getElementById("skipLoaderBtn");
const app = document.getElementById("app");

const bgAudio = document.getElementById("bgAudio");
const nowPlayingPill = document.getElementById("nowPlayingPill");
const npStatus = document.getElementById("npStatus");
const npTrack = document.getElementById("npTrack");
const audioToggleBtn = document.getElementById("audioToggleBtn");
const npIconPlay = document.getElementById("npIconPlay");
const npIconPause = document.getElementById("npIconPause");
const npCloseBtn = document.getElementById("npCloseBtn");
const npRestoreBtn = document.getElementById("npRestoreBtn");

const tabShell = document.getElementById("tabShell");
const tabBar = document.getElementById("tabBar");
const tabPill = document.getElementById("tabPill");
const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
const cardsGrid = document.getElementById("cardsGrid");

const motionToggle = document.getElementById("motionToggle");
const motionLabel = document.getElementById("motionLabel");
const toggleThumb = document.querySelector(".toggle-thumb");

const noteModal = document.getElementById("noteModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalPanel = document.getElementById("modalPanel");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalIndex = document.getElementById("modalIndex");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const prevNoteBtn = document.getElementById("prevNoteBtn");
const nextNoteBtn = document.getElementById("nextNoteBtn");

const canvas = document.getElementById("heartsCanvas");
const ctx = canvas.getContext("2d");

let currentFilter = "all";
let visibleNotes = notes.slice();
let activeModalIndex = 0;
let loaderFinished = false;
let loaderRafId = null;

let audioStarted = false;
let audioUserPaused = false;
let audioMissing = false;
let audioFadeTimer = null;

let motionEnabled = true;
let heartsRafId = null;
let viewWidth = 0;
let viewHeight = 0;
let lastWidth = window.innerWidth;
let clusters = [];

function padNumber(num) {
  return String(num).padStart(2, "0");
}

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function setSafeVolume(val) {
  try {
    bgAudio.volume = Math.max(0, Math.min(1, val));
  } catch (err) {}
}

function stopVolumeFade() {
  if (audioFadeTimer) {
    clearInterval(audioFadeTimer);
    audioFadeTimer = null;
  }
}

function fadeVolumeIn() {
  stopVolumeFade();
  let vol = 0.06;
  setSafeVolume(vol);
  audioFadeTimer = setInterval(function () {
    if (bgAudio.paused || audioUserPaused) {
      stopVolumeFade();
      return;
    }
    vol += 0.05;
    if (vol >= 0.85) {
      setSafeVolume(0.85);
      stopVolumeFade();
      return;
    }
    setSafeVolume(vol);
  }, 80);
}

function updateAudioUI() {
  if (audioMissing) {
    npStatus.textContent = "audio missing";
    npTrack.textContent = "put hanya-untukmu.mp3 in for-mekong/";
    nowPlayingPill.classList.add("is-paused");
    npIconPlay.classList.remove("is-gone");
    npIconPause.classList.add("is-gone");
    return;
  }

  npTrack.textContent = "Hanya Untukmu - Ten2Five (mekong's favorite)";
  const isPlaying = !bgAudio.paused && !bgAudio.muted;
  if (isPlaying) {
    npStatus.textContent = "now playing";
    nowPlayingPill.classList.remove("is-paused");
    npIconPlay.classList.add("is-gone");
    npIconPause.classList.remove("is-gone");
  } else {
    npStatus.textContent = "paused";
    nowPlayingPill.classList.add("is-paused");
    npIconPlay.classList.remove("is-gone");
    npIconPause.classList.add("is-gone");
  }
}

function triggerAudioPlayback() {
  if (audioStarted || audioUserPaused || audioMissing) return;
  audioStarted = true;
  bgAudio.muted = false;
  try {
    bgAudio.currentTime = 0;
  } catch (err) {}
  setSafeVolume(0.06);

  if (bgAudio.paused) {
    const playPromise = bgAudio.play();
    if (playPromise !== undefined) {
      playPromise.then(function () {
        fadeVolumeIn();
        updateAudioUI();
      }).catch(function () {
        audioStarted = false;
        updateAudioUI();
      });
    } else {
      fadeVolumeIn();
      updateAudioUI();
    }
  } else {
    fadeVolumeIn();
    updateAudioUI();
  }
}

bgAudio.addEventListener("error", function () {
  audioMissing = true;
  stopVolumeFade();
  updateAudioUI();
});

bgAudio.addEventListener("play", updateAudioUI);
bgAudio.addEventListener("pause", updateAudioUI);
bgAudio.addEventListener("volumechange", updateAudioUI);

audioToggleBtn.addEventListener("click", function () {
  if (audioMissing) return;
  if (bgAudio.paused || bgAudio.muted) {
    audioUserPaused = false;
    audioStarted = true;
    bgAudio.muted = false;
    setSafeVolume(0.85);
    const resumePromise = bgAudio.play();
    if (resumePromise !== undefined) {
      resumePromise.then(updateAudioUI).catch(updateAudioUI);
    } else {
      updateAudioUI();
    }
  } else {
    audioUserPaused = true;
    stopVolumeFade();
    bgAudio.pause();
    updateAudioUI();
  }
});

npCloseBtn.addEventListener("click", function () {
  nowPlayingPill.classList.remove("is-visible");
  npRestoreBtn.classList.add("is-visible");
});

npRestoreBtn.addEventListener("click", function () {
  npRestoreBtn.classList.remove("is-visible");
  nowPlayingPill.classList.add("is-visible");
});

function updateTabFades() {
  const maxScroll = tabShell.scrollWidth - tabShell.clientWidth;
  tabShell.classList.remove("fade-left", "fade-right", "fade-both");
  if (maxScroll <= 2) return;
  const atStart = tabShell.scrollLeft <= 2;
  const atEnd = tabShell.scrollLeft >= maxScroll - 2;
  if (!atStart && !atEnd) {
    tabShell.classList.add("fade-both");
  } else if (atStart) {
    tabShell.classList.add("fade-right");
  } else if (atEnd) {
    tabShell.classList.add("fade-left");
  }
}

function finishLoader() {
  if (loaderFinished) return;
  loaderFinished = true;
  if (loaderRafId) cancelAnimationFrame(loaderRafId);
  if (!audioStarted && !audioUserPaused) {
    triggerAudioPlayback();
  }
  liquidGroup.setAttribute("transform", "translate(0, -18)");
  loaderPercent.textContent = "100%";
  loader.classList.add("is-hidden");
  document.body.classList.remove("is-loading");
  app.classList.add("is-ready");
  nowPlayingPill.classList.add("is-visible");
  updateAudioUI();
  updateTabPill();
  updateTabFades();
}

function startLoader() {
  const duration = 2600;
  const startTime = performance.now();

  function tick(now) {
    if (loaderFinished) return;
    const rawProgress = Math.min((now - startTime) / duration, 1);
    const eased = easeInOutQuad(rawProgress);
    const pct = Math.round(eased * 100);
    const waveY = 102 - eased * 120;

    loaderPercent.textContent = pct + "%";
    liquidGroup.setAttribute("transform", "translate(0, " + waveY.toFixed(2) + ")");

    if (pct >= 50 && !audioStarted) {
      triggerAudioPlayback();
    }

    if (rawProgress < 1) {
      loaderRafId = requestAnimationFrame(tick);
    } else {
      setTimeout(finishLoader, 240);
    }
  }

  loaderRafId = requestAnimationFrame(tick);
}

openGateBtn.addEventListener("click", function () {
  gateView.classList.add("is-gone");
  loadingView.classList.remove("is-gone");

  if (!audioMissing) {
    bgAudio.muted = true;
    try {
      bgAudio.currentTime = 0;
    } catch (err) {}
    const unlockPromise = bgAudio.play();
    if (unlockPromise !== undefined) {
      unlockPromise.catch(function () {});
    }
  }

  startLoader();
});

skipLoaderBtn.addEventListener("click", finishLoader);

function updateTabPill() {
  const activeBtn = tabBar.querySelector(".tab-btn.is-active");
  if (!activeBtn) return;
  tabPill.style.width = activeBtn.offsetWidth + "px";
  tabPill.style.transform = "translateX(" + activeBtn.offsetLeft + "px)";
}

function renderCards(filter) {
  currentFilter = filter;
  visibleNotes = filter === "all"
    ? notes.slice()
    : notes.filter(function (item) { return item.category === filter; });

  cardsGrid.innerHTML = "";

  visibleNotes.forEach(function (note, idx) {
    const slot = document.createElement("div");
    slot.className = "card-slot";
    slot.style.animationDelay = Math.min(idx * 38, 320) + "ms";

    const floater = document.createElement("div");
    floater.className = "card-float";
    const dur = (6.2 + (idx % 4) * 0.75).toFixed(2);
    const delay = ((idx % 5) * -1.1).toFixed(2);
    floater.style.setProperty("--float-dur", dur + "s");
    floater.style.setProperty("--float-delay", delay + "s");

    const card = document.createElement("button");
    card.type = "button";
    card.className = "note-card";

    const topGroup = document.createElement("div");

    const head = document.createElement("div");
    head.className = "card-head";
    const numSpan = document.createElement("span");
    numSpan.className = "card-num";
    numSpan.textContent = padNumber(note.id);
    const catSpan = document.createElement("span");
    catSpan.textContent = note.category;
    head.appendChild(numSpan);
    head.appendChild(catSpan);

    const titleEl = document.createElement("h2");
    titleEl.className = "card-title";
    titleEl.textContent = note.title;

    const previewEl = document.createElement("p");
    previewEl.className = "card-preview";
    previewEl.textContent = note.body;

    topGroup.appendChild(head);
    topGroup.appendChild(titleEl);
    topGroup.appendChild(previewEl);

    const foot = document.createElement("div");
    foot.className = "card-foot";
    foot.innerHTML = "<span>read note</span><svg viewBox='0 0 24 24' width='14' height='14' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12h14M13 6l6 6-6 6'></path></svg>";

    card.appendChild(topGroup);
    card.appendChild(foot);
    card.addEventListener("click", function () {
      openModal(idx);
    });

    floater.appendChild(card);
    slot.appendChild(floater);
    cardsGrid.appendChild(slot);
  });
}

tabShell.addEventListener("scroll", updateTabFades, { passive: true });

tabButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (btn.classList.contains("is-active")) return;
    tabButtons.forEach(function (b) {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    updateTabPill();
    renderCards(btn.dataset.filter);
    btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    setTimeout(updateTabFades, 280);
  });
});

function populateModal(index) {
  const note = visibleNotes[index];
  if (!note) return;
  activeModalIndex = index;
  modalIndex.textContent = padNumber(index + 1) + " / " + padNumber(visibleNotes.length);
  modalCategory.textContent = note.category;
  modalTitle.textContent = note.title;
  modalBody.textContent = note.body;
  modalPanel.scrollTop = 0;
}

function openModal(index) {
  populateModal(index);
  noteModal.classList.add("is-open");
  noteModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  noteModal.classList.remove("is-open");
  noteModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function stepModal(delta) {
  if (!visibleNotes.length) return;
  const nextIdx = (activeModalIndex + delta + visibleNotes.length) % visibleNotes.length;
  populateModal(nextIdx);
}

modalCloseBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);
prevNoteBtn.addEventListener("click", function () { stepModal(-1); });
nextNoteBtn.addEventListener("click", function () { stepModal(1); });

document.addEventListener("keydown", function (event) {
  if (!noteModal.classList.contains("is-open")) return;
  if (event.key === "Escape") closeModal();
  if (event.key === "ArrowLeft") stepModal(-1);
  if (event.key === "ArrowRight") stepModal(1);
});

function applyMotionState(isOn, animateThumb) {
  motionEnabled = isOn;
  document.body.classList.toggle("motion-off", !isOn);
  motionLabel.textContent = isOn ? "motion" : "quiet";

  if (animateThumb) {
    toggleThumb.classList.remove("squash-on", "squash-off");
    void toggleThumb.offsetWidth;
    toggleThumb.classList.add(isOn ? "squash-on" : "squash-off");
  }

  if (isOn) {
    startHeartsLoop();
  } else {
    stopHeartsLoop();
  }
}

motionToggle.addEventListener("change", function () {
  applyMotionState(motionToggle.checked, true);
});

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  viewWidth = window.innerWidth;
  viewHeight = window.innerHeight;
  canvas.width = Math.floor(viewWidth * dpr);
  canvas.height = Math.floor(viewHeight * dpr);
  canvas.style.width = viewWidth + "px";
  canvas.style.height = viewHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createCluster(randomY) {
  const heartCount = 3 + Math.floor(Math.random() * 2);
  const items = [];
  for (let i = 0; i < heartCount; i++) {
    items.push({
      ox: (Math.random() - 0.5) * 62,
      oy: (Math.random() - 0.5) * 56,
      size: 6 + Math.random() * 10,
      alpha: 0.045 + Math.random() * 0.075,
      tilt: (Math.random() - 0.5) * 0.4
    });
  }
  return {
    x: Math.random() * viewWidth,
    y: randomY ? Math.random() * (viewHeight + 120) : viewHeight + 70 + Math.random() * 80,
    speed: 0.22 + Math.random() * 0.28,
    swayAmp: 8 + Math.random() * 16,
    swayFreq: 0.004 + Math.random() * 0.006,
    phase: Math.random() * Math.PI * 2,
    items: items
  };
}

function initClusters() {
  const count = viewWidth < 640 ? 7 : 12;
  clusters = [];
  for (let i = 0; i < count; i++) {
    clusters.push(createCluster(true));
  }
}

function drawHeartShape(x, y, size, tilt, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.scale(size / 20, size / 20);
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.bezierCurveTo(-12, -2, -16, -12, -8, -16);
  ctx.bezierCurveTo(-3, -18, 0, -14, 0, -10);
  ctx.bezierCurveTo(0, -14, 3, -18, 8, -16);
  ctx.bezierCurveTo(16, -12, 12, -2, 0, 6);
  ctx.closePath();
  ctx.fillStyle = "rgba(222, 92, 118, " + alpha.toFixed(3) + ")";
  ctx.fill();
  ctx.restore();
}

function renderHeartsFrame(time) {
  if (!motionEnabled) return;
  ctx.clearRect(0, 0, viewWidth, viewHeight);

  for (let i = 0; i < clusters.length; i++) {
    const c = clusters[i];
    c.y -= c.speed;
    const swayX = Math.sin(time * c.swayFreq + c.phase) * c.swayAmp;

    if (c.y < -80) {
      clusters[i] = createCluster(false);
      continue;
    }

    for (let j = 0; j < c.items.length; j++) {
      const h = c.items[j];
      drawHeartShape(c.x + swayX + h.ox, c.y + h.oy, h.size, h.tilt, h.alpha);
    }
  }

  heartsRafId = requestAnimationFrame(renderHeartsFrame);
}

function startHeartsLoop() {
  if (heartsRafId) cancelAnimationFrame(heartsRafId);
  heartsRafId = requestAnimationFrame(renderHeartsFrame);
}

function stopHeartsLoop() {
  if (heartsRafId) {
    cancelAnimationFrame(heartsRafId);
    heartsRafId = null;
  }
}

window.addEventListener("resize", function () {
  const prevWidth = lastWidth;
  resizeCanvas();
  if ((prevWidth < 640) !== (viewWidth < 640)) {
    initClusters();
  } else {
    for (let i = 0; i < clusters.length; i++) {
      if (clusters[i].x > viewWidth) {
        clusters[i].x = Math.random() * viewWidth;
      }
    }
  }
  lastWidth = viewWidth;
  updateTabPill();
  updateTabFades();
});

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(function () {
    updateTabPill();
    updateTabFades();
  });
}

resizeCanvas();
initClusters();
renderCards("all");
updateTabPill();
updateTabFades();
updateAudioUI();

const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (prefersReduced) {
  motionToggle.checked = false;
  applyMotionState(false, false);
} else {
  applyMotionState(true, false);
}