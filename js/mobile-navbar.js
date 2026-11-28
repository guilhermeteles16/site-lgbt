/* Menu mobile + animação de entrada */
(function () {
  const button = document.querySelector(".mobile-menu");
  const menu = document.getElementById("menu");

  if (button && menu) {
    const setOpen = (open) => {
      menu.classList.toggle("active", open);
      button.classList.toggle("active", open);
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    };

    button.addEventListener("click", () => setOpen(!menu.classList.contains("active")));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  const items = document.querySelectorAll(
    ".card, .content-card, .personality-card, .reality-card, .timeline-item, .sigla-item, .achievement"
  );
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  }
})();
