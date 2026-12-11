// Called when the button is clicked
function backToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// Handles showing/hiding the button when scrolling
function initBackToTop(buttonId = "backToTop", scrollThreshold = 300) {
  const backToTopBtn = document.getElementById(buttonId);
  if (!backToTopBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > scrollThreshold) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initBackToTop();
});
