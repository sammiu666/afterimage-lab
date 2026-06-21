const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const ambientCanvas = $("#ambientCanvas");
const ambientCtx = ambientCanvas?.getContext("2d", { alpha: true });
const trailLayer = $("#trailLayer");
const soundGate = $("[data-sound-gate]");
const enterSoundButton = $("[data-enter-sound]");
const soundToggle = $("[data-sound-toggle]");
const cursorOrb = $("[data-cursor-orb]");
const scrollMeter = $("[data-scroll-meter]");
const transitionCopy = $("[data-transition-copy]");
const heroStrip = $("[data-hero-strip]");
const filmRiver = $("[data-film-river]");
const liveRoomTitle = $("[data-live-room-title]");
const liveRoomNote = $("[data-live-room-note]");
const roomCards = $$(".room-card");
const roomBg = $("[data-room-bg]");
const roomDisc = $("[data-room-disc]");
const roomTitle = $("[data-room-title]");
const roomNote = $("[data-room-note]");
const roomCount = $("[data-room-count]");
const mistDevice = $("[data-mist-device]");
const mistVideo = $(".mist-video");
const navLinks = $$("[data-nav-target]");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarsePointer = window.matchMedia("(hover: none), (pointer: coarse)").matches;

const albumImages = [
  "assets/trail/旅行影集/web/佛山/samkk.jpg",
  "assets/trail/旅行影集/web/佛山/wakeup-coffee.JPG",
  "assets/trail/旅行影集/web/佛山/同济路-帅照1.jpg",
  "assets/trail/旅行影集/web/佛山/同济路-帅照2.jpg",
  "assets/trail/旅行影集/web/佛山/同济路-帅照3.jpg",
  "assets/trail/旅行影集/web/佛山/岭南天地.JPG",
  "assets/trail/旅行影集/web/川西/党岭1.jpg",
  "assets/trail/旅行影集/web/川西/党岭2.jpg",
  "assets/trail/旅行影集/web/川西/格底拉姆天空之城1.JPG",
  "assets/trail/旅行影集/web/川西/甲玉拉措.jpg",
  "assets/trail/旅行影集/web/川西/理小路1.jpg",
  "assets/trail/旅行影集/web/川西/理小路2.jpg",
  "assets/trail/旅行影集/web/广西/阳朔1.jpg",
  "assets/trail/旅行影集/web/广西/阳朔3.jpg",
  "assets/trail/旅行影集/web/广西/阳朔6.jpg",
  "assets/trail/旅行影集/web/汕头/落日1.JPG",
  "assets/trail/旅行影集/web/汕头/落日2.JPG",
  "assets/trail/旅行影集/web/深圳/大梅沙1.jpg",
  "assets/trail/旅行影集/web/深圳/园博园1.JPG",
  "assets/trail/旅行影集/web/深圳/园博园5.JPG",
  "assets/trail/旅行影集/web/深圳/宝安红树湾公园1.jpeg",
  "assets/trail/旅行影集/web/珠海/日月贝1.jpg",
  "assets/trail/旅行影集/web/韶关/湖心坝.jpg",
  "assets/trail/旅行影集/web/韶关/东华寺1.jpg",
  "assets/trail/旅行影集/web/韶关/黄花风铃木1.jpg"
];

const rooms = [
  {
    title: "Travel Film Archive",
    note: "55 photos · draggable chamber",
    image: "assets/trail/旅行影集/web/川西/甲玉拉措.jpg",
    mode: "archive"
  },
  {
    title: "Mist Memory",
    note: "Yunnan · rain portrait",
    image: "assets/alpine/IMG_2724.jpg",
    mode: "mist"
  },
  {
    title: "Route Memory",
    note: "road, map, fragments",
    image: "assets/trail/旅行影集/web/川西/理小路1.jpg",
    mode: "rooms"
  },
  {
    title: "Mountain Film",
    note: "weather, video, pulse",
    image: "assets/mist-storyboard/04_照片碎片_记忆爆发.png",
    mode: "mist"
  }
];

