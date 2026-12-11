const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const menuIcon = menuButton.querySelector("use");

function updateHeaderHeight() {
  document.documentElement.style.setProperty("--header-height", `${header.offsetHeight}px`);
}

function setMenuOpen(open, returnFocus = false) {
  mobileMenu.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuIcon.setAttribute("href", open ? "#icon-x" : "#icon-menu");
  if (returnFocus) menuButton.focus();
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

mobileMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (mobileMenu.hidden) return;
  if (event.key === "Escape") {
    setMenuOpen(false, true);
  } else if (event.key === "Tab") {
    const links = mobileMenu.querySelectorAll("a");
    const first = menuButton;
    const last = links[links.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

window.addEventListener("resize", () => {
  updateHeaderHeight();
  if (window.innerWidth >= 1024 && !mobileMenu.hidden) setMenuOpen(false);
});
updateHeaderHeight();
document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll(".accordion button").forEach((button) => {
  button.addEventListener("click", () => {
    const wasOpen = button.getAttribute("aria-expanded") === "true";
    document.querySelectorAll(".accordion button").forEach((item) => {
      item.setAttribute("aria-expanded", "false");
      document.getElementById(item.getAttribute("aria-controls")).hidden = true;
      item.querySelector("span").textContent = "+";
    });
    if (!wasOpen) {
      button.setAttribute("aria-expanded", "true");
      document.getElementById(button.getAttribute("aria-controls")).hidden = false;
      button.querySelector("span").textContent = "−";
    }
  });
});

document.querySelector("#quote-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#form-message").textContent = "This is a visual preview. Your information has not been sent or saved.";
});
