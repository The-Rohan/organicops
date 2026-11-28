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
