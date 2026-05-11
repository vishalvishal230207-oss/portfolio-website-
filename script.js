const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const revealItems = document.querySelectorAll(".reveal");
const root = document.documentElement;

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

let ticking = false;

const updateScrollEffects = () => {
  const scrollY = window.scrollY;
  const limitedOffset = Math.min(scrollY, 900);
  const tilt = Math.min(scrollY / 120, 6);
  const glowShift = Math.sin(scrollY / 160) * 24;

  root.style.setProperty("--scroll-offset", `${limitedOffset}px`);
  root.style.setProperty("--scroll-tilt", `${tilt}deg`);
  root.style.setProperty("--glow-shift", `${glowShift}px`);
  ticking = false;
};

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(updateScrollEffects);
    ticking = true;
  }
});

updateScrollEffects();
