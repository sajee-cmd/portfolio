/* =====================================================================
   PROJECTS: edit here
   file  = the video, thumb = its thumbnail image.
   Put both in the "videos" folder, using these exact names
   (or change the names below to match your files).
   ===================================================================== */
const PROJECTS = [
  {
    file: "videos/timeless.mp4",
    thumb: "videos/timeless.png",
    title: "TIMELESS",
    tag: "Smartwatch advertisement",
    text: "A product film for a smartwatch brand, built around the idea of time. AI-generated visuals were shaped and assembled into an ad-style cut.",
    tools: ["ChatGPT", "Google Flow", "Premiere Pro"]
  },
  {
    file: "videos/one-step.mp4",
    thumb: "videos/one-step.png",
    title: "ONE STEP",
    tag: "Animated short film",
    text: "A short animated story told in a few quiet moments. Visuals were generated with AI and the edit gives them pacing, rhythm and emotion.",
    tools: ["ChatGPT", "Google Flow", "Premiere Pro"]
  },
  {
    file: "videos/rdr2-teaser.mp4",
    thumb: "videos/rdr2-teaser.png",
    title: "RDR2 TEASER CUT",
    tag: "Fan-made cinematic teaser",
    text: "A cinematic fan teaser cut from game footage, edited in Premiere Pro for atmosphere and tension. The RDR2-style typography was created with Gemini.",
    tools: ["Premiere Pro", "Gemini"]
  }
];

/* =====================================================================
   Project cards
   Each card is a thumbnail image on top of a video frame.
   - Missing thumbnail -> a frame of the video is shown instead.
   - Missing video     -> "Video coming soon" (the thumbnail stays if you have one).
   ===================================================================== */
const grid = document.getElementById("grid");

PROJECTS.forEach((project) => {
  const card = document.createElement("article");
  card.className = "card rv";

  const thumbImg = project.thumb
    ? `<img src="${project.thumb}" alt="" loading="lazy">`
    : "";
  const toolTags = project.tools
    .map((tool) => `<span>${tool}</span>`)
    .join("");

  card.innerHTML = `
    <button class="thumb" data-file="${project.file}" data-poster="${project.thumb || ""}" aria-label="Play ${project.title}">
      <video src="${project.file}#t=0.5" preload="metadata" muted playsinline></video>
      ${thumbImg}
      <span class="play"></span>
      <span class="nov">VIDEO COMING SOON</span>
    </button>
    <div class="meta">
      <h3>${project.title}</h3>
      <div class="tag">${project.tag}</div>
      <p>${project.text}</p>
      <div class="tools">${toolTags}</div>
    </div>`;
  grid.appendChild(card);

  const button = card.querySelector(".thumb");
  const video = button.querySelector("video");
  const image = button.querySelector("img");

  video.addEventListener("error", () => {
    button.classList.add("missing");
    button.removeAttribute("data-file");
    button.disabled = true;
    video.remove();
  }, { once: true });

  if (image) {
    image.addEventListener("error", () => image.remove(), { once: true });
  }
});

/* =====================================================================
   Video pop-up with its own control bar
   (picture-in-picture sits at the bottom with the other buttons)
   ===================================================================== */
const dialog = document.getElementById("dlg");
const player = document.getElementById("vd");
const box = document.getElementById("pl");
const bar = document.getElementById("bar");
const playButton = document.getElementById("pp");
const muteButton = document.getElementById("mu");
const pipButton = document.getElementById("pip");
const fsButton = document.getElementById("fs");
const seek = document.getElementById("seek");
const volume = document.getElementById("vol");
const curTime = document.getElementById("cur");
const durTime = document.getElementById("dur");

let scrubbing = false;
let hideTimer;

function fmt(seconds) {
  if (!isFinite(seconds)) return "0:00";
  const t = Math.floor(seconds);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const sec = String(t % 60).padStart(2, "0");
  return h ? h + ":" + String(m).padStart(2, "0") + ":" + sec : m + ":" + sec;
}

function fill(element, percent) {
  element.style.setProperty("--p", percent + "%");
}

