// Display the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Show the back-to-top button after the visitor scrolls down.
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 350) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

// Smoothly return to the top when the button is clicked.
backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Close the mobile navigation after a section link is selected.
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navMenu = document.getElementById("mainNav");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (navMenu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });
});
