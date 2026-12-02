import { SwiperSlide } from "swiper/react";
import Slider from "./Slider.jsx";
import puntaMonita from "../../assets/images/punta-monita-destination.png";

const destinations = [
  {
    id: 1,
    title: "Punta Monita",
    image: puntaMonita,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    price: "From $399 pp",
  },
  {
    id: 2,
    title: "Punta Monita",
    image: puntaMonita,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    price: "From $399 pp",
  },
  {
    id: 3,
    title: "Punta Monita",
    image: puntaMonita,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    price: "From $399 pp",
  },
];

export default function Destinations() {
  return (
    <Slider className="relative overflow-hidden bg-[url('../assets/images/historic-destinations-background.png')] bg-center bg-no-repeat bg-contain px-6 pb-24 pt-34 lg:px-8 lg:pt-52 xl:px-[200px]">
      {destinations.map(({ id, title, image, text, price }) => (
        <SwiperSlide key={id} className="h-auto">
          <article className="text-center sm:text-left">
            <img
              src={image}
              alt={`${title} destination`}
              loading="lazy"
              className="h-[300px] w-full rounded-xl object-cover"
            />

            <h3 className="py-6 text-4xl font-bold">{title}</h3>

            <p className="mx-auto max-w-[300px] text-xl leading-relaxed sm:mx-0">
              {text}
            </p>

            <p className="pt-6 text-xl font-semibold">{price}</p>
          </article>
        </SwiperSlide>
      ))}
    </Slider>
  );
}
