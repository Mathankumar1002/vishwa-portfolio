
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const sections = [...document.querySelectorAll("main section[id]")];
const sectionLinks = [...document.querySelectorAll(".nav-links a")];

window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  sectionLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}, { passive: true });

document.getElementById("year").textContent = new Date().getFullYear();

const scrollProgress = document.createElement("div");
scrollProgress.className = "scroll-progress";
document.body.appendChild(scrollProgress);

window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  scrollProgress.style.transform = `scaleX(${progress})`;
}, { passive: true });

const story = document.querySelector(".story");
const storyInner = document.querySelector(".story-inner");

window.addEventListener("scroll", () => {
  if (!story || !storyInner) return;
  const rect = story.getBoundingClientRect();
  const viewProgress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
  storyInner.style.transform = `translateY(${(1 - viewProgress) * 34}px)`;
  storyInner.style.setProperty("--story-heart-scale", String(.75 + viewProgress * .35));
}, { passive: true });

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion) {
  const cursorGlow = document.createElement("div");
  cursorGlow.className = "cursor-glow";
  document.body.appendChild(cursorGlow);

  window.addEventListener("pointerdown", (event) => {
    for (let i = 0; i < 12; i += 1) {
      const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
      const distance = 38 + Math.random() * 58;
      const heart = document.createElement("span");
      heart.className = "click-heart";
      heart.textContent = i % 3 === 0 ? "♥" : "♡";
      heart.style.left = `${event.clientX}px`;
      heart.style.top = `${event.clientY}px`;
      heart.style.fontSize = `${15 + Math.random() * 14}px`;
      heart.style.setProperty("--heart-x", `${Math.cos(angle) * distance}px`);
      heart.style.setProperty("--heart-y", `${Math.sin(angle) * distance}px`);
      heart.style.setProperty("--heart-rotation", `${-24 + Math.random() * 48}deg`);
      document.body.appendChild(heart);
      heart.addEventListener("animationend", () => heart.remove());
    }
  });

  window.addEventListener("pointermove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
    cursorGlow.style.opacity = "1";
  });
  document.documentElement.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = "0";
  });

  const portrait = document.querySelector(".portrait-shell");
  portrait?.addEventListener("pointermove", (event) => {
    const rect = portrait.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    portrait.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${y * -5}deg)`;
  });
  portrait?.addEventListener("pointerleave", () => {
    portrait.style.transform = "perspective(900px) rotateY(0) rotateX(0)";
  });

  let heartTimer = 0;
  window.addEventListener("pointermove", (event) => {
    const now = Date.now();
    if (now - heartTimer < 240 || event.pointerType === "touch") return;
    heartTimer = now;
    if (Math.random() > 0.82) {
      const heart = document.createElement("span");
      heart.className = "ambient-heart";
      heart.textContent = "♡";
      heart.style.left = `${event.clientX + (Math.random() * 16 - 8)}px`;
      heart.style.top = `${event.clientY + 8}px`;
      document.body.appendChild(heart);
      heart.addEventListener("animationend", () => heart.remove());
    }
  });
}