const pointer = {
  x: window.innerWidth * 0.5,
  y: window.innerHeight * 0.5,
  tx: window.innerWidth * 0.5,
  ty: window.innerHeight * 0.5,
  lastTrailX: window.innerWidth * 0.5,
  lastTrailY: window.innerHeight * 0.5,
  lastMoveX: window.innerWidth * 0.5,
  lastMoveY: window.innerHeight * 0.5,
  lastMoveTime: performance.now(),
  velocity: 0
};

const trailState = {
  index: 0,
  active: [],
  lastSpawn: 0,
  maxItems: coarsePointer ? 5 : 14
};

const sound = {
  ctx: null,
  master: null,
  enabled: false,
  muted: true,
  lastTrail: 0,
  lastMist: 0,
  lastHover: 0
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const lerp = (start, end, amount) => start + (end - start) * amount;
const rand = (min, max) => min + Math.random() * (max - min);

function initAudio() {
  if (sound.ctx) return sound.ctx;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  sound.ctx = new AudioCtor();
  sound.master = sound.ctx.createGain();
  sound.master.gain.value = 0.34;
  sound.master.connect(sound.ctx.destination);
  return sound.ctx;
}

function syncMistVideoAudio() {
  if (!mistVideo) return;
  const shouldPlayAudio = sound.enabled && !sound.muted && document.body.dataset.sceneMode === "mist";
  mistVideo.volume = shouldPlayAudio ? 0.72 : 0;
  mistVideo.muted = !shouldPlayAudio;
  if (shouldPlayAudio) {
    mistVideo.play().catch(() => {
      mistVideo.muted = true;
    });
  }
}

async function enableSound() {
  const ctx = initAudio();
  if (!ctx || !sound.master) return false;
  sound.enabled = true;
  sound.muted = false;
  updateSoundButton();
  syncMistVideoAudio();
  if (ctx.state === "suspended") {
    ctx.resume().then(() => playSound("unlock")).catch(() => {});
  } else {
    playSound("unlock");
  }
  return true;
}

function updateSoundButton() {
  if (!soundToggle) return;
  const isOn = sound.enabled && !sound.muted;
  soundToggle.textContent = isOn ? "Sound on" : "Sound off";
  soundToggle.setAttribute("aria-pressed", String(isOn));
}

function tone(freqStart, freqEnd, duration, type = "sine", volume = 0.08) {
  if (!sound.enabled || sound.muted || !sound.ctx || !sound.master) return;
  const now = sound.ctx.currentTime;
  const oscillator = sound.ctx.createOscillator();
  const gain = sound.ctx.createGain();
  const filter = sound.ctx.createBiquadFilter();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(freqStart, now);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2800, now);
  filter.frequency.exponentialRampToValueAtTime(520, now + duration);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(sound.master);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.02);
}

function noiseBurst(duration = 0.12, volume = 0.05, filterFreq = 1400) {
  if (!sound.enabled || sound.muted || !sound.ctx || !sound.master) return;
  const sampleRate = sound.ctx.sampleRate;
  const buffer = sound.ctx.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  }
  const source = sound.ctx.createBufferSource();
  const gain = sound.ctx.createGain();
  const filter = sound.ctx.createBiquadFilter();
  const now = sound.ctx.currentTime;

  filter.type = "bandpass";
  filter.frequency.value = filterFreq;
  filter.Q.value = 1.6;
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  source.buffer = buffer;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(sound.master);
  source.start(now);
  source.stop(now + duration);
}

function playSound(kind, intensity = 1) {
  if (!sound.enabled || sound.muted) return;
  const power = clamp(intensity, 0.2, 1.6);

  if (kind === "hover") {
    tone(460, 610, 0.09, "sine", 0.032 * power);
  }
  if (kind === "select") {
    tone(170, 310, 0.2, "triangle", 0.05 * power);
    noiseBurst(0.08, 0.028 * power, 2200);
  }
  if (kind === "trail") {
    tone(520 + power * 140, 760 + power * 260, 0.085, "sine", 0.024 * power);
    noiseBurst(0.055, 0.018 * power, 3000);
  }
  if (kind === "transition") {
    tone(120, 56, 0.48, "triangle", 0.07);
    noiseBurst(0.42, 0.058, 760);
  }
  if (kind === "mist") {
    noiseBurst(0.18, 0.028 * power, 980);
  }
  if (kind === "unlock") {
    tone(196, 392, 0.34, "triangle", 0.07);
    window.setTimeout(() => tone(392, 588, 0.24, "sine", 0.045), 80);
  }
}

