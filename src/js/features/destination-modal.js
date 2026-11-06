export function initDestinationModal() {
  const destination = document.querySelector("#destination");
  const journeyLinks = document.querySelectorAll("[data-open-destination]");
  const closeButton = document.querySelector("[data-close-destination]");

  const openDestination = (event) => {
    event.preventDefault();
    destination?.classList.remove("hidden");
    destination?.classList.add("flex");
  };

  const closeDestination = () => {
    destination?.classList.add("hidden");
    destination?.classList.remove("flex");
  };

  journeyLinks.forEach((link) => {
    link.addEventListener("click", openDestination);
  });

  destination?.addEventListener("click", (event) => {
    if (event.target === destination) {
      closeDestination();
    }
  });

  closeButton?.addEventListener("click", closeDestination);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !destination?.classList.contains("hidden")) {
      closeDestination();
    }
  });
}
