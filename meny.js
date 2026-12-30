(() => {
  const header = document.querySelector(".rt-header");
  if (!header) return;
  const button = header.querySelector(".menu-button");
  const links = header.querySelector(".nav-links");

  function setOpen(open) {
    links.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Lukk meny" : "Åpne meny");
  }

  button.addEventListener("click", () => setOpen(!links.classList.contains("open")));
  links.addEventListener("click", event => {
    if (event.target.closest("a")) setOpen(false);
  });
  header.addEventListener("keydown", event => {
    if (event.key === "Escape" && links.classList.contains("open")) {
      setOpen(false);
      button.focus();
    }
  });
  function closeOutside(event) {
    if (links.classList.contains("open") && !header.contains(event.target)) setOpen(false);
  }
  document.addEventListener("click", closeOutside);
  document.addEventListener("focusin", closeOutside);
  window.addEventListener("pageshow", event => {
    if (event.persisted) setOpen(false);
  });
  const mobile = window.matchMedia("(max-width: 47.5em)");
  mobile.addEventListener?.("change", () => setOpen(false));
  header.classList.add("menu-ready");
})();
