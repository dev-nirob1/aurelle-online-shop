document.addEventListener("DOMContentLoaded", function () {
  if (typeof Swiper === "undefined") return;
  var has = function (sel) { return document.querySelector(sel); };

  // Hero: images slide left every 3s (right image becomes the main one), text updates
  if (has(".js-hero-images")) {
    var heroText = new Swiper(".js-hero-text", {
      loop: true,
      effect: "fade",
      fadeEffect: { crossFade: true },
      speed: 700,
      allowTouchMove: false,
    });
    new Swiper(".js-hero-images", {
      slidesPerView: 2,
      spaceBetween: 16,
      loop: true,
      speed: 900,
      grabCursor: true,
      autoplay: { delay: 3000, disableOnInteraction: false },
      on: {
        slideChange: function (sw) { heroText.slideToLoop(sw.realIndex); },
      },
    });
  }

  // Scrolling text strip
  if (has(".js-marquee")) {
    new Swiper(".js-marquee", {
      slidesPerView: "auto",
      spaceBetween: 40,
      loop: true,
      speed: 6000,
      allowTouchMove: false,
      autoplay: { delay: 0, disableOnInteraction: false },
    });
  }

  // Product sliders (home + related products)
  if (has(".js-products")) {
    new Swiper(".js-products", {
      slidesPerView: 2,
      spaceBetween: 16,
      loop: true,
      grabCursor: true,
      speed: 700,
      autoplay: { delay: 2600, disableOnInteraction: false, pauseOnMouseEnter: true },
      breakpoints: {
        768: { slidesPerView: 3, spaceBetween: 20 },
        1024: { slidesPerView: 4, spaceBetween: 24 },
      },
    });
  }

  // Testimonials: sliding with prev / next buttons
  if (has(".js-testimonials")) {
    new Swiper(".js-testimonials", {
      loop: true,
      speed: 900,
      spaceBetween: 40,
      autoplay: { delay: 5000, disableOnInteraction: false },
      navigation: { prevEl: ".js-t-prev", nextEl: ".js-t-next" },
    });
  }

  // Instagram row
  if (has(".js-insta")) {
    new Swiper(".js-insta", {
      slidesPerView: 2,
      spaceBetween: 12,
      loop: true,
      grabCursor: true,
      speed: 700,
      autoplay: { delay: 2000, disableOnInteraction: false },
      breakpoints: { 640: { slidesPerView: 3 }, 1024: { slidesPerView: 6 } },
    });
  }

  // Product gallery with thumbnails
  if (has(".js-gallery")) {
    var thumbs = new Swiper(".js-thumbs", {
      slidesPerView: 5,
      spaceBetween: 10,
      watchSlidesProgress: true,
    });
    new Swiper(".js-gallery", {
      spaceBetween: 12,
      speed: 600,
      grabCursor: true,
      thumbs: { swiper: thumbs },
    });
  }
});
