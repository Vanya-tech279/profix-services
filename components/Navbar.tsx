"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-gray-200 shadow-sm w-full">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 md:px-10 py-4">

        {/* LOGO */}
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-blue-900 tracking-tight">
          ProFix Services
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 items-center">

          <a
            href="#services"
            className="text-gray-700 hover:text-blue-700 font-medium transition"
          >
            Services
          </a>

          <a
            href="#testimonials"
            className="text-gray-700 hover:text-blue-700 font-medium transition"
          >
            Testimonials
          </a>

          <a
            href="#contact"
            className="text-gray-700 hover:text-blue-700 font-medium transition"
          >
            Contact
          </a>

          <Link
            href="/admin"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition shadow-md hover:shadow-lg"
          >
            Admin
          </Link>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="w-6 h-0.5 bg-blue-900 rounded"></span>
          <span className="w-6 h-0.5 bg-blue-900 rounded"></span>
          <span className="w-6 h-0.5 bg-blue-900 rounded"></span>
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-5 py-5 flex flex-col gap-5 shadow-lg">

          <a
            href="#services"
            onClick={() => setMenuOpen(false)}
            className="text-gray-700 hover:text-blue-700 font-medium text-base"
          >
            Services
          </a>

          <a
            href="#testimonials"
            onClick={() => setMenuOpen(false)}
            className="text-gray-700 hover:text-blue-700 font-medium text-base"
          >
            Testimonials
          </a>

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="text-gray-700 hover:text-blue-700 font-medium text-base"
          >
            Contact
          </a>

          <Link
            href="/admin"
            onClick={() => setMenuOpen(false)}
            className="bg-blue-600 text-white px-5 py-3 rounded-full text-center hover:bg-blue-700 transition"
          >
            Admin
          </Link>
        </div>
      )}
    </nav>
  );
}