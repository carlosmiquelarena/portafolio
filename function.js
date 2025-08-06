document.addEventListener("DOMContentLoaded", () => {
  // Menú hamburguesa
  const toggle = document.getElementById("menu-toggle");
  const menu = document.querySelector(".header_menu");

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("active");
    });

    // Cerrar menú al hacer click en un link
    document.querySelectorAll(".header_menu_link").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("active");
      });
    });
  }

  // Formulario
  const formulario = document.querySelector(".formulario_form");
  const mensajeExito = document.getElementById("mensaje-exito");

  if (formulario && mensajeExito) {
    formulario.addEventListener("submit", e => {
      e.preventDefault();

      const nombre = document.getElementById("nombre").value.trim();
      const email = document.getElementById("email").value.trim();
      const mensaje = document.getElementById("mensaje").value.trim();

      if (!nombre || !email || !mensaje) {
        alert("Por favor, completa todos los campos.");
        return;
      }

      mensajeExito.style.display = "block";
      formulario.reset();

      setTimeout(() => {
        mensajeExito.style.display = "none";
      }, 5000);
    });
  }

  // Modal Portfolio
  const modal = document.getElementById('portfolioModal');

  if (modal) {
    const modalImg = modal.querySelector('.modal_img');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const closeBtn = modal.querySelector('.modal_close');

    document.querySelectorAll('.portfolio_item').forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        modal.style.display = "block";
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        modalTitle.textContent = item.dataset.title;
        modalDesc.textContent = item.dataset.desc;
      });
    });

    closeBtn.addEventListener('click', () => {
      modal.style.display = "none";
    });

    window.addEventListener('click', e => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    });
  }
});