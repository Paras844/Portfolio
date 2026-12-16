const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");
const progress = document.querySelector(".scroll-progress");
const topButton = document.querySelector(".back-to-top");
const navLinks = [...document.querySelectorAll(".nav a")];
const sections = [...document.querySelectorAll("main section[id]")];

function closeNavigation() {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
}

function initializeMobileNavigation() {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavigation);
  });
}

function initializeServiceCarousel() {
  const carousel = document.querySelector(".service-carousel");
  const cards = [...document.querySelectorAll(".service-card")];
  const previousButton = document.querySelector(".service-prev");
  const nextButton = document.querySelector(".service-next");

  if (!carousel || cards.length === 0) {
    return;
  }

  function getScrollAmount() {
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(document.querySelector(".service-grid")).gap) || 15;
    return cardWidth + gap;
  }

  function updateCarouselButtons() {
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    previousButton.disabled = carousel.scrollLeft <= 2;
    nextButton.disabled = carousel.scrollLeft >= maxScroll - 2;
  }

  previousButton.addEventListener("click", () => {
    carousel.scrollBy({ left: -getScrollAmount(), behavior: "smooth" });
  });

  nextButton.addEventListener("click", () => {
    carousel.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
  });

  carousel.addEventListener("scroll", updateCarouselButtons, { passive: true });
  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      previousButton.click();
    }

    if (event.key === "ArrowRight") {
      nextButton.click();
    }
  });

  window.addEventListener("resize", updateCarouselButtons);
  updateCarouselButtons();
}

function initializeRevealAnimations() {
  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function updateScrollState() {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const progressPercent =
    scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

  progress.style.width = `${progressPercent}%`;
  topButton.classList.toggle("visible", window.scrollY > 500);

  let currentSection = "home";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection}`
    );
  });
}

function initializeScrollControls() {
  window.addEventListener("scroll", updateScrollState, { passive: true });
  topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  updateScrollState();
}

function initializeFooterYear() {
  document.querySelector("#year").textContent = new Date().getFullYear();
}

initializeMobileNavigation();
initializeServiceCarousel();
initializeRevealAnimations();
initializeScrollControls();
initializeFooterYear();
