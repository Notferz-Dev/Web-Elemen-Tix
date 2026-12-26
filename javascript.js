  let tombolHalaman = document.querySelectorAll("[data-page]");
  tombolHalaman.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      window.location.assign(tombol.dataset.page);
    });
  });

let tombolLink = document.querySelectorAll("[data-url]");
tombolLink.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    window.location.assign(tombol.dataset.url);
  });
});

let tombolNav = document.querySelectorAll(".site-nav button, .footer-content button, .developer-email");
tombolNav.forEach(function (tombol) {
  tombol.addEventListener("mouseenter", function () {
    tombol.classList.add("is-hovered");
  });
  tombol.addEventListener("mouseleave", function () {
    tombol.classList.remove("is-hovered");
  });
});

let form = document.querySelector("#feedback-form");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    document.querySelector("#feedback-status").textContent =
      "Thank you for giving feedback!";
    form.reset();
  });
}
