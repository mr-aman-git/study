import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Logo from "../assets/logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full bg-white border-b border-black z-50">
        <div className="mx-auto flex justify-between items-center px-6 h-20">
          {/* Logo */}
          <img
            src={Logo}
            alt="Logo"
            className="h-14 w-auto"
          />

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6 text-[18px]">
            <a href="/" className="hover:text-orange-400">Home</a>
            <a href="#service" className="hover:text-orange-400">Services</a>
            <a href="#service" className="hover:text-orange-400">Contact Us</a>
          </nav>

          {/* Mobile Icon */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden text-4xl"
          >
            <FiMenu />
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`fixed top-20 right-0 h-[calc(100vh-80px)] w-64 bg-white shadow-xl z-40 transform transition-transform duration-300 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button inside menu */}
        <div className="flex justify-end p-4">
          <button
            onClick={() => setIsMenuOpen(false)}
            className="text-3xl"
          >
            <FiX />
          </button>
        </div>

        {/* Menu Links */}
        <nav className="flex flex-col px-8 space-y-6 text-[20px]">
          <a onClick={() => setIsMenuOpen(false)} href="/">Home</a>
          <a onClick={() => setIsMenuOpen(false)} href="/">Services</a>
          <a onClick={() => setIsMenuOpen(false)} href="/">Contact Us</a>
        </nav>
      </div>

      {/* Spacer for fixed header */}
      <div className="h-20"></div>
    </>
  );
};

export default Header;
