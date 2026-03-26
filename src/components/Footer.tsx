"use client";

import { motion } from "framer-motion";
import { Youtube, Instagram, Facebook, Mail } from "lucide-react";
import { navLinks } from "@/data";

const socials = [
  {
    name: "YouTube",
    icon: <Youtube size={18} />,
    href: "https://www.youtube.com/@theuntraveledroads",
  },
  {
    name: "Instagram",
    icon: <Instagram size={18} />,
    href: "https://www.instagram.com/theuntraveled",
  },
  {
    name: "Facebook",
    icon: <Facebook size={18} />,
    href: "https://www.facebook.com/theuntraveled",
  },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-forest-950 border-t border-teal-900/30">
      {/* Top glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(20,184,166,0.5), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Main footer content */}
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <button
              onClick={() => handleNavClick("#home")}
              className="flex items-center gap-2 group mb-4"
            >
              <div className="w-8 h-8 rounded-full border border-teal-400/60 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-teal-400" />
              </div>
              <span className="font-heading font-bold text-lg tracking-wider text-white group-hover:text-teal-300 transition-colors duration-300">
                THE UNTRAVELED
              </span>
            </button>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
              Wherever the road may lead, explore the unknown. Cinematic travel
              stories from places beyond the usual path.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.name}
                  className="w-10 h-10 rounded-full glass border border-teal-900/40 flex items-center justify-center text-gray-400 hover:text-teal-400 hover:border-teal-600/50 transition-all duration-300"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold text-xs tracking-widest uppercase mb-5">
              Navigation
            </h3>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-gray-400 hover:text-teal-300 text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-xs tracking-widest uppercase mb-5">
              Contact
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="mailto:hello@theuntraveled.com"
                  className="flex items-center gap-2 text-gray-400 hover:text-teal-300 text-sm transition-colors duration-300"
                >
                  <Mail size={14} />
                  hello@theuntraveled.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@theuntraveledroads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-teal-300 text-sm transition-colors duration-300"
                >
                  <Youtube size={14} />
                  YouTube Channel
                </a>
              </li>
              <li className="pt-2">
                <span className="text-xs text-gray-500 italic">
                  Open to collaborations &amp; partnerships
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-teal-900/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-xs">
            &copy; {new Date().getFullYear()} The Untraveled. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs italic">
            Wherever the road may lead, explore the unknown.
          </p>
        </div>
      </div>
    </footer>
  );
}
