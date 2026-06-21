const albumRoot = "assets/trail/旅行影集/web/";

const chapterMeta = [
  { directory: "佛山", id: "foshan", title: "FOSHAN", label: "佛山", short: "城市日光", tone: "city", summary: "城市边缘的日光、白墙和行走的片刻，被整理成一份私人旅行档案。", route: "岭南天地 / 深藏咖啡店 / samkk" },
  { directory: "川西", id: "dangling", title: "CHUANXI", label: "川西", short: "雪线湖光", tone: "mountain", summary: "雪线、湖水、金色树林和高原公路，把画面拉成一场冷空气里的长镜头。", route: "党岭 / 格底拉姆 / 理小路" },
  { directory: "广西", id: "yangshuo", title: "GUANGXI", label: "广西", short: "山水窗边", tone: "warm", summary: "木窗、红花、山影和慢下来的空气，像一段被阳光收藏的南方假日。", route: "阳朔 / karst light / warm window" },
  { directory: "汕头", id: "shantou", title: "SHANTOU", label: "汕头", short: "海边落日", tone: "coast", summary: "落日把海边的空气压成柔软的颜色，像一段短暂但清晰的停顿。", route: "Shantou / sunset / sea light" },
  { directory: "深圳", id: "shenzhen", title: "SHENZHEN", label: "深圳", short: "蓝白城市", tone: "city", summary: "蓝天、白色建筑、公园和海风感的城市片段，干净得像一个新的开始。", route: "园博园 / 大梅沙 / 深圳大学" },
  { directory: "珠海", id: "zhuhai", title: "ZHUHAI", label: "珠海", short: "海边松弛", tone: "coast", summary: "海面、空气和轻盈的蓝色，让这一组照片带着一点靠岸的松弛。", route: "UIC / 日月贝 / soft landing" },
  { directory: "韶关", id: "shaoguan", title: "SHAOGUAN", label: "韶关", short: "林间旧色", tone: "warm", summary: "山路、林间和旧时光的颜色，构成一组更安静也更有颗粒感的旅途。", route: "东华寺 / 南华寺 / 黄花风铃木" },
];

