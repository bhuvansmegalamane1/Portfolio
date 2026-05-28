const root = document.documentElement;
const body = document.body;
const revealItems = document.querySelectorAll(".reveal");
const sections = document.querySelectorAll("[data-theme]");
const tiltCards = document.querySelectorAll(".tilt-card");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 4, 3) * 90}ms`;
  revealObserver.observe(item);
});

const themeObserver = new IntersectionObserver(
  (entries) => {
    const active = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!active) return;

    body.className = body.className
      .split(" ")
      .filter((name) => !name.startsWith("theme-"))
      .join(" ");
    body.classList.add(`theme-${active.target.dataset.theme}`);
  },
  { threshold: [0.35, 0.5, 0.7] }
);

sections.forEach((section) => themeObserver.observe(section));

const updateScroll = () => {
  root.style.setProperty("--scroll", window.scrollY.toFixed(0));
};

window.addEventListener("scroll", updateScroll, { passive: true });
updateScroll();

window.addEventListener(
  "pointermove",
  (event) => {
    root.style.setProperty("--mouse-x", `${event.clientX}px`);
    root.style.setProperty("--mouse-y", `${event.clientY}px`);
  },
  { passive: true }
);

tiltCards.forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    card.style.transform = `perspective(850px) rotateX(${y * -5}deg) rotateY(${x * 5}deg) translateY(-4px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});
