"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Shop", href: "#shop" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Farms", href: "#farms" },
  { label: "Seasonal Picks", href: "#seasonal" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">🌿</span>
          <span className="text-xl font-bold text-[#3a7d44] tracking-tight group-hover:text-[#2d6235] transition-colors">
            FarmFresh
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-[#3a7d44] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="text-sm font-medium text-gray-600 hover:text-[#3a7d44] transition-colors px-3 py-1.5">
            Sign In
          </button>
          <a
            href="#shop"
            className="text-sm font-semibold bg-[#3a7d44] hover:bg-[#2d6235] text-white px-4 py-2 rounded-full transition-colors shadow-sm"
          >
            Shop Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-md text-gray-600 hover:text-[#3a7d44] hover:bg-gray-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-gray-700 hover:text-[#3a7d44] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <hr className="border-gray-100" />
          <a
            href="#shop"
            onClick={() => setMenuOpen(false)}
            className="text-center text-sm font-semibold bg-[#3a7d44] hover:bg-[#2d6235] text-white px-4 py-2 rounded-full transition-colors"
          >
            Shop Now
          </a>
        </div>
      )}
    </header>
  );
}