const fallbackAlbumImages = [
  "assets/trail/旅行影集/web/川西/党岭1.jpg",
  "assets/trail/旅行影集/web/川西/党岭2.jpg",
  "assets/trail/旅行影集/web/川西/党岭3.jpg",
  "assets/trail/旅行影集/web/川西/党岭4.jpg",
  "assets/trail/旅行影集/web/川西/格底拉姆天空之城1.JPG",
  "assets/trail/旅行影集/web/川西/格底拉姆天空之城2.JPG",
  "assets/trail/旅行影集/web/川西/格底拉姆天空之城3.JPG",
  "assets/trail/旅行影集/web/川西/甲玉拉措.jpg",
  "assets/trail/旅行影集/web/川西/理小路1.jpg",
  "assets/trail/旅行影集/web/川西/理小路2.jpg",
  "assets/trail/旅行影集/web/川西/理小路3.jpg",
  "assets/trail/旅行影集/web/佛山/岭南天地.JPG",
  "assets/trail/旅行影集/web/佛山/深藏咖啡店1.jpg",
  "assets/trail/旅行影集/web/佛山/深藏咖啡店2.jpg",
  "assets/trail/旅行影集/web/佛山/深藏咖啡店3.jpg",
  "assets/trail/旅行影集/web/佛山/同济路-帅照1.jpg",
  "assets/trail/旅行影集/web/佛山/同济路-帅照2.jpg",
  "assets/trail/旅行影集/web/佛山/同济路-帅照3.jpg",
  "assets/trail/旅行影集/web/佛山/samkk.jpg",
  "assets/trail/旅行影集/web/佛山/wakeup-coffee.JPG",
  "assets/trail/旅行影集/web/广西/阳朔1.jpg",
  "assets/trail/旅行影集/web/广西/阳朔2.jpg",
  "assets/trail/旅行影集/web/广西/阳朔3.jpg",
  "assets/trail/旅行影集/web/广西/阳朔4.jpg",
  "assets/trail/旅行影集/web/广西/阳朔5.jpg",
  "assets/trail/旅行影集/web/广西/阳朔6.jpg",
  "assets/trail/旅行影集/web/广西/阳朔7.jpg",
  "assets/trail/旅行影集/web/汕头/落日1.JPG",
  "assets/trail/旅行影集/web/汕头/落日2.JPG",
  "assets/trail/旅行影集/web/韶关/东华寺1.jpg",
  "assets/trail/旅行影集/web/韶关/东华寺2.jpg",
  "assets/trail/旅行影集/web/韶关/湖心坝.jpg",
  "assets/trail/旅行影集/web/韶关/黄花风铃木1.jpg",
  "assets/trail/旅行影集/web/韶关/黄花风铃木2.jpg",
  "assets/trail/旅行影集/web/韶关/韶关南华寺.JPG",
  "assets/trail/旅行影集/web/深圳/宝安红树湾公园1.jpeg",
  "assets/trail/旅行影集/web/深圳/宝安红树湾公园2.jpeg",
  "assets/trail/旅行影集/web/深圳/大梅沙1.jpg",
  "assets/trail/旅行影集/web/深圳/大梅沙2.JPG",
  "assets/trail/旅行影集/web/深圳/梅林水库1.jpg",
  "assets/trail/旅行影集/web/深圳/梅林水库2.jpg",
  "assets/trail/旅行影集/web/深圳/梅林水库3.jpg",
  "assets/trail/旅行影集/web/深圳/梅林水库4.jpg",
  "assets/trail/旅行影集/web/深圳/深圳大学1.jpg",
  "assets/trail/旅行影集/web/深圳/深圳大学2.jpg",
  "assets/trail/旅行影集/web/深圳/深圳大学3.jpg",
  "assets/trail/旅行影集/web/深圳/园博园1.JPG",
  "assets/trail/旅行影集/web/深圳/园博园2.JPG",
  "assets/trail/旅行影集/web/深圳/园博园3.JPG",
  "assets/trail/旅行影集/web/深圳/园博园4.JPG",
  "assets/trail/旅行影集/web/深圳/园博园5.JPG",
  "assets/trail/旅行影集/web/深圳/园博园6.JPG",
  "assets/trail/旅行影集/web/珠海/日月贝1.jpg",
  "assets/trail/旅行影集/web/珠海/日月贝2.jpg",
  "assets/trail/旅行影集/web/珠海/UIC.JPG"
];

let chapters = [];
let photos = [];
const paletteIds = chapterMeta.map((chapter) => chapter.id);
const params = new URLSearchParams(window.location.search);
const requestedPalette = params.get("palette");
const requestedChapterParam = params.get("chapter");
const requestedChapter = requestedChapterParam === null ? NaN : Number(requestedChapterParam);

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

const captionMap = {
  "samkk": "samkk",
  "wakeup-coffee": "wakeup coffee",
  "同济路-帅照": "同济路",
  "岭南天地": "岭南天地",
  "深藏咖啡店": "深藏咖啡店",
  "党岭": "党岭",
  "格底拉姆天空之城": "格底拉姆天空之城",
  "理小路": "理小路",
  "甲玉拉措": "甲玉拉措",
  "阳朔": "阳朔",
  "落日": "落日",
  "园博园": "园博园",
  "大梅沙": "大梅沙",
  "宝安红树湾公园": "宝安红树湾公园",
  "梅林水库": "梅林水库",
  "深圳大学": "深圳大学",
  "UIC": "UIC",
  "日月贝": "日月贝",
  "东华寺": "东华寺",
  "湖心坝": "湖心坝",
  "韶关南华寺": "韶关南华寺",
  "黄花风铃木": "黄花风铃木",
};

