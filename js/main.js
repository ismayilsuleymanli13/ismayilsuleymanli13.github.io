const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

if (menuToggle && primaryNavigation) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNavigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNavigation.classList.toggle("is-open", !isExpanded);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuToggle.focus();
    }
  });
}

document.querySelectorAll(".portrait-frame .profile-image, .project-image-frame .project-image").forEach((image) => {
  const frame = image.closest(".portrait-frame, .project-image-frame");
  if (!frame) {
    return;
  }

  const loadedClass = image.classList.contains("profile-image") ? "has-photo" : "has-image";
  const revealImage = () => frame.classList.add(loadedClass);

  image.addEventListener("load", revealImage, { once: true });
  if (image.complete && image.naturalWidth > 0) {
    revealImage();
  }
});

document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = String(new Date().getFullYear());
});