"use strict";

document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = String(new Date().getFullYear());
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navlinks");

if (menuToggle instanceof HTMLButtonElement && navigation instanceof HTMLElement) {
  const menuLabel = menuToggle.querySelector(".menu-toggle-label");
  const menuIcon = menuToggle.querySelector(".menu-icon");

  const setMenuOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    navigation.classList.toggle("is-open", isOpen);
    if (menuLabel) menuLabel.textContent = isOpen ? "Close menu" : "Menu";
    if (menuIcon) menuIcon.textContent = isOpen ? "×" : "☰";
  };

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) setMenuOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) setMenuOpen(false);
  });
}

const header = document.querySelector(".site-header");
const progress = document.createElement("div");
progress.className = "scroll-progress";
progress.setAttribute("aria-hidden", "true");
document.body.append(progress);

let scrollFrame = 0;
const updateScrollDecorations = () => {
  scrollFrame = 0;
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progressRatio = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  progress.style.transform = `scaleX(${Math.min(1, Math.max(0, progressRatio))})`;
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
};

window.addEventListener("scroll", () => {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollDecorations);
}, { passive: true });
updateScrollDecorations();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll(
    "main > section, .section-head, .grid3 > *, .steps > *, .contactgrid > *, .cta, .note"
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    if (element.matches(".grid3 > *, .steps > *")) {
      element.style.transitionDelay = `${(index % 3) * 90}ms`;
    }
    revealObserver.observe(element);
  });

  document.body.classList.add("motion-ready");
}

window.addTiltEffect = (selector, maxAngle) => {
  if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  document.querySelectorAll(selector).forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      element.style.setProperty("--tilt-x", `${(0.5 - y) * maxAngle}deg`);
      element.style.setProperty("--tilt-y", `${(x - 0.5) * maxAngle}deg`);
      element.style.setProperty("--card-tilt-x", `${(0.5 - y) * maxAngle}deg`);
      element.style.setProperty("--card-tilt-y", `${(x - 0.5) * maxAngle}deg`);
      element.style.setProperty("--glow-x", `${x * 100}%`);
      element.style.setProperty("--glow-y", `${y * 100}%`);
    });

    element.addEventListener("pointerleave", () => {
      ["--tilt-x", "--tilt-y", "--card-tilt-x", "--card-tilt-y"].forEach((property) => {
        element.style.removeProperty(property);
      });
    });
  });
};
