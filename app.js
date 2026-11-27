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
const projects = {
  living: {
    title: "Make every room discoverable.",
    description:
      "A home and living store can offer beautiful products and still be hard to find. A focused SEO plan helps organize the catalog around the way customers shop.",
    points: [
      "Map category pages to room, material, style, and buying intent.",
      "Improve collection copy, metadata, and internal linking.",
      "Review filters, duplicate pages, and crawl paths.",
      "Create practical buying guides that support the product catalog.",
    ],
  },
  lifestyle: {
    title: "Give considered products a clearer story.",
    description:
      "Lifestyle stores need useful content and a technically sound catalog. We connect product detail with the questions a customer asks before buying.",
    points: [
      "Identify commercial keywords for collections and products.",
      "Prioritize product descriptions and relevant comparison content.",
      "Review indexation, structured data, and site architecture.",
      "Report completed work and agree on the next priorities.",
    ],
  },
};
const dialog = document.querySelector("#project-dialog");
document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    document.querySelector("#project-title").textContent = project.title;
    document.querySelector("#project-description").textContent =
      project.description;
    document.querySelector("#project-points").replaceChildren(
      ...project.points.map((point) => {
        const item = document.createElement("li");
        item.textContent = point;
        return item;
      }),
    );
    dialog.showModal();
    document.body.classList.add("modal-open");
  });
});
dialog
  ?.querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());
dialog?.addEventListener("close", () =>
  document.body.classList.remove("modal-open"),
);
dialog?.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  )
    dialog.close();
});
document.querySelector("#project-enquire")?.addEventListener("click", () => {
  dialog.close();
  document.querySelector("#contact").scrollIntoView();
  document.querySelector('[name="name"]').focus({ preventScroll: true });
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
