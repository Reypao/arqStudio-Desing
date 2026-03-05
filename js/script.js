const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("overlayMenu");
const menuClose = document.getElementById("menuClose");

function openMenu() {
  menu.classList.add("is-open");
  menuBtn.setAttribute("aria-expanded", "true");
  menu.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeMenu() {
  menu.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

menuBtn.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);

// cerrar si clickeás fuera del panel
menu.addEventListener("click", (e) => {
  if (e.target === menu) closeMenu();
});

// ESC para cerrar
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

// para pagina Projects
document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".project-card");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.2 });

    cards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = "translateY(40px)";
        card.style.transition = "all 0.8s ease";
        observer.observe(card);
    });

});

