export function initNavigation() {
  const navToggle = document.querySelector("#nav-toggle");
  const mobileMenu = document.querySelector("#mobile-menu");

  navToggle?.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isExpanded));
    mobileMenu?.classList.toggle("hidden", isExpanded);
  });
}
