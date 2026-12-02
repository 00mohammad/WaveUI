import { useState } from "react";
import logo from "../../assets/icons/oceanica-logo-mark.svg";

const menuItems = ["Home", "Tours", "Contact"];

export default function Navbar({ onOpenDestination }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleOpenDestination = (event) => {
    event.preventDefault();
    onOpenDestination();
  };

  return (
    <>
      <nav className="relative z-20 flex items-center justify-between px-6 py-5 lg:px-8 lg:py-11 xl:px-[200px]">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <img src={logo} alt="Oceanica Logo" className="h-7 w-8" />
          <h1 className="text-4xl font-bold">Oceanica</h1>
        </div>

        {/* Desktop Menu */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-2xl md:flex">
          {menuItems.map((item) => (
            <li
              key={item}
              className="cursor-pointer transition-colors hover:text-primary"
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Button */}
        <a
          href="#destination"
          onClick={handleOpenDestination}
          className="ml-auto hidden text-2xl font-bold text-primary transition-opacity hover:opacity-80 md:block"
        >
          Start a Journey
        </a>

        {/* Mobile Menu Toggle */}
        <button
          className="group ml-auto rounded-lg p-2 transition-colors md:hidden"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 transition-colors group-hover:text-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`absolute left-0 right-0 top-full z-30 ${
          menuOpen ? "" : "hidden"
        } border-t border-white/10 bg-bg/95 px-6 py-5 backdrop-blur-xl md:hidden`}
      >
        <ul className="space-y-4 text-xl text-white">
          {menuItems.map((item) => (
            <li
              key={item}
              className="cursor-pointer transition-colors hover:text-primary"
            >
              {item}
            </li>
          ))}
          <li>
            <a
              href="#destination"
              onClick={handleOpenDestination}
              className="inline-block text-primary transition-opacity hover:opacity-80"
            >
              Start a Journey
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
