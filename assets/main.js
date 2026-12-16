// Mobile menu: a full-screen panel opened from the header, with focus kept inside while open.
(() => {
  const menu = document.getElementById("mnav");
  const opener = document.getElementById("menu-open");
  const closer = document.getElementById("menu-close");
  if (!menu || !opener || !closer) return;

  function closeMenu(restoreFocus = true) {
    menu.hidden = true;
    document.body.classList.remove("menu-open");
    opener.setAttribute("aria-expanded", "false");
    if (restoreFocus) opener.focus({ preventScroll: true });
  }

  opener.addEventListener("click", () => {
    menu.hidden = false;
    document.body.classList.add("menu-open");
    opener.setAttribute("aria-expanded", "true");
    closer.focus();
  });
  closer.addEventListener("click", () => closeMenu());
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (menu.hidden) return;
    if (event.key === "Escape") closeMenu();
    if (event.key !== "Tab") return;
    const controls = menu.querySelectorAll("a[href], button:not([disabled])");
    const first = controls[0], last = controls[controls.length - 1];
    if (document.activeElement === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  });
  matchMedia("(min-width: 901px)").addEventListener("change", (event) => {
    if (event.matches && !menu.hidden) closeMenu(false);
  });
})();

// Footer year
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
