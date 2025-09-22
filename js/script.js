// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navOverlay = document.querySelector(".nav-overlay");

// Function to close menu
function closeMenu() {
  navMenu.classList.remove("open");
  navOverlay.classList.remove("active");
  hamburger.classList.remove("active");
  hamburger.setAttribute("aria-expanded", "false");
}

// Function to toggle menu
function toggleMenu() {
  const expanded = hamburger.getAttribute("aria-expanded") === "true";
  hamburger.setAttribute("aria-expanded", !expanded);

  hamburger.classList.toggle("active");
  navMenu.classList.toggle("open");
  navOverlay.classList.toggle("active");
}

// Hamburger click
hamburger.addEventListener("click", toggleMenu);

// Overlay click closes menu
navOverlay.addEventListener("click", closeMenu);

// Nav link click closes menu and prevents unwanted page jump
navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", e => {
    closeMenu();

    // Only prevent default if the link is "#"
    if (link.getAttribute("href") === "#") {
      e.preventDefault();
    }
  });
});
