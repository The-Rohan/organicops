const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
function closeMenu() {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
}
menuButton?.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
});
navigation
  ?.querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation?.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});
document.querySelectorAll("[data-plan]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#package").value = button.dataset.plan;
    document.querySelector("#contact").scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
    document.querySelector('[name="name"]').focus({ preventScroll: true });
  });
});
const form = document.querySelector("#enquiry-form");
form?.addEventListener("submit", () => {
  document.querySelector("#form-status").textContent =
    "Connecting to our enquiry service…";
});
window.addEventListener("pageshow", () => {
  const status = document.querySelector("#form-status");
  if (status) status.textContent = "";
});
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Highlight the section currently being read on the homepage.
const sectionLinks = Array.from(navigation?.querySelectorAll("a") || []);
const navigationSections = sectionLinks
  .map((link) => ({
    link,
    section: document.querySelector(new URL(link.href).hash),
  }))
  .filter((item) => item.section);

function updateCurrentSection() {
  const current = [...navigationSections]
    .reverse()
    .find((item) => item.section.getBoundingClientRect().top <= 150);
  sectionLinks.forEach((link) => link.removeAttribute("aria-current"));
  current?.link.setAttribute("aria-current", "location");
}

if (navigationSections.length) {
  updateCurrentSection();
  window.addEventListener("scroll", updateCurrentSection, { passive: true });
}

document.addEventListener("click", (event) => {
  if (
    !navigation?.contains(event.target) &&
    !menuButton?.contains(event.target)
  ) {
    closeMenu();
  }
});

// Keep homepage navigation in-page, including when served from a directory URL.
const documentPath = (path) => path.replace(/\/index\.html$/, "/");
document.querySelectorAll('a[href*="#"]').forEach((link) => {
  const destination = new URL(link.href);
  if (
    destination.origin === location.origin &&
    documentPath(destination.pathname) === documentPath(location.pathname) &&
    destination.search === location.search
  ) {
    link.setAttribute("href", destination.hash);
  }
});

// One quiet entrance per element. The unenhanced page is always fully visible.
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const revealed = new WeakSet();
const activeReveals = new Map();
let revealObserver;
const revealTargets = document.querySelectorAll(
  ".hero h1, .hero-description, .hero-cta, .hero-gallery, " +
    ".section-heading > div, .section-heading > p, .partnership-section > *, " +
    ".service-card, .platform-image, .platform-card-copy, .process-grid article, " +
    ".scope-agreement, .price-card, .faq-layout > div:first-child, .faqs details, " +
    ".contact-layout > div:first-child, .service-hero > :not(.breadcrumbs), " +
    ".service-article > section, .service-article > .definition, .related-section .wrap, " +
    ".service-cta, .footer-main > div",
);

function finishReveals() {
  activeReveals.forEach((animation) => animation.cancel());
  activeReveals.clear();
}

function configureReveals() {
  revealObserver?.disconnect();
  finishReveals();
  if (
    motionPreference.matches ||
    !("IntersectionObserver" in window) ||
    !("animate" in Element.prototype)
  )
    return;

  revealObserver = new IntersectionObserver(
    (entries) => {
      let stagger = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        revealObserver.unobserve(element);
        if (revealed.has(element)) return;
        revealed.add(element);
        // Never obscure the element a keyboard user has just reached.
        if (element.contains(document.activeElement)) return;
        const restingOpacity = getComputedStyle(element).opacity;
        const animation = element.animate(
          [
            {
              opacity: 0,
              filter: "blur(6px)",
              transform: "translate3d(0, 22px, 0)",
            },
            {
              opacity: restingOpacity,
              filter: "blur(0px)",
              transform: "translate3d(0, 0, 0)",
            },
          ],
          {
            duration: 850,
            delay: Math.min(stagger++ * 65, 195),
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "both",
          },
        );
        activeReveals.set(element, animation);
        animation.finished
          .then(() => {
            activeReveals.delete(element);
            animation.cancel(); // Release the composited layer after the reveal.
          })
          .catch(() => {});
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
  );
  revealTargets.forEach((element) => {
    if (!revealed.has(element)) revealObserver.observe(element);
  });
}

motionPreference.addEventListener("change", configureReveals);
document.addEventListener("focusin", (event) => {
  activeReveals.forEach((animation, element) => {
    if (element.contains(event.target)) {
      animation.cancel();
      activeReveals.delete(element);
    }
  });
});
window.addEventListener("beforeprint", finishReveals);
configureReveals();
