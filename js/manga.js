const reader = document.querySelector(".reader");
const page = reader.querySelector("img");
const count = reader.querySelector(".page");
let folder = "";
let total = 0;
let now = 1;

function show() {
  page.src = `${folder}/${now}.png`;
  page.alt = `${now}ページ`;
  count.textContent = `${now} / ${total}`;
}

function move(step) {
  if (now + step > total) {
    reader.close();
    return;
  }
  now = Math.max(now + step, 1);
  show();
}

for (const manga of document.querySelectorAll(".manga")) {
  manga.addEventListener("click", () => {
    folder = manga.dataset.folder;
    total = Number(manga.dataset.pages);
    now = 1;
    show();
    reader.showModal();
  });
}

reader.querySelector(".next").addEventListener("click", () => move(1));
reader.querySelector(".prev").addEventListener("click", () => move(-1));
reader.querySelector(".close").addEventListener("click", () => reader.close());
reader.addEventListener("click", (event) => {
  if (event.target !== reader) return;
  const box = reader.getBoundingClientRect();
  const outside =
    event.clientX < box.left || event.clientX > box.right ||
    event.clientY < box.top || event.clientY > box.bottom;
  if (outside) reader.close();
});
document.addEventListener("keydown", (event) => {
  if (!reader.open) return;
  if (event.key === "ArrowLeft") move(1);
  if (event.key === "ArrowRight") move(-1);
});