// ======== FADE-IN SUAVE ========
// Garante que o fade aconteça sempre ao trocar de página
document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".fade-in");
  if (container) {
    container.style.opacity = 0;
    setTimeout(() => {
      container.style.transition = "opacity 1s ease-in-out";
      container.style.opacity = 1;
    }, 100);
  }
});

// ======== SCROLL SUAVE ========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const alvo = document.querySelector(this.getAttribute("href"));
    if (alvo) {
      alvo.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ======== FEEDBACK DE ACESSO ========
// Apenas um toque sutil quando botão é pressionado
document.querySelectorAll(".btn, .seta").forEach(el => {
  el.addEventListener("touchstart", () => {
    el.style.transform = "scale(0.96)";
  });
  el.addEventListener("touchend", () => {
    el.style.transform = "scale(1)";
  });
});