const rail = document.querySelector("#galleryRail");
const filmDock = document.querySelector("#filmDock");
const chapterNav = document.querySelector("#chapterNav");
const progressBar = document.querySelector("#progressBar");
const galleryKicker = document.querySelector("#galleryKicker");
const chapterLabel = document.querySelector("#chapterLabel");
const placeTitle = document.querySelector("#placeTitle");
const placeSummary = document.querySelector("#placeSummary");
const photoCount = document.querySelector("#photoCount");
const toneLabel = document.querySelector("#toneLabel");
const activeIndex = document.querySelector("#activeIndex");
const selectedCaption = document.querySelector("#selectedCaption");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxCaption = document.querySelector("#lightboxCaption");

let activePhoto = 0;
let activeChapterIndex = -1;
let isCover = true;
let raf = 0;
let activeViewKey = "";
let panelTimer = 0;
let stageTimer = 0;
let routeTimer = 0;
let isReturningToCover = false;

function applyPlacePalette(id = "") {
  paletteIds.forEach((paletteId) => document.body.classList.remove(`palette-${paletteId}`));
  if (paletteIds.includes(id)) {
    document.body.classList.add(`palette-${id}`);
  }
}

function pad(number) {
  return String(number).padStart(2, "0");
}

function makeCaption(src, chapter) {
  const raw = decodeURIComponent(src.split("/").pop()).replace(/\.[^.]+$/, "");
  if (captionMap[raw]) return `${chapter.label} · ${captionMap[raw]}`;
  const withoutNumber = raw.replace(/\d+$/g, "").trim();
  if (captionMap[withoutNumber]) return `${chapter.label} · ${captionMap[withoutNumber]}`;

  const cleaned = raw
    .replace(/\d+$/g, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return `${chapter.label} · ${chapter.short}`;
  return `${chapter.label} · ${cleaned}`;
}

function buildAlbumChapters(images) {
  const groups = new Map();
  images
    .filter((src) => /\.(jpg|jpeg|png|webp)$/i.test(src))
    .forEach((src) => {
      const relative = decodeURIComponent(src).replace(albumRoot, "");
      const directory = relative.split("/")[0];
      if (!directory) return;
      if (!groups.has(directory)) groups.set(directory, []);
      groups.get(directory).push(src);
    });

  const knownDirectories = new Set(chapterMeta.map((chapter) => chapter.directory));
  const knownChapters = chapterMeta
    .map((chapter) => ({
      ...chapter,
      photos: (groups.get(chapter.directory) || []).sort((a, b) => a.localeCompare(b, "zh-Hans-CN")),
    }))
    .filter((chapter) => chapter.photos.length);

  const extraChapters = [...groups.keys()]
    .filter((directory) => !knownDirectories.has(directory))
    .sort((a, b) => a.localeCompare(b, "zh-Hans-CN"))
    .map((directory, index) => ({
      directory,
      id: `extra-${index}`,
      title: directory.toUpperCase(),
      label: directory,
      short: "新增影像",
      tone: "city",
      summary: `${directory} 的新增照片已经并入这条冷光胶卷。`,
      route: `${directory} / new frames`,
      photos: groups.get(directory).sort((a, b) => a.localeCompare(b, "zh-Hans-CN")),
    }));

  return [...knownChapters, ...extraChapters];
}

async function collectAlbumImages(directory = albumRoot, depth = 0) {
  if (location.protocol === "file:" || depth > 5) return [];

  const response = await fetch(directory, { cache: "no-store" });
  if (!response.ok) return [];

  const html = await response.text();
  const links = [...html.matchAll(/href="([^"]+)"/gi)]
    .map((match) => match[1])
    .filter((href) => href !== "../" && href !== "./" && !href.startsWith("?"));
  const images = [];

  for (const href of links) {
    const url = new URL(href, new URL(directory, location.href));
    const path = decodeURI(url.pathname).replace(/^\/+/, "");

    if (/\.(jpg|jpeg|png|webp)$/i.test(path)) {
      images.push(path);
    } else if (href.endsWith("/")) {
      images.push(...await collectAlbumImages(path.endsWith("/") ? path : `${path}/`, depth + 1));
    }
  }

  return images;
}

async function loadAlbumData() {
  let imageSources = [];
  try {
    imageSources = await collectAlbumImages();
  } catch {
    imageSources = [];
  }

  if (!imageSources.length) imageSources = fallbackAlbumImages;
  chapters = buildAlbumChapters(imageSources);
  photos = chapters.flatMap((chapter, chapterIndex) =>
    chapter.photos.map((src, photoIndex) => ({
      src,
      chapter,
      chapterIndex,
      photoIndex,
      caption: makeCaption(src, chapter),
    }))
  );
}

function firstPhotoIndex(chapterIndex) {
  return photos.findIndex((photo) => photo.chapterIndex === chapterIndex);
}

function markActiveCards(index) {
  document.querySelector(".cover-card")?.classList.toggle("active", index === -1);
  document.querySelector(".photo-stage")?.classList.toggle("active", index !== -1);
  document.querySelectorAll(".film-thumb").forEach((button, buttonIndex) => {
    button.classList.toggle("active", buttonIndex === index);
  });
}

function transitionPanel(nextKey, update) {
  if (activeViewKey === nextKey) {
    update();
    return;
  }

  activeViewKey = nextKey;
  clearTimeout(panelTimer);
  document.body.dataset.swapDirection = nextKey === "cover" ? "back" : "forward";
  document.body.classList.add("is-swapping");

  panelTimer = window.setTimeout(() => {
    update();
    requestAnimationFrame(() => {
      document.body.classList.remove("is-swapping");
      document.body.classList.add("has-swapped");
      window.setTimeout(() => document.body.classList.remove("has-swapped"), 420);
    });
  }, 120);
}

function renderChapters() {
  chapterNav.innerHTML = chapters
    .map(
      (chapter, index) => `
        <button class="chapter-button" data-chapter="${index}">
          <small>${pad(index + 1)}</small>
          <strong>${chapter.label}</strong>
          <small>${chapter.short}</small>
        </button>
      `
    )
    .join("");

  chapterNav.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-chapter]");
    if (!button) return;
    scrollToPhoto(firstPhotoIndex(Number(button.dataset.chapter)));
  });
}

