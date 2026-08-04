document.addEventListener("DOMContentLoaded", () => {
  // 1. Navbar Sticky & Scroll Effects
  const header = document.getElementById("header");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Show/Hide Scroll-to-Top button
    if (window.scrollY > 300) {
      scrollTopBtn.style.display = "block";
    } else {
      scrollTopBtn.style.display = "none";
    }
  });

  // Smooth Scroll back to top
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // 2. Modal Popup Functionality
  const quoteModal = document.getElementById("quoteModal");
  const openModalBtns = document.querySelectorAll(".quote-btn, .open-modal-trigger");
  const closeModalBtn = document.getElementById("closeModal");
  const quoteForm = document.getElementById("quoteForm");

  openModalBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      quoteModal.style.display = "flex";
    });
  });

  closeModalBtn.addEventListener("click", () => {
    quoteModal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === quoteModal) {
      quoteModal.style.display = "none";
    }
  });

  // 3. Form Submission Handling
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    alert(`Thank you, ${name}! Your quote request has been sent successfully.`);
    quoteForm.reset();
    quoteModal.style.display = "none";
  });
});