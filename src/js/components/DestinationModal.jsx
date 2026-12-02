import { useEffect } from "react";
import bookingCover from "../../assets/images/booking-modal-cover.png";
import puntaMonita from "../../assets/images/punta-monita-destination.png";

export default function DestinationModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <div
      id="destination"
      className={`fixed inset-0 z-50 ${
        open ? "flex" : "hidden"
      } items-center justify-center overflow-y-auto bg-black/50 p-4`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="aspect-[597/800] w-full max-w-[597px] rounded-xl bg-bg bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${bookingCover})`,
          backgroundSize: "100% 20%",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <article className="flex h-full flex-col items-center px-6 pt-12 text-center">
          <button
            type="button"
            className="ml-auto mr-2 text-xl text-white/80 transition hover:text-white"
            onClick={onClose}
            aria-label="Close destination modal"
          >
            ×
          </button>

          <h2 className="mb-[7%] text-2xl font-medium sm:text-3xl">
            Choose your destination
          </h2>

          <img
            src={puntaMonita}
            alt="Punta Monita destination"
            loading="lazy"
            className="mb-[5%] h-auto w-[67%] rounded-sm object-cover"
          />

          <h3 className="mb-[5%] text-3xl font-bold sm:text-4xl">
            Punta Monita
          </h3>

          <p className="w-[70%] text-lg leading-[1.3] sm:text-xl">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <p className="mt-[5%] text-lg font-semibold sm:text-xl">
            from $399 pp
          </p>

          <div className="mt-[5%] flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white"></span>
            <span className="h-2.5 w-2.5 rounded-full bg-white"></span>
            <span className="h-2.5 w-2.5 rounded-full bg-white"></span>
          </div>
        </article>
      </div>
    </div>
  );
}
