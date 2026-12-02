import { Swiper } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const breakpoints = {
  375: { slidesPerView: 1, spaceBetween: 20 },
  640: { slidesPerView: 1, spaceBetween: 30 },
  768: { slidesPerView: 2, spaceBetween: 40 },
  1024: { slidesPerView: 2, spaceBetween: 45 },
  1280: { slidesPerView: 3, spaceBetween: 45 },
  1440: { slidesPerView: 3, spaceBetween: 60 },
};

export default function Slider({ className = "", children }) {
  return (
    <Swiper
      tag="section"
      className={className}
      modules={[Autoplay, Pagination]}
      loop={false}
      slidesPerView={1}
      spaceBetween={20}
      autoplay={{ delay: 8000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      breakpoints={breakpoints}
    >
      {children}
    </Swiper>
  );
}
