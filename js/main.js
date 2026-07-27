// ===========================
// TERMINAL TYPEWRITER EFFECT
// ===========================
const phrases = [
  "Our Code.",
  "Our Mission.",
  "Our Community.",
  "Our Resources.",
];

let currentPhrase = 0;
let currentChar = 0;
let isDeleting = false;
const el = document.getElementById("terminal-text");

function type() {
  if (!el) return;
  const phrase = phrases[currentPhrase];

  if (!isDeleting) {
    el.textContent = phrase.substring(0, currentChar + 1);
    currentChar++;
    if (currentChar === phrase.length) {
      isDeleting = true;
      setTimeout(type, 2000);
      return;
    }
  } else {
    el.textContent = phrase.substring(0, currentChar - 1);
    currentChar--;
    if (currentChar === 0) {
      isDeleting = false;
      currentPhrase = (currentPhrase + 1) % phrases.length;
    }
  }

  setTimeout(type, isDeleting ? 60 : 90);
}

setTimeout(type, 800);

// ===========================
// MOBILE HAMBURGER MENU
// ===========================
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Close on link click
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// ===========================
// SCROLL REVEAL (lightweight)
// ===========================
const revealEls = document.querySelectorAll(
  ".service-card, .community-card, .resource-pill"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealEls.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  observer.observe(el);
});

// ===========================
// NAV ACTIVE ON SCROLL
// ===========================
const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.style.background = "rgba(8, 13, 26, 0.98)";
  } else {
    nav.style.background = "rgba(8, 13, 26, 0.85)";
  }
});
