const shell = document.querySelector(".lab-index");
const links = [...document.querySelectorAll(".project-link")];
const moodButtons = [...document.querySelectorAll("[data-mood]")].filter((button) => button.tagName === "BUTTON");
const soundToggle = document.querySelector("[data-sound-toggle]");
const previewBg = document.querySelector("[data-preview-bg]");
const previewOrb = document.querySelector("[data-preview-orb]");
const previewTitle = document.querySelector("[data-preview-title]");
const previewNote = document.querySelector("[data-preview-note]");
const previewCount = document.querySelector("[data-preview-count]");
const imageTrace = document.querySelector("[data-image-trace]");
const preview = document.querySelector(".project-preview");

const projects = [
  {
    title: "Mist Memory",
    note: "rain portrait, Yunnan",
    image: "assets/alpine/IMG_2724.jpg",
    trace: ["assets/alpine/IMG_2721.jpg", "assets/alpine/IMG_2723.jpg", "assets/alpine/DSCF0311.jpg"]
  },
  {
    title: "Travel Film Archive",
    note: "55 photos, chamber",
    image: "assets/trail/旅行影集/web/川西/甲玉拉措.jpg",
    trace: [
      "assets/trail/旅行影集/web/广西/阳朔1.jpg",
      "assets/trail/旅行影集/web/深圳/大梅沙1.jpg",
      "assets/trail/旅行影集/web/韶关/湖心坝.jpg"
    ]
  },
  {
    title: "Route Memory",
    note: "map, road, fragments",
    image: "assets/trail/旅行影集/web/川西/理小路1.jpg",
    trace: [
      "assets/trail/旅行影集/web/川西/理小路2.jpg",
      "assets/trail/旅行影集/web/川西/党岭1.jpg",
      "assets/trail/旅行影集/web/川西/格底拉姆天空之城1.JPG"
    ]
  },
  {
    title: "Mountain Film",
    note: "video, weather, portrait",
    image: "assets/alpine/IMG_2726.jpg",
    trace: ["assets/alpine/IMG_2720.jpg", "assets/alpine/IMG_2722.jpg", "assets/alpine/IMG_2725.jpg"]
  },
  {
    title: "Night Archive",
    note: "city lights, slow shutter",
    image: "assets/trail/旅行影集/web/汕头/落日1.JPG",
    trace: [
      "assets/trail/旅行影集/web/汕头/落日2.JPG",
      "assets/trail/旅行影集/web/深圳/园博园5.JPG",
      "assets/trail/旅行影集/web/珠海/日月贝1.jpg"
    ]
  }
];

let activeIndex = 0;
let audioContext = null;
let masterGain = null;
let soundEnabled = false;

function ensureAudio() {
  if (audioContext) return audioContext;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  audioContext = new AudioCtor();
  masterGain = audioContext.createGain();
  masterGain.gain.value = 0.11;
  masterGain.connect(audioContext.destination);
  return audioContext;
}

function playTone(type = "hover") {
  if (!soundEnabled || !ensureAudio() || !masterGain) return;
  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const filter = audioContext.createBiquadFilter();
  const isSelect = type === "select";
  const isMood = type === "mood";

  oscillator.type = isMood ? "triangle" : "sine";
  oscillator.frequency.setValueAtTime(isSelect ? 196 : isMood ? 124 : 420, now);
  oscillator.frequency.exponentialRampToValueAtTime(isSelect ? 392 : isMood ? 248 : 560, now + (isSelect ? 0.14 : 0.09));

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(isSelect ? 1400 : 2200, now);
  filter.frequency.exponentialRampToValueAtTime(isSelect ? 520 : 900, now + 0.24);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(isMood ? 0.09 : 0.12, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + (isSelect ? 0.32 : 0.16));

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  oscillator.start(now);
  oscillator.stop(now + (isSelect ? 0.34 : 0.18));
}

function spawnTrace(project, index) {
  if (!imageTrace || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const src = project.trace[index % project.trace.length];
  const item = document.createElement("span");
  const img = document.createElement("img");
  const x = 18 + Math.random() * 64;
  const y = 16 + Math.random() * 58;
  item.className = "trace-image";
  item.style.left = `${x}%`;
  item.style.top = `${y}%`;
  item.style.setProperty("--rot", `${(-8 + Math.random() * 16).toFixed(2)}deg`);
  item.style.setProperty("--dx", `${(-26 + Math.random() * 52).toFixed(1)}px`);
  item.style.setProperty("--dy", `${(-18 + Math.random() * 36).toFixed(1)}px`);
  img.src = src;
  img.alt = "";
  item.appendChild(img);
  imageTrace.appendChild(item);
  window.setTimeout(() => item.remove(), 950);
}

function setActive(index, triggerSound = true) {
  const next = Math.max(0, Math.min(projects.length - 1, index));
  if (next === activeIndex && triggerSound) {
    playTone("hover");
  }
  activeIndex = next;
  const project = projects[activeIndex];

  links.forEach((link, linkIndex) => {
    link.classList.toggle("is-active", linkIndex === activeIndex);
  });

  previewBg.src = project.image;
  previewOrb.src = project.image;
  previewTitle.textContent = project.title;
  previewNote.textContent = project.note;
  previewCount.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
  preview?.style.setProperty("--orb-x", `${((activeIndex % 2) * 16 - 8).toFixed(1)}px`);
  preview?.style.setProperty("--orb-y", `${((activeIndex % 3) * 8 - 8).toFixed(1)}px`);
  if (triggerSound) spawnTrace(project, activeIndex);
  if (triggerSound) playTone("select");
}

links.forEach((link, index) => {
  link.addEventListener("mouseenter", () => setActive(index));
  link.addEventListener("focus", () => setActive(index));
  link.addEventListener("click", () => playTone("select"));
});

function activateFromPointer(event) {
  const hoveredLink = event.target.closest?.(".project-link");
  if (!hoveredLink) return;
  const index = Number(hoveredLink.dataset.index);
  if (Number.isFinite(index) && index !== activeIndex) setActive(index);
}

document.addEventListener("pointermove", activateFromPointer);
document.addEventListener("mousemove", activateFromPointer);

moodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const mood = button.dataset.mood;
    shell.dataset.mood = mood;
    moodButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    playTone("mood");
  });
});

soundToggle?.addEventListener("click", async () => {
  ensureAudio();
  soundEnabled = !soundEnabled;
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  soundToggle.textContent = soundEnabled ? "Sound on" : "Sound off";
  if (!soundEnabled) return;
  if (audioContext?.state === "suspended") {
    audioContext.resume().then(() => playTone("mood")).catch(() => {});
  } else {
    playTone("mood");
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "ArrowRight") {
    event.preventDefault();
    setActive((activeIndex + 1) % projects.length);
  }
  if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
    event.preventDefault();
    setActive((activeIndex - 1 + projects.length) % projects.length);
  }
});

setActive(0, false);
