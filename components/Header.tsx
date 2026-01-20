"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Inicio", href: "#" },
    { name: "Misión", href: "#mision" },
    { name: "Servicios", href: "#servicios" },
    { name: "Información", href: "#info" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
              <span className="text-slate-900 font-bold text-lg">MT</span>
            </div>
            <span className="text-white font-semibold text-lg hidden sm:block">
              Mejor Testealo
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-slate-300 hover:text-emerald-400 transition-colors duration-300 text-sm font-medium"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="#contacto"
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-900 px-5 py-2 rounded-full font-semibold text-sm hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              Doná ahora
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? "max-h-64 pb-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-3 pt-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-slate-300 hover:text-emerald-400 transition-colors duration-300 text-sm font-medium"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="#contacto"
              onClick={() => setIsMenuOpen(false)}
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-900 px-5 py-2 rounded-full font-semibold text-sm text-center hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 w-fit"
            >
              Doná ahora
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
