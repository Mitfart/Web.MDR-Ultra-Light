const menu = document.querySelector(".menu-toggle");
document.querySelectorAll("img").forEach((image) => { image.draggable = false; });
document.addEventListener("dragstart", (event) => {
  if (event.target instanceof HTMLImageElement) event.preventDefault();
});
document.addEventListener("contextmenu", (event) => {
  const target = event.target;
  if (target instanceof Element && (target.matches("img, [data-background-surface]") || target.closest("[data-image-surface]"))) event.preventDefault();
});
const navigation = document.querySelector("#mobile-menu");
function closeMenu() { menu.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-label", "Открыть меню"); navigation.hidden = true; }
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  navigation.hidden = !open;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !navigation.hidden) { closeMenu(); menu.focus(); }
});
const models = [
  ["assets/asset-1.png", "MDR Balance"],
  ["assets/asset-2.jpg", "MDR Sonic"],
  ["assets/asset-3.jpg", "MDR Bruiser"],
  ["assets/asset-4.jpg", "MDR Ultra Light"]
];
let current = 0;
const background = document.querySelector(".background");
function select(index) {
  current = (index + models.length) % models.length;
  background.src = models[current][0];
  background.alt = `Дрон ${models[current][1]}`;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    background.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 300, easing: "ease" });
  }
  document.querySelectorAll(".models [data-model]").forEach((button) => button.setAttribute("aria-pressed", String(Number(button.dataset.model) === current)));
  document.querySelector(".selection-status").textContent = `Выбрана модель ${models[current][1]}`;
  document.querySelector("#gallery").close();
}
document.querySelectorAll("[data-model]").forEach((button) => button.addEventListener("click", () => select(Number(button.dataset.model))));
document.querySelectorAll("[data-step]").forEach((button) => button.addEventListener("click", () => select(current + Number(button.dataset.step))));
for (const [selector, id] of [["[data-buy]", "buy"], ["[data-about]", "about"], ["[data-gallery]", "gallery"]]) {
  document.querySelectorAll(selector).forEach((button) => button.addEventListener("click", () => { closeMenu(); document.querySelector(`#${id}`).showModal(); }));
}
document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector(".form-status").textContent = "Email заполнен корректно. Это демо: заявка не отправлена.";
});
