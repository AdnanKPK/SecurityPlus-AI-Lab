// SecurityPlus AI Lab - shared JavaScript
// Features: 1) mobile menu  2) back-to-top button  3) copy email buttons  4) footer year

// ---------- 1. Mobile menu ----------
// Without JavaScript the menu stays visible, so the site still works.
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("#site-nav");
const phoneScreen = window.matchMedia("(max-width: 960px)"); // same width as the CSS menu breakpoint

function setupMenu() {
  if (phoneScreen.matches) {
    menuButton.hidden = false;
    nav.hidden = true;
  } else {
    menuButton.hidden = true;
    nav.hidden = false;
  }
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", function () {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  nav.hidden = isOpen;
  menuButton.setAttribute("aria-expanded", String(!isOpen));
});

// Escape key closes the menu and returns focus to the button
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && phoneScreen.matches && !nav.hidden) {
    nav.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.focus();
  }
});

phoneScreen.addEventListener("change", setupMenu);
setupMenu();

// ---------- 2. Back-to-top button ----------
const toTop = document.querySelector(".to-top");

window.addEventListener("scroll", function () {
  toTop.hidden = window.scrollY < 500;
});

toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0 });
  // Move keyboard focus back to the top without stopping the scroll
  document.querySelector("#main").focus({ preventScroll: true });
});

// ---------- 3. Copy email buttons (Contact page only) ----------
// Each button stores its address in data-email. The message appears
// in the .copy-status paragraph inside the same card.
const copyButtons = document.querySelectorAll(".copy-email");

copyButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const email = button.dataset.email;
    const status = button.closest(".card").querySelector(".copy-status");
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(
        function () { status.textContent = "Copied: " + email; },
        function () { status.textContent = "Copy failed. Please copy " + email + " manually."; }
      );
    } else {
      status.textContent = "Copy is not supported here. Please copy " + email + " manually.";
    }
  });
});

// ---------- 4. Current year in the footer ----------
const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}
