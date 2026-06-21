const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const frames = [
  {
    src: "assets/mist-storyboard/01_雾中山路_远处轮廓.png",
    title: "雾中山路",
    note: "远处轮廓从雨里出现。"
  },
  {
    src: "assets/mist-storyboard/02_雨雾山路_人物靠近.png",
    title: "人物靠近",
    note: "道路收窄，视线开始跟随人影。"
  },
  {
    src: "assets/mist-storyboard/03_近景人物_橙色镜片.png",
    title: "橙色镜片",
    note: "冷色雨雾里只留下一个暖色信号。"
  },
  {
    src: "assets/mist-storyboard/04_照片碎片_记忆爆发.png",
    title: "记忆爆发",
    note: "旅行照片像湿掉的底片一样浮起。"
  },
  {
    src: "assets/mist-storyboard/05_半透明残影_雾中溶解.png",
    title: "雾中溶解",
    note: "人物和山路开始互相穿透。"
  },
  {
    src: "assets/mist-storyboard/06_最终残影_信号封存.png",
    title: "信号封存",
    note: "最后一帧被收回到暗处。"
  }
];

const soundButton = $("[data-sound-toggle]");
const video = $("[data-mist-video]");
const frameMain = $("[data-frame-main]");
const frameViewer = $("[data-frame-viewer]");
const frameIndex = $("[data-frame-index]");
const frameTitle = $("[data-frame-title]");
const frameNote = $("[data-frame-note]");
const timelineButtons = $$("[data-frame]");
const transitionLabel = $(".transition-label");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const sound = {
  ctx: null,
  master: null,
  enabled: false,
  lastHover: 0
};

let activeFrame = 0;
let switchingTimer = 0;

function initAudio() {
  if (sound.ctx) return sound.ctx;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  sound.ctx = new AudioCtor();
  sound.master = sound.ctx.createGain();
  sound.master.gain.value = 0.38;
  sound.master.connect(sound.ctx.destination);
  return sound.ctx;
}

function tone(start, end, duration, volume = 0.06, type = "sine") {
  if (!sound.enabled || !sound.ctx || !sound.master) return;
  const now = sound.ctx.currentTime;
  const oscillator = sound.ctx.createOscillator();
  const gain = sound.ctx.createGain();
  const filter = sound.ctx.createBiquadFilter();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(start, now);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, end), now + duration);
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2400, now);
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

function noise(duration = 0.16, volume = 0.04) {
  if (!sound.enabled || !sound.ctx || !sound.master) return;
  const buffer = sound.ctx.createBuffer(1, Math.floor(sound.ctx.sampleRate * duration), sound.ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  }
  const source = sound.ctx.createBufferSource();
  const gain = sound.ctx.createGain();
  const filter = sound.ctx.createBiquadFilter();
  const now = sound.ctx.currentTime;

  filter.type = "bandpass";
  filter.frequency.value = 820;
  filter.Q.value = 1.4;
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  source.buffer = buffer;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(sound.master);
  source.start(now);
  source.stop(now + duration);
}

function setSoundButton() {
  soundButton?.setAttribute("aria-pressed", String(sound.enabled));
  if (soundButton) soundButton.textContent = sound.enabled ? "Sound on" : "Sound off";
  if (video) {
    video.muted = !sound.enabled;
    video.volume = sound.enabled ? 0.78 : 0;
    if (sound.enabled) video.play().catch(() => {});
  }
}

async function toggleSound() {
  const ctx = initAudio();
  if (!ctx) return;
  sound.enabled = !sound.enabled;
  if (ctx.state === "suspended") await ctx.resume().catch(() => {});
  setSoundButton();
  if (sound.enabled) {
    tone(180, 360, 0.34, 0.07, "triangle");
    window.setTimeout(() => noise(0.22, 0.038), 90);
  }
}

function setFrame(index, shouldSound = true) {
  const next = Math.max(0, Math.min(index, frames.length - 1));
  if (next === activeFrame && frameMain?.src.includes(frames[next].src)) return;
  activeFrame = next;
  const frame = frames[next];

  clearTimeout(switchingTimer);
  frameViewer?.classList.add("is-switching");
  timelineButtons.forEach((button) => button.classList.toggle("is-active", Number(button.dataset.frame) === next));

  window.setTimeout(() => {
    if (frameMain) {
      frameMain.src = frame.src;
      frameMain.alt = frame.title;
    }
    if (frameIndex) frameIndex.textContent = `${String(next + 1).padStart(2, "0")} / 06`;
    if (frameTitle) frameTitle.textContent = frame.title;
    if (frameNote) frameNote.textContent = frame.note;
  }, 90);

  switchingTimer = window.setTimeout(() => {
    frameViewer?.classList.remove("is-switching");
  }, 520);

  if (shouldSound) {
    tone(240 + next * 34, 120 + next * 18, 0.22, 0.045, "triangle");
    noise(0.12, 0.022);
  }
}

function setupTimeline() {
  timelineButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setFrame(Number(button.dataset.frame));
      frameViewer?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
    });
    button.addEventListener("pointerenter", () => {
      const now = performance.now();
      if (now - sound.lastHover > 140) {
        sound.lastHover = now;
        tone(420, 620, 0.08, 0.024);
      }
    });
  });
}

function setupFrameObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = entry.target;
      const index = Number(target.dataset.frame);
      if (Number.isFinite(index)) setFrame(index, false);
    });
  }, { rootMargin: "-35% 0px -45% 0px", threshold: 0.2 });

  timelineButtons.forEach((button) => observer.observe(button));
}

function setupPointer() {
  document.addEventListener("pointermove", (event) => {
    const x = `${((event.clientX / window.innerWidth) * 100).toFixed(2)}%`;
    const y = `${((event.clientY / window.innerHeight) * 100).toFixed(2)}%`;
    document.documentElement.style.setProperty("--mx", x);
    document.documentElement.style.setProperty("--my", y);

    if (!frameViewer) return;
    const rect = frameViewer.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    frameViewer.style.setProperty("--fog-size", inside ? `${Math.min(rect.width * 0.25, 220)}px` : "0px");
  }, { passive: true });
}

function setupTransitions() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-page-transition]");
    if (!link || event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (transitionLabel) transitionLabel.textContent = link.dataset.transitionLabel || "Afterimage Lab";
    tone(120, 56, 0.42, 0.06, "triangle");
    noise(0.36, 0.044);
    document.body.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.href = link.href;
    }, prefersReducedMotion ? 100 : 760);
  });
}

function boot() {
  document.body.classList.add("is-entering");
  setupTimeline();
  setupFrameObserver();
  setupPointer();
  setupTransitions();
  soundButton?.addEventListener("click", toggleSound);
  video?.addEventListener("canplay", () => {
    document.body.classList.add("is-video-ready");
  }, { once: true });
  video?.play().catch(() => {});

  window.setTimeout(() => {
    document.body.classList.add("is-loaded");
    document.body.classList.remove("is-entering");
  }, 260);
}

boot();
