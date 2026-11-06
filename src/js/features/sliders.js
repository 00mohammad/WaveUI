import Swiper from "swiper";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const swiperOptions = {
  modules: [Autoplay, Pagination],
  loop: false,
  slidesPerView: 1,
  spaceBetween: 20,
  autoplay: {
    delay: 8000,
    disableOnInteraction: false,
  },
  breakpoints: {
    375: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    640: {
      slidesPerView: 1,
      spaceBetween: 30,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 40,
    },
    1024: {
      slidesPerView: 2,
      spaceBetween: 45,
    },
    1280: {
      slidesPerView: 3,
      spaceBetween: 45,
    },
    1440: {
      slidesPerView: 3,
      spaceBetween: 60,
    },
  },
};

function initSlider(selector) {
  const element = document.querySelector(selector);
  if (!element) return;

  new Swiper(element, {
    ...swiperOptions,
    pagination: {
      el: `${selector} .swiper-pagination`,
      clickable: true,
    },
  });
}

export function initSliders() {
  initSlider(".destinationsSwiper");
  initSlider(".testimonialSwiper");
}
