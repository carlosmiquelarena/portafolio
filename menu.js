document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.querySelector(".header_menu");

  toggle.addEventListener("click", () => {
    menu.classList.toggle("active");
  });

  // Cerrar menú al hacer click en un link
  document.querySelectorAll(".header_menu_link").forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("active");
    });
  });
});