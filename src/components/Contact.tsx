"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Youtube, Instagram, Facebook, Send, Mail } from "lucide-react";

const socials = [
  {
    name: "YouTube",
    icon: <Youtube size={20} />,
    href: "https://www.youtube.com/@theuntraveledroads",
    label: "@theuntraveledroads",
  },
  {
    name: "Instagram",
    icon: <Instagram size={20} />,
    href: "https://www.instagram.com/theuntraveled",
    label: "@theuntraveled",
  },
  {
    name: "Facebook",
    icon: <Facebook size={20} />,
    href: "https://www.facebook.com/theuntraveled",
    label: "The Untraveled",
  },
];

const collabTypes = [
  "Brand Sponsorships",
  "Travel Partnerships",
  "Tourism Collaborations",
  "Media Inquiries",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would send the form data to a backend or email service
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  const inputClass =
    "w-full px-4 py-3.5 rounded-xl glass border border-teal-900/40 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-teal-500/60 focus:ring-1 focus:ring-teal-500/30 transition-all duration-300 bg-transparent";

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-forest-950">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(20,184,166,0.3), transparent)",
        }}
      />
      <div
        className="absolute top-1/2 right-0 w-96 h-96 -translate-y-1/2 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(20,184,166,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-teal-400 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
            Collaboration &amp; Contact
          </p>
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-white leading-tight mb-4">
            Let&apos;s Create Something
            <br />
            <span className="text-gradient">Meaningful Together</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Whether you&apos;re a brand, tourism board, or fellow creator — I&apos;m always
            open to purposeful collaborations that tell real stories.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass border border-teal-900/30 rounded-3xl p-8"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-teal-600/20 border border-teal-500/40 flex items-center justify-center mb-4 teal-glow">
                  <Send size={24} className="text-teal-400" />
                </div>
                <h3 className="font-heading font-bold text-xl text-white mb-2">
                  Message Sent!
                </h3>
                <p className="text-gray-400 text-sm">
                  I&apos;ll get back to you soon. Thanks for reaching out.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold text-gray-400 mb-1.5 tracking-wide uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((f) => ({ ...f, name: e.target.value }))
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-gray-400 mb-1.5 tracking-wide uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((f) => ({ ...f, email: e.target.value }))
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-gray-400 mb-1.5 tracking-wide uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    placeholder="Tell me about your project or collaboration idea..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((f) => ({ ...f, message: e.target.value }))
                    }
                    className={`${inputClass} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm transition-all duration-300 teal-glow teal-glow-hover"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>

          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-8"
          >
            {/* Email */}
            <div>
              <p className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">
                Email
              </p>
              <a
                href="mailto:hello@theuntraveled.com"
                className="flex items-center gap-3 text-white hover:text-teal-300 transition-colors duration-300 text-sm font-medium"
              >
                <div className="w-10 h-10 rounded-xl glass border border-teal-900/40 flex items-center justify-center">
                  <Mail size={16} className="text-teal-400" />
                </div>
                hello@theuntraveled.com
              </a>
            </div>

            {/* Collab types */}
            <div>
              <p className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">
                Open To
              </p>
              <ul className="flex flex-wrap gap-2">
                {collabTypes.map((type) => (
                  <li
                    key={type}
                    className="px-3 py-1.5 rounded-full glass border border-teal-900/40 text-xs text-teal-300 font-medium"
                  >
                    {type}
                  </li>
                ))}
              </ul>
            </div>

            {/* Social links */}
            <div>
              <p className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-4">
                Follow the Journey
              </p>
              <div className="flex flex-col gap-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 glass border border-teal-900/30 rounded-xl hover:border-teal-600/50 hover:bg-teal-600/5 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-600/20 border border-teal-500/30 flex items-center justify-center text-teal-400 group-hover:bg-teal-600/30 transition-colors duration-300">
                      {social.icon}
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold group-hover:text-teal-300 transition-colors duration-300">
                        {social.name}
                      </p>
                      <p className="text-gray-500 text-xs">{social.label}</p>
                    </div>
                    <span className="ml-auto text-gray-600 group-hover:text-teal-400 transition-colors duration-300">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
