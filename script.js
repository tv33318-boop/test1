// Select buttons and menu
const navlink = document.querySelectorAll(".nav-menu .nav-link");
const openBtn = document.querySelector("#menu-open-button");
const closeBtn = document.querySelector("#menu-close-button");
const body = document.body;

// Open mobile menu
openBtn.addEventListener("click", () => {
  body.classList.toggle("show-mobile-menu");
});

// Close mobile menu
closeBtn.addEventListener("click", () => {
  body.classList.remove("show-mobile-menu");
});

navlink.forEach((link) => {
  link.addEventListener("click", () => openBtn.click());
});

// Initialize Swiper
const swiper = new Swiper(".slider-wrapper", {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,
  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  // Responsive breakpoints

  breakpoints: {
    0: {
      sliderPerView: 1,
    },
    768: {
      sliderPerView: 2,
    },
    1024: {
      sliderPerView: 3,
    },
  },
});
