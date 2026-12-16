const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

const slidesContainer = document.getElementById("slides");
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;
let timer;

if (slidesContainer && slides.length > 0 && dotsContainer) {
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `สไลด์ที่ ${i + 1}`);
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll(".dot");

  function renderSlide() {
    slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((d, idx) => d.classList.toggle("active", idx === currentIndex));
  }

  function goToSlide(idx) {
    currentIndex = (idx + slides.length) % slides.length;
    renderSlide();
    restartTimer();
  }

  if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

  let touchStartX = 0;
  slidesContainer.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  slidesContainer.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 50) goToSlide(currentIndex + 1);
    if (diff < -50) goToSlide(currentIndex - 1);
  });

  function restartTimer() {
    clearInterval(timer);
    timer = setInterval(() => goToSlide(currentIndex + 1), 5000);
  }

  restartTimer();
}