function coverMarkup() {
  return `
    <article class="cover-card active" data-cover="true">
      <div class="cover-meta">
        <span>AFTERIMAGE ARCHIVE</span>
        <span>ROLL 01 · CHAMBER</span>
      </div>
      <div class="cover-orbit" aria-hidden="true"></div>
      <div class="place-stack">
        ${chapters
          .map(
            (chapter, index) => `
              <button class="place-strip" data-chapter="${index}" style="--i:${index}">
                <img src="${chapter.photos[0]}" alt="" />
                <span>${pad(index + 1)}</span>
                <div>
                  <strong>${chapter.label}</strong>
                  <em>${chapter.route}</em>
                </div>
                <small>${pad(chapter.photos.length)}P</small>
              </button>
            `
          )
          .join("")}
      </div>
      <div class="cover-footer">
        <span>SCROLL TO ENTER</span>
        <b>FILM CHAMBER</b>
      </div>
    </article>
  `;
}

function stageMarkup() {
  const photo = photos[0];
  return `
    <article class="photo-stage" data-stage="true">
      <div class="stage-glow" style="background-image:url('${photo.src}')"></div>
      <div class="stage-frame">
        <div class="stage-photo-window">
          <img class="stage-image" id="stageImage" src="${photo.src}" alt="${photo.chapter.label} 旅行照片" />
        </div>
        <div class="stage-info">
          <div class="stage-meta">
            <span id="stageKicker">${photo.chapter.label} / ${pad(photo.photoIndex + 1)} OF ${pad(photo.chapter.photos.length)}</span>
            <strong id="stageCaption">${photo.caption}</strong>
          </div>
          <div class="stage-count" id="stageCount">${pad(photo.photoIndex + 1)}</div>
        </div>
      </div>
    </article>
  `;
}

