"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkBase =
    "px-3 py-1 rounded-full transition-all duration-200 whitespace-nowrap";

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Work", href: "/work" },
    { name: "Expertise", href: "/expertise" },
    { name: "Thinking", href: "/thinking" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <div className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 w-full px-4 sm:px-0 sm:w-auto">
      
      {/* Desktop Navbar */}
      <div className="hidden md:flex bg-white/70 backdrop-blur-md rounded-[22px] h-11 px-3 py-1.5 shadow-lg gap-2 text-[15px] font-semibold">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.name}
              href={link.href}
              className={`${linkBase} ${
                isActive
                  ? "bg-black text-[#90F188]"
                  : "text-black hover:bg-[#E3E3E3]"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </div>

      {/* Mobile Navbar */}
      <div className="md:hidden flex justify-end">
        <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-3">
          
          {/* Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col justify-center items-center gap-1 w-8 h-8"
          >
            <span
              className={`block h-[2px] w-6 bg-black transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[6px]" : ""
              }`}
            ></span>

            <span
              className={`block h-[2px] w-6 bg-black transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            ></span>

            <span
              className={`block h-[2px] w-6 bg-black transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[6px]" : ""
              }`}
            ></span>
          </button>

          {/* Mobile Menu */}
          <div
            className={`overflow-hidden transition-all duration-300 ${
              menuOpen ? "max-h-96 mt-4" : "max-h-0"
            }`}
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`${linkBase} text-center ${
                      isActive
                        ? "bg-black text-[#90F188]"
                        : "text-black hover:bg-[#E3E3E3]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}