function syncTime() {
  const d = player.duration;
  curTime.textContent = fmt(player.currentTime);
  durTime.textContent = fmt(d);
  if (scrubbing) return;
  const percent = d ? (player.currentTime / d) * 100 : 0;
  seek.value = percent * 10;
  fill(seek, percent);
}

function syncPlay() {
  const playing = !player.paused && !player.ended;
  box.classList.toggle("is-playing", playing);
  playButton.setAttribute("aria-label", playing ? "Pause" : "Play");
}

function syncVolume() {
  const muted = player.muted || player.volume === 0;
  box.classList.toggle("is-muted", muted);
  muteButton.setAttribute("aria-label", muted ? "Unmute" : "Mute");
  volume.value = muted ? 0 : player.volume;
  fill(volume, volume.value * 100);
}

/* Controls fade out while playing, and come back on movement, tap or keypress */
function barBusy() {
  const hovering = matchMedia("(hover: hover)").matches && bar.matches(":hover");
  let focused = false;
  try { focused = !!bar.querySelector(":focus-visible"); } catch (e) {}
  return hovering || focused;
}

function showUI() {
  box.classList.remove("ui-hide");
  clearTimeout(hideTimer);
  if (player.paused) return;
  hideTimer = setTimeout(() => {
    if (player.paused) return;
    if (barBusy()) showUI();
    else box.classList.add("ui-hide");
  }, 2500);
}

["loadedmetadata", "durationchange", "timeupdate", "emptied"].forEach((name) => {
  player.addEventListener(name, syncTime);
});
["play", "pause", "ended", "emptied"].forEach((name) => {
  player.addEventListener(name, () => { syncPlay(); showUI(); });
});
player.addEventListener("volumechange", syncVolume);

function togglePlay() {
  if (player.paused) player.play().catch(() => {});
  else player.pause();
}

playButton.addEventListener("click", togglePlay);

player.addEventListener("click", () => {
  if (box.classList.contains("ui-hide")) {
    showUI();
  } else {
    togglePlay();
    showUI();
  }
});

seek.addEventListener("input", () => {
  scrubbing = true;
  const d = player.duration;
  if (d) player.currentTime = (seek.value / 1000) * d;
  fill(seek, seek.value / 10);
  curTime.textContent = fmt(player.currentTime);
});
seek.addEventListener("change", () => { scrubbing = false; });

muteButton.addEventListener("click", () => {
  if (player.muted || player.volume === 0) {
    player.muted = false;
    if (player.volume === 0) player.volume = 0.5;
  } else {
    player.muted = true;
  }
});

volume.addEventListener("input", () => {
  player.volume = Number(volume.value);
  player.muted = Number(volume.value) === 0;
});

/* Picture-in-picture.
   The page keeps the "disablepictureinpicture" attribute on, which hides the
   browser's own floating button over the video. It is lifted only while our
   bottom button asks for picture-in-picture, and put back when it ends. */
const standardPip = "pictureInPictureEnabled" in document && document.pictureInPictureEnabled;
const safariPip = !standardPip && typeof player.webkitSetPresentationMode === "function";
pipButton.hidden = !(standardPip || safariPip);

async function togglePip() {
  try {
    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture();
    } else if (standardPip) {
      player.disablePictureInPicture = false;
      await player.requestPictureInPicture();
    } else if (safariPip) {
      player.disablePictureInPicture = false;
      player.webkitSetPresentationMode(
        player.webkitPresentationMode === "picture-in-picture" ? "inline" : "picture-in-picture"
      );
    }
  } catch (e) {
    player.disablePictureInPicture = true;
  }
}

pipButton.addEventListener("click", togglePip);
player.addEventListener("leavepictureinpicture", () => { player.disablePictureInPicture = true; });
player.addEventListener("webkitpresentationmodechanged", () => {
  if (player.webkitPresentationMode === "inline") player.disablePictureInPicture = true;
});

