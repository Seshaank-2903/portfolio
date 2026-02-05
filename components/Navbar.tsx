'use client';

import { useState } from "react";
import Link from "next/link";
import { Inter, Playfair_Display } from "next/font/google";

// Fonts match your Hero theme
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export default function NavbarFloating() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Work", href: "#work" },
    { name: "About", href: "#about" },
    { name: "Resume", href: "/resume.pdf" },
  ];

  return (
    <nav className={`${inter.variable} ${playfair.variable} fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl font-sans`}>
      
      {/* The "Island" Container 
        - Fixed styling (no scroll changes)
        - rounded-2xl matches the sharp/bento aesthetic better than a full pill
      */}
      <div className="bg-white/90 backdrop-blur-xl border border-gray-200/60 shadow-xl shadow-gray-200/20 px-6 py-4 rounded-2xl flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="z-50">
          <span className="font-[family-name:var(--font-playfair)] text-xl font-bold italic text-gray-900">
            Seshank
            <span className="text-orange-600 not-italic">.</span>
          </span>
        </Link>

        {/* DESKTOP LINKS (Hidden on mobile, visible on medium screens) */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-gray-900 hover:underline decoration-orange-500 decoration-2 underline-offset-4 transition-all"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA BUTTON (Desktop) */}
        <div className="hidden md:block">
            <Link href="#contact" className="px-5 py-2 bg-gray-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-orange-600 transition-colors rounded-lg">
                Contact
            </Link>
        </div>

        {/* MOBILE TOGGLE (Visible only on small screens) */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-900 z-50"
        >
          {isOpen ? (
            // Close (X) Icon
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          ) : (
            // Hamburger Icon
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
          )}
        </button>
      </div>

      {/* MOBILE MENU DROPDOWN (Detached floating box) */}
      {isOpen && (
        <div className="absolute top-full mt-2 left-0 w-full bg-white border border-gray-200 rounded-2xl shadow-2xl p-4 flex flex-col gap-2 md:hidden animate-in fade-in slide-in-from-top-2 duration-200">
           {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="#contact" 
              onClick={() => setIsOpen(false)}
              className="mt-2 w-full block text-center py-3 bg-gray-900 text-white text-sm font-bold rounded-xl hover:bg-orange-600"
            >
                Contact Me
            </Link>
        </div>
      )}

    </nav>
  );
}