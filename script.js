const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  const theme = html.getAttribute("data-theme");
  html.setAttribute("data-theme", theme === "dark" ? "light" : "dark");
});

const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

musicToggle.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    musicToggle.textContent = "⏸️ Pausar Música";
  } else {
    music.pause();
    musicToggle.textContent = "▶️ Tocar Música";
  }
});

/* Fade-in ao rolar */
const sections = document.querySelectorAll(".section--fade");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("section--visible");
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));

const keySound = document.getElementById("keySound");
const flashImage = document.getElementById("flashImage");

document.addEventListener("keydown", (event) => {

  // Verifica se é Shift + M
  if (event.shiftKey && event.key.toLowerCase() === "m") {

    keySound.currentTime = 0.2;
    keySound.play();

    flashImage.classList.add("flash-active");

    setTimeout(() => {
      flashImage.classList.remove("flash-active");
    }, 150);
  }

});