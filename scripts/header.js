// header.js

lucide.createIcons();

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (menuToggle && mobileMenu) {
  let isMenuOpen = false;

  menuToggle.addEventListener("click", () => {
    isMenuOpen = !isMenuOpen;
    mobileMenu.classList.toggle("hidden", !isMenuOpen);

    if (isMenuOpen) {
      mobileMenu.style.maxHeight = mobileMenu.scrollHeight + "px";
    } else {
      mobileMenu.style.maxHeight = null;
    }
  });
}
