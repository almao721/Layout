"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#" },
    { name: "About", href: "#" },
    { name: "News", href: "#" },
    { name: "Contact", href: "#" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[9999] transition-colors duration-300 ${
        scrolled ? "bg-white shadow-md backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-8xl mx-9 py-6 flex justify-between items-center">
        <a
          href="#"
          className={`text-2xl font-bold transition-colors ${
            scrolled ? "text-pink-500" : "text-pink-500"
          }`}
        >
          Botak New System
        </a>

        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className={`text-lg transition-colors ${
                scrolled
                  ? "text-black hover:text-pink-600"
                  : "text-black hover:text-pink-400"
              }`}
            >
              {item.name}
            </a>
          ))}

          <button className="bg-pink-500 hover:bg-pink-700 text-white px-6 py-2 rounded-md transition-colors">
            Login
          </button>
        </div>

        <button
          className={`lg:hidden ${
            scrolled ? "text-red-600" : "text-black"
          }`}
          type="button"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
}
