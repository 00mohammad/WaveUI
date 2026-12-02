import { SwiperSlide } from "swiper/react";
import Slider from "./Slider.jsx";
import portrait1 from "../../assets/images/traveler-portrait-01.png";
import portrait2 from "../../assets/images/traveler-portrait-02.png";
import portrait3 from "../../assets/images/traveler-portrait-03.png";

const text =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

const testimonials = [
  { id: 1, name: "Clara Walker", image: portrait1, text },
  { id: 2, name: "Benjamin & Melissa", image: portrait2, text },
  { id: 3, name: "The Sellers Family", image: portrait3, text },
];

export default function Testimonials() {
  return (
    <Slider className="relative overflow-hidden bg-[url('../assets/images/rejuvenation-background.png')] bg-center bg-no-repeat bg-cover py-24">
      <h2
        slot="container-start"
        className="pb-10 text-center font-semibold text-[37px] text-white"
      >
        Our Testimonials
      </h2>

      {testimonials.map(({ id, name, image, text }) => (
        <SwiperSlide key={id} className="h-auto h-[450px]">
          <article className="border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-[20px] transition-all duration-300">
            <div className="flex flex-col items-center text-center">
              <img
                src={image}
                alt={name}
                loading="lazy"
                className="mb-6 h-16 w-16 object-contain"
              />

              <p className="mb-8 max-w-sm text-xl leading-7 text-white">
                {text}
              </p>

              <p className="text-lg font-semibold tracking-wide text-white">
                {name}
              </p>
            </div>
          </article>
        </SwiperSlide>
      ))}
    </Slider>
  );
}