function filmDockMarkup() {
  return photos
    .map(
      (item, index) => `
        <button class="film-thumb" data-index="${index}" aria-label="${item.caption}">
          <img src="${item.src}" alt="" loading="${index < 8 ? "eager" : "lazy"}" />
        </button>
      `
    )
    .join("");
}

function renderPhotos() {
  rail.innerHTML = coverMarkup() + stageMarkup();
  filmDock.innerHTML = filmDockMarkup();

  rail.addEventListener("click", (event) => {
    const strip = event.target.closest(".place-strip");
    if (strip) {
      scrollToPhoto(firstPhotoIndex(Number(strip.dataset.chapter)), { syncThumb: true });
      return;
    }

    const stage = event.target.closest(".stage-frame");
    if (!stage) return;
    const photo = photos[activePhoto];
    lightboxImage.src = photo.src;
    lightboxImage.alt = `${photo.chapter.label} 旅行照片`;
    lightboxCaption.textContent = photo.caption;
    lightbox.showModal();
  });

  filmDock.addEventListener("click", (event) => {
    const thumb = event.target.closest(".film-thumb");
    if (!thumb) return;
    scrollToPhoto(Number(thumb.dataset.index), { behavior: "auto", syncThumb: false });
  });

  filmDock.addEventListener("mouseover", (event) => {
    const thumb = event.target.closest(".film-thumb");
    if (!thumb) return;
    scrollToPhoto(Number(thumb.dataset.index), { behavior: "auto", syncThumb: false });
  });

  document.querySelectorAll(".film-thumb").forEach((thumb) => {
    thumb.addEventListener("pointerenter", () => {
      scrollToPhoto(Number(thumb.dataset.index), { behavior: "auto", syncThumb: false });
    });
  });
}

function setCover() {
  isCover = true;
  activeChapterIndex = -1;
  markActiveCards(-1);
  document.querySelectorAll(".chapter-button").forEach((button) => button.classList.remove("active"));

  transitionPanel("cover", () => {
    document.body.dataset.mode = "cover";
    document.body.dataset.tone = "city";
    applyPlacePalette(requestedPalette);
    chapterLabel.textContent = "TRAVEL INDEX";
    placeTitle.textContent = "CHINA";
    placeTitle.classList.remove("is-long-title");
    placeSummary.textContent = "旅行照片被装进一条可滑动的冷光胶卷：城市蓝天、川西雪线、阳朔窗边和海边日光，像残影一样依次醒来。";
    photoCount.textContent = pad(photos.length);
    toneLabel.textContent = "ARCHIVE";
    activeIndex.textContent = pad(chapters.length);
    galleryKicker.textContent = "AFTERIMAGE LAB · TRAVEL ARCHIVE";
    selectedCaption.textContent = "ROLL INDEX / SELECT A ROUTE";
    progressBar.style.width = "0%";
  });
}

function setActive(index, options = {}) {
  isCover = false;
  const previousPhoto = activePhoto;
  activePhoto = Math.max(0, Math.min(index, photos.length - 1));
  const photo = photos[activePhoto];
  const chapter = photo.chapter;
  const previousChapter = activeChapterIndex;
  const isRouteShift = previousChapter !== -1 && previousChapter !== photo.chapterIndex;
  activeChapterIndex = photo.chapterIndex;

  markActiveCards(activePhoto);
  const direction = options.direction || (activePhoto >= previousPhoto ? "next" : "prev");
  updateStagePhoto(photo, isRouteShift ? "route" : "photo", {
    syncThumb: Boolean(options.syncThumb),
    direction,
  });

  document.querySelectorAll(".chapter-button").forEach((button, buttonIndex) => {
    button.classList.toggle("active", buttonIndex === photo.chapterIndex);
  });

  transitionPanel(`photo-${photo.chapterIndex}`, () => {
    document.body.dataset.mode = "photo";
    document.body.dataset.tone = chapter.tone;
    applyPlacePalette(chapter.id);
    chapterLabel.textContent = chapter.label;
    placeTitle.textContent = chapter.title;
    placeTitle.classList.toggle("is-long-title", chapter.title.length >= 7);
    placeSummary.textContent = chapter.summary;
    photoCount.textContent = pad(chapter.photos.length);
    toneLabel.textContent = chapter.short;
    activeIndex.textContent = pad(photo.photoIndex + 1);
    galleryKicker.textContent = "NOW VIEWING";
    selectedCaption.textContent = photo.caption;
    progressBar.style.width = `${((activePhoto + 1) / photos.length) * 100}%`;
  });
}