function enterLab() {
  soundGate?.classList.add("is-hidden");
  document.body.classList.add("lab-entered");
  enableSound().catch(() => {
    sound.enabled = false;
    sound.muted = true;
    updateSoundButton();
  });
}

function preloadImages() {
  albumImages.concat(rooms.map((room) => room.image)).forEach((src) => {
    const img = new Image();
    img.decoding = "async";
    img.src = src;
  });
}

function renderHeroStrip() {
  if (!heroStrip) return;
  heroStrip.innerHTML = "";
  albumImages.slice(0, 7).forEach((src) => {
    const img = new Image();
    img.src = src;
    img.alt = "";
    img.loading = "lazy";
    heroStrip.appendChild(img);
  });
}

function renderFilmRiver() {
  if (!filmRiver) return;
  filmRiver.innerHTML = "";
  albumImages.slice(7, 19).forEach((src, index) => {
    const img = new Image();
    img.src = src;
    img.alt = "";
    img.loading = "lazy";
    img.style.setProperty("--i", index);
    filmRiver.appendChild(img);
  });
}

function setRoom(index, shouldPlay = true) {
  const roomIndex = clamp(index, 0, rooms.length - 1);
  const room = rooms[roomIndex];
  roomCards.forEach((card, cardIndex) => {
    card.classList.toggle("is-active", cardIndex === roomIndex);
  });
  if (roomBg) roomBg.src = room.image;
  if (roomDisc) roomDisc.src = room.image;
  if (roomTitle) roomTitle.textContent = room.title;
  if (roomNote) roomNote.textContent = room.note;
  if (roomCount) roomCount.textContent = `${String(roomIndex + 1).padStart(2, "0")} / ${String(rooms.length).padStart(2, "0")}`;
  if (shouldPlay && liveRoomTitle) liveRoomTitle.textContent = room.title;
  if (shouldPlay && liveRoomNote) liveRoomNote.textContent = room.note;
  if (shouldPlay) playSound("hover");
}

function spawnTrail(x, y, velocity) {
  if (!trailLayer || prefersReducedMotion) return;
  const now = performance.now();
  const minimumGap = clamp(110 - velocity * 32, 24, 110);
  if (now - trailState.lastSpawn < minimumGap) return;
  trailState.lastSpawn = now;

  const src = albumImages[trailState.index % albumImages.length];
  trailState.index += 1;

  const item = document.createElement("span");
  const img = new Image();
  const fast = clamp(velocity, 0, 2.8);
  const width = clamp(rand(110, 250) + fast * rand(20, 82), 112, 340);
  const ratio = Math.random() > 0.28 ? "4 / 3" : "3 / 4";
  const life = clamp(2600 - fast * 420 + rand(-160, 260), 1180, 2850);
  const driftX = rand(-34, 34) + (pointer.tx - pointer.lastMoveX) * 0.16;
  const driftY = rand(-26, 26) + (pointer.ty - pointer.lastMoveY) * 0.16;

  item.className = "trail-item";
  item.style.setProperty("--x", `${x}px`);
  item.style.setProperty("--y", `${y}px`);
  item.style.setProperty("--w", `${width}px`);
  item.style.setProperty("--ratio", ratio);
  item.style.setProperty("--rot", `${rand(-13, 13).toFixed(2)}deg`);
  item.style.setProperty("--radius", `${rand(5, 12).toFixed(1)}px`);
  item.style.setProperty("--life", `${life.toFixed(0)}ms`);
  item.style.setProperty("--drift-x", `${driftX.toFixed(1)}px`);
  item.style.setProperty("--drift-y", `${driftY.toFixed(1)}px`);
  img.src = src;
  img.alt = "";
  item.appendChild(img);
  trailLayer.appendChild(item);
  trailState.active.push(item);

  while (trailState.active.length > trailState.maxItems) {
    trailState.active.shift()?.remove();
  }

  window.setTimeout(() => {
    item.remove();
    trailState.active = trailState.active.filter((node) => node !== item);
  }, life + 120);

  if (now - sound.lastTrail > 120) {
    sound.lastTrail = now;
    playSound("trail", clamp(velocity * 0.65, 0.35, 1.45));
  }
}

