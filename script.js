/* =====================================================================
   PROJECTS: edit here
   youtube = the video ID (the code after youtu.be/ in the video link)
   thumb   = its thumbnail image, kept next to index.html
             (if it is missing, YouTube's own thumbnail is used)
   ===================================================================== */
const PROJECTS = [
  {
    youtube: "u2faAbySPFA",
    thumb: "timeless.png",
    title: "TIMELESS",
    tag: "Smartwatch advertisement",
    text: "A product film for a smartwatch brand, built around the idea of time. AI-generated visuals were shaped and assembled into an ad-style cut.",
    tools: ["ChatGPT", "Google Flow", "Premiere Pro"]
  },
  {
    youtube: "dMKTj3N_vxc",
    thumb: "one-step.png",
    title: "ONE STEP",
    tag: "Animated short film",
    text: "A short animated story told in a few quiet moments. Visuals were generated with AI and the edit gives them pacing, rhythm and emotion.",
    tools: ["ChatGPT", "Google Flow", "Premiere Pro"]
  },
  {
    youtube: "Hj9aeWsMH7A",
    thumb: "rdr2-teaser.png",
    title: "RDR2 TEASER CUT",
    tag: "Fan-made cinematic teaser",
    text: "A cinematic fan teaser cut from game footage, edited in Premiere Pro for atmosphere and tension. The RDR2-style typography was created with Gemini.",
    tools: ["Premiere Pro", "Gemini"]
  }
];

/* =====================================================================
   Project cards
   Each card is a thumbnail button. Leave "youtube" empty to show
   "Video coming soon" on a card.
   ===================================================================== */
const grid = document.getElementById("grid");

PROJECTS.forEach((project) => {
  const card = document.createElement("article");
  card.className = "card rv";

  const ytThumb = project.youtube
    ? "https://i.ytimg.com/vi/" + project.youtube + "/hqdefault.jpg"
    : "";
  const thumbSrc = project.thumb || ytThumb;
  const thumbImg = thumbSrc
    ? `<img src="${thumbSrc}" alt="" loading="lazy">`
    : "";
  const toolTags = project.tools
    .map((tool) => `<span>${tool}</span>`)
    .join("");

  card.innerHTML = `
    <button class="thumb" data-yt="${project.youtube || ""}" data-title="${project.title}" aria-label="Play ${project.title}">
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
  const image = button.querySelector("img");

  if (!project.youtube) {
    button.classList.add("missing");
    button.disabled = true;
  }

  if (image) {
    image.addEventListener("error", () => {
      if (ytThumb && !image.src.includes("ytimg.com")) image.src = ytThumb;
      else image.remove();
    });
  }
});

/* =====================================================================
   Video pop-up (YouTube player)
   ===================================================================== */
const dialog = document.getElementById("dlg");
const frame = document.getElementById("yt");

function closeVideo() {
  dialog.close();
}

/* Runs for every way the pop-up closes, and stops the video */
dialog.addEventListener("close", () => {
  frame.src = "about:blank";
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-yt]");
  if (!button || !button.dataset.yt) return;

  frame.title = button.dataset.title + " video";
  frame.src = "https://www.youtube-nocookie.com/embed/"
    + encodeURIComponent(button.dataset.yt)
    + "?autoplay=1&rel=0&playsinline=1";
  dialog.showModal();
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
