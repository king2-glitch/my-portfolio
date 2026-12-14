
import { useState } from "react";
import Container from "./Container";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function toggleMenu() {
    setIsOpen(!isOpen);
  }

  return (
    <nav className="border-b border-stone">
      <Container>
        <div className="flex items-center justify-between py-6 ">

          {/* Brand */}
          <a href="#" className="font-heading text-xl font-bold">
            WINSTON.DEV
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <a href="#about" className="font-body text-sm transition-colors hover:text-vermilion">
              About
            </a>
            <a href="#projects" className="font-body text-sm transition-colors hover:text-vermilion">
              Projects
            </a>
            <a href="#experience" className="font-body text-sm transition-colors hover:text-vermilion">
              Experience
            </a>
            <a href="#contact" className="font-body text-sm transition-colors hover:text-vermilion">
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="border border-stone p-1 rounded-sm md:hidden "
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            <span className="text-xl ">
              {isOpen ? "✕" : "☰"}
            </span>
          </button>

        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="flex flex-col gap-6 pb-6 md:hidden">
            <a href="#about" onClick={toggleMenu} className="font-body text-sm transition-colors hover:text-vermilion">
              About
            </a>
            <a href="#projects" onClick={toggleMenu} className="font-body text-sm transition-colors hover:text-vermilion">
              Projects
            </a>
            <a href="#experience" onClick={toggleMenu} className="font-body text-sm transition-colors hover:text-vermilion">
              Experience
            </a>
            <a href="#contact" onClick={toggleMenu} className="font-body text-sm transition-colors hover:text-vermilion">
              Contact
            </a>
          </div>
        )}

      </Container>
    </nav>
  );
}

export default Navbar;
