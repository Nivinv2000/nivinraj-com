import React, { useState } from 'react';

const BRAND_NAME = "Nivin";

interface NavbarProps {
  isVisible?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ isVisible = true }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const goToSlide = (slideIndex: number) => {
    closeMobileMenu();
    if (typeof (window as any).__scrollHorizontalTo === 'function') {
      (window as any).__scrollHorizontalTo(slideIndex);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 w-full px-5 sm:px-8 py-4 sm:py-5 flex justify-between items-center text-white select-none bg-transparent transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Brand Name */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className="flex items-baseline gap-2 group cursor-pointer focus:outline-none"
          >
            <span className="text-[21px] sm:text-[26px] tracking-tight text-white font-heading">
              {BRAND_NAME}
            </span>
          </button>
        </div>

        <div className="hidden md:block font-mono text-[10px] uppercase tracking-[0.16em] text-white/70">
          Selected films / 2025
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-[5px] focus:outline-none z-50 text-white"
        >
          <span
            className={`w-6 h-[2px] bg-white transition-all duration-300 transform origin-center ${
              mobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`}
          />
          <span
            className={`w-6 h-[2px] bg-white transition-all duration-300 ${
              mobileMenuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`w-6 h-[2px] bg-white transition-all duration-300 transform origin-center ${
              mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-45 bg-black/95 backdrop-blur-xl flex flex-col justify-center px-8 gap-8 text-white md:hidden transition-opacity duration-300 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => goToSlide(1)}
          className="text-left text-[32px] font-medium hover:opacity-60 transition-opacity"
        >
          Work
        </button>
        <button
          type="button"
          onClick={() => goToSlide(2)}
          className="text-left text-[32px] font-medium hover:opacity-60 transition-opacity"
        >
          About
        </button>
        <button
          type="button"
          onClick={() => goToSlide(3)}
          className="text-left text-[32px] font-medium hover:opacity-60 transition-opacity"
        >
          Contact
        </button>
        <button
          type="button"
          onClick={() => goToSlide(3)}
          className="text-left text-[32px] font-medium underline underline-offset-4 hover:opacity-60 transition-opacity mt-2 text-white/80"
        >
          Let's Connect →
        </button>
      </div>
    </>
  );
};
