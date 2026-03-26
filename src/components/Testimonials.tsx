"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";
import { testimonials } from "@/data";

export default function Testimonials() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=70&auto=format&fit=crop"
          alt="Misty forest background"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-forest-950/85 backdrop-blur-sm" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(20,184,166,0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Top/bottom accent lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px z-10"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(20,184,166,0.4), transparent)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px z-10"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(20,184,166,0.4), transparent)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-teal-400 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
            Community Voices
          </p>
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-white leading-tight">
            What <span className="text-gradient">Viewers Say</span>
          </h2>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="glass border border-teal-800/30 rounded-2xl p-7 hover:border-teal-600/40 transition-all duration-300 teal-glow-hover group"
            >
              {/* Quote icon */}
              <div className="mb-5">
                <Quote
                  size={32}
                  className="text-teal-500/60 group-hover:text-teal-400/80 transition-colors duration-300"
                  fill="currentColor"
                />
              </div>

              {/* Quote text */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-teal-900/40">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-teal-500/30 flex-shrink-0">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <p className="font-semibold text-teal-300 text-sm">
                    {t.name}
                  </p>
                  <p className="text-gray-500 text-xs">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
