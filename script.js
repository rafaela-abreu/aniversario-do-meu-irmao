const page = document.querySelector(".page-shell");
const intro = document.getElementById("intro");
const surprise = document.getElementById("surprise");
const openButton = document.getElementById("openGift");
const song = document.getElementById("birthdaySong");
const replayButton = document.getElementById("replay");
const lightbox = document.getElementById("lightbox");
const openLetterButton = document.getElementById("openLetter");
const closeLetterButton = document.getElementById("closeLetter");
let revealTimer;

openButton.addEventListener("click", () => {
  if (openButton.disabled) return;
  openButton.disabled = true;
  openButton.querySelector("span:nth-child(2)").textContent = "Abrindo sua surpresa…";
  page.classList.add("is-opening");

  // O gesto explícito do usuário é necessário para iniciar áudio em navegadores móveis.
  const playback = song.play();
  if (playback && typeof playback.catch === "function") playback.catch(() => {});

  window.clearTimeout(revealTimer);
  revealTimer = window.setTimeout(() => {
    intro.hidden = true;
    surprise.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.getElementById("letter-title").focus?.({ preventScroll: true });
  }, 1050);
});

function closeLightbox() {
  lightbox.hidden = true;
  document.body.classList.remove("modal-open");
  openLetterButton.focus();
}

openLetterButton.addEventListener("click", () => {
  lightbox.hidden = false;
  document.body.classList.add("modal-open");
  closeLetterButton.focus();
});
closeLetterButton.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
});

replayButton.addEventListener("click", () => {
  song.pause();
  song.currentTime = 0;
  surprise.hidden = true;
  intro.hidden = false;
  page.classList.remove("is-opening");
  openButton.disabled = false;
  openButton.querySelector("span:nth-child(2)").textContent = "Abrir presente";
  window.scrollTo({ top: 0, behavior: "smooth" });
});
