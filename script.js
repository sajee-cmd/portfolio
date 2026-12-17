/* =====================================================================
   PROJECTS: edit here
   file  = the video, thumb = its thumbnail image.
   Put both in the "videos" folder, using these exact names
   (or change the names below to match your files).
   ===================================================================== */
const PROJECTS = [
  {
    file: "videos/timeless.mp4",
    thumb: "videos/timeless.jpg",
    title: "TIMELESS",
    tag: "Smartwatch advertisement · College project",
    text: "A product film for a smartwatch brand, built around the idea of time. AI-generated visuals were shaped and assembled into a polished, ad-style cut.",
    tools: ["ChatGPT", "Google Flow", "Premiere Pro"]
  },
  {
    file: "videos/one-step.mp4",
    thumb: "videos/one-step.jpg",
    title: "ONE STEP",
    tag: "Animated short film · College project",
    text: "A short animated story told in a few quiet moments. Visuals were generated with AI and the edit gives them pacing, rhythm and emotion.",
    tools: ["ChatGPT", "Google Flow", "Premiere Pro"]
  },
  {
    file: "videos/channel-intro.mp4",
    thumb: "videos/channel-intro.jpg",
    title: "CHANNEL INTRO",
    tag: "Channel intro edit · Personal project",
    text: "The opening for a fun content channel idea, edited entirely on mobile. It shows I can start from scratch and edit anywhere.",
    tools: ["KineMaster"]
  },
  {
    file: "videos/rdr2-teaser.mp4",
    thumb: "videos/rdr2-teaser.jpg",
    title: "RDR2 TEASER CUT",
    tag: "Fan-made cinematic teaser · In progress",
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
   Video pop-up
   ===================================================================== */
const dialog = document.getElementById("dlg");
const player = document.getElementById("vd");

function closeVideo() {
  dialog.close();
  player.pause();
  player.removeAttribute("src");
  player.load();
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-file]");
  if (!button) return;

  player.poster = button.dataset.poster || "";
  player.src = button.dataset.file;
  dialog.showModal();
  player.play().catch(() => {});
});

document.getElementById("x").addEventListener("click", closeVideo);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeVideo();
});
dialog.addEventListener("cancel", () => player.pause());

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