function updateStagePhoto(photo, motion = "photo", options = {}) {
  const stage = document.querySelector(".photo-stage");
  const image = document.querySelector("#stageImage");
  const glow = document.querySelector(".stage-glow");
  const kicker = document.querySelector("#stageKicker");
  const caption = document.querySelector("#stageCaption");
  const count = document.querySelector("#stageCount");
  const activeThumb = document.querySelector(`.film-thumb[data-index="${activePhoto}"]`);

  if (!stage || !image || !glow) return;

  clearTimeout(stageTimer);
  clearTimeout(routeTimer);
  stage.style.setProperty("--archive-ghost", `url('${image.currentSrc || image.src}')`);
  stage.dataset.motion = motion;
  stage.dataset.direction = options.direction || "next";
  stage.classList.remove("is-photo-changing", "is-route-changing");
  filmDock.classList.remove("is-reloading");
  void stage.offsetWidth;
  stage.classList.add(motion === "route" ? "is-route-changing" : "is-photo-changing");
  if (motion === "route") {
    document.body.classList.add("is-route-shifting");
    filmDock.classList.add("is-reloading");
  }

  window.setTimeout(() => {
    image.src = photo.src;
    image.alt = `${photo.chapter.label} 旅行照片`;
    glow.style.backgroundImage = `url('${photo.src}')`;
    kicker.textContent = `${photo.chapter.label} / ${pad(photo.photoIndex + 1)} OF ${pad(photo.chapter.photos.length)}`;
    caption.textContent = photo.caption;
    count.textContent = pad(photo.photoIndex + 1);
    if (options.syncThumb) {
      activeThumb?.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" });
    }
  }, 90);

  stageTimer = window.setTimeout(() => {
    stage.classList.remove("is-photo-changing", "is-route-changing");
    filmDock.classList.remove("is-reloading");
  }, motion === "route" ? 760 : 520);

  routeTimer = window.setTimeout(() => {
    document.body.classList.remove("is-route-shifting");
  }, 880);
}

function getClosestIndex() {
  const railCenter = rail.scrollLeft + rail.clientWidth / 2;
  const cover = document.querySelector(".cover-card");

  if (cover) {
    const coverCenter = cover.offsetLeft + cover.offsetWidth / 2;
    if (Math.abs(coverCenter - railCenter) < cover.offsetWidth * 0.45) {
      return -1;
    }
  }

  let closest = 0;
  let closestDistance = Infinity;
  const stage = document.querySelector(".photo-stage");
  if (!stage) return closest;
  return Math.abs(stage.offsetLeft + stage.offsetWidth / 2 - railCenter) < stage.offsetWidth * 0.5 ? activePhoto : -1;
}

function scrollToPhoto(index, options = {}) {
  const nextPhoto = Math.max(0, Math.min(index, photos.length - 1));
  const direction = options.direction || (nextPhoto >= activePhoto ? "next" : "prev");
  const stage = document.querySelector(".photo-stage");
  stage?.scrollIntoView({
    behavior: options.behavior || "smooth",
    inline: "center",
    block: window.matchMedia("(max-width: 900px)").matches ? "center" : "nearest",
  });
  setActive(nextPhoto, { ...options, direction });
}