function handlePointerMove(event) {
  const now = performance.now();
  const dx = event.clientX - pointer.lastMoveX;
  const dy = event.clientY - pointer.lastMoveY;
  const dt = Math.max(16, now - pointer.lastMoveTime);
  const distance = Math.hypot(dx, dy);
  const velocity = distance / dt;

  pointer.tx = event.clientX;
  pointer.ty = event.clientY;
  pointer.velocity = lerp(pointer.velocity, velocity, 0.25);
  pointer.lastMoveX = event.clientX;
  pointer.lastMoveY = event.clientY;
  pointer.lastMoveTime = now;

  if (cursorOrb) {
    cursorOrb.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%) scale(${clamp(0.9 + pointer.velocity * 1.8, 0.9, 2.3)})`;
  }

  const hero = $("#hero");
  if (!document.body.classList.contains("lab-entered") || !hero) return;
  const rect = hero.getBoundingClientRect();
  const isInHero = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
  if (!isInHero) return;

  const trailDistance = Math.hypot(event.clientX - pointer.lastTrailX, event.clientY - pointer.lastTrailY);
  const triggerDistance = clamp(78 - pointer.velocity * 92, 18, 78);
  if (trailDistance > triggerDistance) {
    pointer.lastTrailX = event.clientX;
    pointer.lastTrailY = event.clientY;
    spawnTrail(event.clientX, event.clientY, pointer.velocity);
  }
}

function resizeCanvas() {
  if (!ambientCanvas || !ambientCtx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
  ambientCanvas.width = Math.floor(window.innerWidth * dpr);
  ambientCanvas.height = Math.floor(window.innerHeight * dpr);
  ambientCanvas.style.width = `${window.innerWidth}px`;
  ambientCanvas.style.height = `${window.innerHeight}px`;
  ambientCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

const particles = Array.from({ length: 46 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: rand(0.6, 2.4),
  s: rand(0.08, 0.34),
  a: rand(0.12, 0.48)
}));

function drawAmbient(time = 0) {
  if (!ambientCtx || !ambientCanvas) return;
  const width = window.innerWidth;
  const height = window.innerHeight;
  pointer.x = lerp(pointer.x, pointer.tx, 0.08);
  pointer.y = lerp(pointer.y, pointer.ty, 0.08);

  ambientCtx.clearRect(0, 0, width, height);
  const bg = ambientCtx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, Math.max(width, height) * 0.72);
  bg.addColorStop(0, "rgba(120, 247, 255, 0.08)");
  bg.addColorStop(0.35, "rgba(255, 123, 55, 0.025)");
  bg.addColorStop(1, "rgba(5, 6, 10, 0)");
  ambientCtx.fillStyle = bg;
  ambientCtx.fillRect(0, 0, width, height);

  particles.forEach((particle, index) => {
    const drift = Math.sin(time * 0.00018 * particle.s + index) * 0.015;
    const x = ((particle.x + drift) % 1) * width;
    const y = ((particle.y + time * 0.000012 * particle.s) % 1) * height;
    ambientCtx.beginPath();
    ambientCtx.fillStyle = `rgba(246, 247, 251, ${particle.a})`;
    ambientCtx.arc(x, y, particle.r, 0, Math.PI * 2);
    ambientCtx.fill();
  });

  requestAnimationFrame(drawAmbient);
}

function updateScrollState() {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = clamp(window.scrollY / max, 0, 1);
  document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
  if (scrollMeter) scrollMeter.style.height = `${Math.min(360, window.innerHeight * 0.44)}px`;
}

function setupSceneObserver() {
  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    const id = visible.target.id;
    const mode = visible.target.dataset.scene || "trail";
    document.body.dataset.sceneMode = mode;
    syncMistVideoAudio();
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.navTarget === id);
    });
  }, { threshold: [0.32, 0.48, 0.66] });

  $$(".scene").forEach((section) => observer.observe(section));
}

function setupRoomCards() {
  roomCards.forEach((card) => {
    const index = Number(card.dataset.room || 0);
    card.addEventListener("mouseenter", () => setRoom(index));
    card.addEventListener("focus", () => setRoom(index));
    card.addEventListener("click", () => playSound("select"));
  });
  setRoom(0, false);
}

function activateRoomFromPointer(event) {
  const card = event.target.closest?.(".room-card");
  if (!card) return;
  const index = Number(card.dataset.room || 0);
  if (!card.classList.contains("is-active")) setRoom(index);
}

function setupMistInteraction() {
  if (!mistDevice) return;
  mistDevice.addEventListener("pointermove", (event) => {
    const rect = mistDevice.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    mistDevice.style.setProperty("--mist-x", `${x.toFixed(2)}%`);
    mistDevice.style.setProperty("--mist-y", `${y.toFixed(2)}%`);
    mistDevice.style.setProperty("--mist-size", `${clamp(rect.width * 0.22 + pointer.velocity * 80, 120, rect.width * 0.46).toFixed(0)}px`);
    mistDevice.style.setProperty("--mist-reveal", "0.72");
    const now = performance.now();
    if (now - sound.lastMist > 260) {
      sound.lastMist = now;
      playSound("mist", 0.8);
    }
  });
  mistDevice.addEventListener("pointerleave", () => {
    mistDevice.style.setProperty("--mist-reveal", "0");
    mistDevice.style.setProperty("--mist-size", "0px");
  });
}

function setupNavigation() {
  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => playSound("hover", 0.7));
    link.addEventListener("click", (event) => {
      const targetId = link.dataset.navTarget;
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) return;
      event.preventDefault();
      playSound("select");
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    });
  });
}

function setupTransitions() {
  $$("[data-page-transition]").forEach((link) => {
    link.addEventListener("mouseenter", () => playSound("hover"));
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (transitionCopy) {
        transitionCopy.textContent = link.dataset.transitionLabel || "Afterimage Lab";
      }
      playSound("transition");
      document.body.classList.add("is-leaving");
      window.setTimeout(() => {
        window.location.href = href;
      }, prefersReducedMotion ? 120 : 760);
    });
  });
}

function setupSoundControls() {
  enterSoundButton?.addEventListener("click", enterLab);
  soundToggle?.addEventListener("click", async () => {
    if (!sound.enabled) {
      await enableSound();
      document.body.classList.add("lab-entered");
      soundGate?.classList.add("is-hidden");
      return;
    }
    sound.muted = !sound.muted;
    updateSoundButton();
    syncMistVideoAudio();
    if (!sound.muted) playSound("unlock");
  });

  document.addEventListener("pointerdown", (event) => {
    if (!event.target.closest("a, button")) return;
    playSound("select", 0.85);
  });
}

function setupPointerFeedback() {
  document.addEventListener("pointermove", handlePointerMove, { passive: true });
  document.addEventListener("pointermove", activateRoomFromPointer, { passive: true });
  document.addEventListener("mousemove", activateRoomFromPointer, { passive: true });
  document.addEventListener("pointerover", (event) => {
    if (event.target.closest("a, button, .mist-device, .room-card")) {
      document.body.classList.add("is-pointer-active");
      const now = performance.now();
      if (now - sound.lastHover > 130) {
        sound.lastHover = now;
        playSound("hover", 0.62);
      }
    }
  });
  document.addEventListener("pointerout", (event) => {
    if (event.target.closest("a, button, .mist-device, .room-card")) {
      document.body.classList.remove("is-pointer-active");
    }
  });
}

function boot() {
  preloadImages();
  renderHeroStrip();
  renderFilmRiver();
  setupSoundControls();
  setupPointerFeedback();
  setupRoomCards();
  setupMistInteraction();
  setupNavigation();
  setupTransitions();
  setupSceneObserver();
  updateScrollState();
  resizeCanvas();
  requestAnimationFrame(drawAmbient);

  window.addEventListener("resize", () => {
    resizeCanvas();
    updateScrollState();
  }, { passive: true });
  window.addEventListener("scroll", updateScrollState, { passive: true });

  window.setTimeout(() => {
    document.body.classList.add("is-loaded");
  }, 220);
}

boot();
