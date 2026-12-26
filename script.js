const scene = document.querySelector(".scene");
const pause = document.querySelector(".pause");
const worlds = document.querySelectorAll("[data-go]");

worlds.forEach(button => button.addEventListener("click", () => {
  scene.dataset.world = button.dataset.go;
  worlds.forEach(b => b.setAttribute("aria-pressed", b === button));
}));

function setStill(still) {
  scene.classList.toggle("still", still);
  pause.textContent = still ? "Run" : "Pause";
}
pause.addEventListener("click", () => setStill(!scene.classList.contains("still")));
setStill(matchMedia("(prefers-reduced-motion: reduce)").matches);