function scrollToCover() {
  isReturningToCover = true;
  setCover();
  window.setTimeout(() => {
    rail.scrollTo({ left: 0, behavior: "smooth" });
    if (window.matchMedia("(max-width: 900px)").matches) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.querySelector(".cover-card")?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, 160);
  window.setTimeout(() => {
    isReturningToCover = false;
  }, 900);
}

function resetToCover() {
  rail.scrollLeft = 0;
  if (!window.matchMedia("(max-width: 900px)").matches) {
    document.querySelector(".cover-card")?.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
  }
  window.scrollTo({ top: 0, behavior: "auto" });
}

rail.addEventListener("scroll", () => {
  if (isReturningToCover) return;
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    const closest = getClosestIndex();
    if (closest === -1) {
      if (!isCover) setCover();
    } else if (isCover || closest !== activePhoto) {
      setActive(closest);
    }
  });
});

rail.addEventListener(
  "wheel",
  (event) => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    rail.scrollBy({ left: event.deltaY, behavior: "smooth" });
  },
  { passive: false }
);

document.querySelector("#prevBtn").addEventListener("click", () => {
  if (isCover) return;
  if (activePhoto === 0) {
    scrollToCover();
  } else {
    scrollToPhoto(activePhoto - 1, { syncThumb: true });
  }
});

document.querySelector("#nextBtn").addEventListener("click", () => scrollToPhoto(isCover ? 0 : activePhoto + 1, { syncThumb: true }));
document.querySelector("#homeBtn").addEventListener("click", () => scrollToCover());
document.querySelector("#closeLightbox").addEventListener("click", () => lightbox.close());

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !isCover) scrollToCover();
  if (event.key === "ArrowRight") scrollToPhoto(isCover ? 0 : activePhoto + 1, { syncThumb: true });
  if (event.key === "ArrowLeft") {
    if (isCover) return;
    if (activePhoto === 0) {
      scrollToCover();
    } else {
      scrollToPhoto(activePhoto - 1, { syncThumb: true });
    }
  }
});

document.addEventListener("pointermove", (event) => {
  const x = (event.clientX / window.innerWidth - 0.5).toFixed(3);
  const y = (event.clientY / window.innerHeight - 0.5).toFixed(3);
  document.documentElement.style.setProperty("--mx", x);
  document.documentElement.style.setProperty("--my", y);

  const stageFrame = document.querySelector(".stage-frame");
  if (!stageFrame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rect = stageFrame.getBoundingClientRect();
  const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
  if (!inside) {
    stageFrame.style.setProperty("--tilt-x", "0deg");
    stageFrame.style.setProperty("--tilt-y", "0deg");
    return;
  }
  const localX = event.clientX - rect.left;
  const localY = event.clientY - rect.top;
  stageFrame.style.setProperty("--tilt-y", `${((localX / rect.width - 0.5) * 5).toFixed(2)}deg`);
  stageFrame.style.setProperty("--tilt-x", `${((0.5 - localY / rect.height) * 4).toFixed(2)}deg`);
});

function setupPageTransitions() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-page-transition]");
    if (!link || event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target && link.target !== "_self") return;

    const url = new URL(link.href, window.location.href);
    const isSameDocumentHash = url.pathname === window.location.pathname && url.search === window.location.search && url.hash;
    if (isSameDocumentHash) return;

    event.preventDefault();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.location.href = link.href;
      return;
    }

    document.querySelector(".transition-label").textContent = link.dataset.transitionLabel || "Afterimage Lab";
    link.classList.add("is-transition-source");
    document.body.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.href = link.href;
    }, 900);
  });
}

async function initAlbum() {
  document.body.classList.add("is-entering");
  await loadAlbumData();
  renderChapters();
  renderPhotos();
  resetToCover();
  setCover();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.classList.add("is-loaded");
      window.setTimeout(() => document.body.classList.remove("is-entering"), 920);
    });
  });

  if (Number.isInteger(requestedChapter) && requestedChapter >= 0 && requestedChapter < chapters.length) {
    window.setTimeout(() => {
      scrollToPhoto(firstPhotoIndex(requestedChapter), { behavior: "auto", syncThumb: true });
    }, 160);
  }

  const theme = params.get("theme");
  if (["warm", "green", "gold"].includes(theme)) {
    document.body.classList.add(`theme-${theme}`);
  }
}

setupPageTransitions();
initAlbum();
