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

// ===============================
// SERVICES GALLERY (LIGHTBOX)
// ===============================
(() => {
  const overlay = document.getElementById("galleryOverlay");
  if (!overlay) return;

  const imgEl = document.getElementById("galleryImage");
  const closeBtn = document.getElementById("galleryClose");
  const prevBtn = document.getElementById("galleryPrev");
  const nextBtn = document.getElementById("galleryNext");

  let images = [];
  let index = 0;

  function openGallery(list, startIndex = 0) {
    images = list;
    index = startIndex;

    imgEl.src = images[index];
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll"); // ya lo usÃ¡s para overlay menu
  }

  function closeGallery() {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    imgEl.src = "";
    images = [];
    index = 0;
  }

  function showNext() {
    if (!images.length) return;
    index = (index + 1) % images.length;
    imgEl.src = images[index];
  }

  function showPrev() {
    if (!images.length) return;
    index = (index - 1 + images.length) % images.length;
    imgEl.src = images[index];
  }

  // Click en cada card styles services each picture
  document.querySelectorAll(".service-card").forEach((card) => {
    card.style.cursor = "pointer";

    card.addEventListener("click", () => {
      const raw = card.getAttribute("data-gallery") || "";
      const list = raw.split(",").map(s => s.trim()).filter(Boolean);

      if (!list.length) return;

      openGallery(list, 0);
    });
  });

  // Botones
  nextBtn.addEventListener("click", (e) => { e.stopPropagation(); showNext(); });
  prevBtn.addEventListener("click", (e) => { e.stopPropagation(); showPrev(); });
  closeBtn.addEventListener("click", (e) => { e.stopPropagation(); closeGallery(); });

  // Click fuera de la imagen = cerrar
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeGallery();
  });

  // Teclado
  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("is-open")) return;

    if (e.key === "Escape") closeGallery();
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
  });
})();


  