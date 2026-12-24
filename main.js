const nav = document.querySelector(".nav_bar");
const navButton = document.querySelector(".nav_toggle");

navButton.addEventListener("click", function () {
  nav.classList.toggle("collapsible--expanded");
  const isOpen = nav.classList.contains("collapsible--expanded");
  navButton.setAttribute("aria-expanded", isOpen);
});

const navLinks = document.querySelectorAll(".nav_item a");
navLinks.forEach((link) =>
  link.addEventListener("click", function () {
    nav.classList.remove("collapsible--expanded");
    navButton.setAttribute("aria-expanded", "false");
  })
);