/* Fullscreen: whole player on desktop and iPad, the video itself on iPhone */
const canFullscreen = !!(box.requestFullscreen || box.webkitRequestFullscreen || player.webkitEnterFullscreen);
fsButton.hidden = !canFullscreen;

function toggleFullscreen() {
  const current = document.fullscreenElement || document.webkitFullscreenElement;
  try {
    if (current) {
      (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    } else if (box.requestFullscreen || box.webkitRequestFullscreen) {
      const request = (box.requestFullscreen || box.webkitRequestFullscreen).call(box);
      if (request && request.catch) request.catch(() => {});
    } else if (player.webkitEnterFullscreen) {
      player.webkitEnterFullscreen();
    }
  } catch (e) {}
}

fsButton.addEventListener("click", toggleFullscreen);

box.addEventListener("pointermove", (event) => {
  if (event.pointerType === "mouse") showUI();
});
bar.addEventListener("pointerdown", showUI);
box.addEventListener("focusin", showUI);

dialog.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  showUI();
  const target = event.target;
  if (target instanceof HTMLInputElement || target instanceof HTMLButtonElement) return;
  const key = event.key.toLowerCase();
  if (key === " " || key === "k") {
    event.preventDefault();
    togglePlay();
  } else if (key === "arrowleft") {
    player.currentTime = Math.max(0, player.currentTime - 5);
  } else if (key === "arrowright") {
    player.currentTime = Math.min(player.duration || 0, player.currentTime + 5);
  } else if (key === "m") {
    muteButton.click();
  } else if (key === "f") {
    toggleFullscreen();
  }
});

function closeVideo() {
  dialog.close();
}

/* Runs for every way the pop-up closes (X button, outside click, Esc key) */
dialog.addEventListener("close", () => {
  if (document.pictureInPictureElement) document.exitPictureInPicture().catch(() => {});
  player.pause();
  player.removeAttribute("src");
  player.load();
  clearTimeout(hideTimer);
  box.classList.remove("ui-hide");
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-file]");
  if (!button) return;

  player.poster = button.dataset.poster || "";
  player.src = button.dataset.file;
  syncTime();
  syncPlay();
  syncVolume();
  dialog.showModal();
  box.focus({ preventScroll: true });
  player.play().catch(() => {});
});

document.getElementById("x").addEventListener("click", closeVideo);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeVideo();
});

/* =====================================================================
   Scroll: header background, back-to-top button, progress line
   ===================================================================== */
const header = document.getElementById("hd");
const topButton = document.getElementById("top-btn");
const progress = document.getElementById("progress");

function onScroll() {
  header.classList.toggle("s", scrollY > 40);
  topButton.classList.toggle("show", scrollY > 600);

  const scrollable = document.documentElement.scrollHeight - innerHeight;
  const ratio = scrollable > 0 ? Math.min(scrollY / scrollable, 1) : 0;
  progress.style.transform = `scaleX(${ratio})`;
}

addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();

topButton.addEventListener("click", () => {
  scrollTo({ top: 0, behavior: "smooth" });
});

/* =====================================================================
   Mobile menu
   ===================================================================== */
const menuButton = document.getElementById("menu-btn");

function setMenu(open) {
  header.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuButton.addEventListener("click", () => {
  setMenu(!header.classList.contains("open"));
});
document.querySelectorAll("#menu a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});
document.addEventListener("click", (event) => {
  if (!header.contains(event.target)) setMenu(false);
});
addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});
addEventListener("resize", () => {
  if (innerWidth > 860) setMenu(false);
});

/* =====================================================================
   Reveal sections as they scroll into view
   ===================================================================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll(".rv").forEach((element) => revealObserver.observe(element));

/* =====================================================================
   Contact form: opens the visitor's email app
   ===================================================================== */
document.getElementById("f").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const subject = "Portfolio enquiry from " + data.get("n");
  const body = data.get("m") + "\n\n" + data.get("n") + " (" + data.get("e") + ")";

  location.href = "mailto:sjsajeevan2006@gmail.com"
    + "?subject=" + encodeURIComponent(subject)
    + "&body=" + encodeURIComponent(body);
});
