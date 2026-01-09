/* =====================
   THEME TOGGLE
===================== */
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  toggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
});
/* =====================
   MOBILE MENU TOGGLE
===================== */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

/* Close menu when link is clicked */
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});
