const pages = [...document.querySelectorAll(".page")];
const navButtons = [...document.querySelectorAll("[data-nav]")];
function showPage(id) {
  pages.forEach(page => page.classList.toggle("active", page.id === id));
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.nav === id));
  window.scrollTo({top:0,behavior:"smooth"});
}
navButtons.forEach(button => button.addEventListener("click", () => showPage(button.dataset.nav)));
