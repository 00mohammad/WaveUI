import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import DestinationModal from "./components/DestinationModal.jsx";
import Destinations from "./components/Destinations.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Footer from "./components/Footer.jsx";
import heroBackground from "../assets/images/ocean-hero-background.png";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <header
        className="relative h-[1011px] md:h-[917px] lg:h-[652px] xl:h-[926px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <Navbar onOpenDestination={openModal} />
        <Hero onOpenDestination={openModal} />
      </header>

      <DestinationModal open={isModalOpen} onClose={closeModal} />

      <main>
        <Destinations />
        <Testimonials />
      </main>

      <Footer />
    </>
  );
}
