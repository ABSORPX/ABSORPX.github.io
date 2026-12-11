
function initBackToTop(buttonId = "backToTop", scrollThreshold = 300) {
  const backToTopBtn = document.getElementById(buttonId);

  if (!backToTopBtn) return;

  // Toggle visibility based on scroll position
  const toggleVisibility = () => {
    if (window.scrollY > scrollThreshold) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  };

  // Smoothly scroll back to the top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  window.addEventListener("scroll", toggleVisibility);
  backToTopBtn.addEventListener("click", scrollToTop);
}

document.addEventListener("DOMContentLoaded", () => {
  initBackToTop();
});


