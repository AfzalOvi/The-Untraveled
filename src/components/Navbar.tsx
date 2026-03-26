"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Youtube } from "lucide-react";
import { navLinks } from "@/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass-dark shadow-lg shadow-black/40"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNavClick("#home")}
              className="flex items-center gap-2 group"
            >
              <div className="w-8 h-8 rounded-full border border-teal-400/60 flex items-center justify-center group-hover:border-teal-400 transition-colors duration-300">
                <div className="w-3 h-3 rounded-full bg-teal-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="font-heading font-bold text-lg lg:text-xl tracking-wider text-white group-hover:text-teal-300 transition-colors duration-300">
                THE UNTRAVELED
              </span>
            </button>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm font-medium text-gray-300 hover:text-teal-300 transition-colors duration-300 relative group"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-teal-400 group-hover:w-full transition-all duration-300" />
                  </button>
                </li>
              ))}
            </ul>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.youtube.com/@theuntraveledroads"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 transition-colors duration-300 teal-glow-hover"
              >
                <Youtube size={15} />
                Subscribe
              </a>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="lg:hidden p-2 text-gray-300 hover:text-teal-300 transition-colors duration-300"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-16 z-40 glass-dark border-t border-teal-900/40 lg:hidden"
          >
            <nav className="max-w-7xl mx-auto px-5 py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-base font-medium text-gray-200 hover:text-teal-300 py-3 border-b border-teal-900/30 last:border-0 transition-colors duration-200"
                >
                  {link.label}
                </motion.button>
              ))}
              <a
                href="https://www.youtube.com/@theuntraveledroads"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 transition-colors duration-300"
              >
                <Youtube size={16} />
                Subscribe on YouTube
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
