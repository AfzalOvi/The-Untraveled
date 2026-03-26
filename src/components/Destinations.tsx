"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Play, MapPin } from "lucide-react";
import { destinations, type Destination } from "@/data";

const categories = ["All", "Middle East", "Asia", "Africa", "Special Journeys"] as const;
type Category = (typeof categories)[number];

function DestinationCard({
  dest,
  index,
  featured,
}: {
  dest: Destination;
  index: number;
  featured?: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
        featured ? "md:row-span-2" : ""
      }`}
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 88%, 94% 100%, 0 100%)",
      }}
    >
      {/* Image */}
      <div
        className={`relative w-full overflow-hidden ${
          featured ? "h-[520px]" : "h-64"
        }`}
      >
        <Image
          src={dest.image}
          alt={dest.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

        {/* Teal glow on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "radial-gradient(ellipse at 50% 100%, rgba(20,184,166,0.2) 0%, transparent 70%)",
          }}
        />

        {/* Category badge */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-teal-600/80 backdrop-blur-sm text-xs font-semibold text-white tracking-wide">
          {dest.category}
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-1.5 text-teal-400 text-xs font-medium mb-2">
            <MapPin size={12} />
            {dest.region}
          </div>
          <h3
            className={`font-heading font-bold text-white mb-2 leading-tight ${
              featured ? "text-3xl" : "text-xl"
            }`}
          >
            {dest.title}
          </h3>
          <p
            className={`text-gray-300 leading-relaxed mb-4 ${
              featured ? "text-sm" : "text-xs line-clamp-2"
            }`}
          >
            {dest.hook}
          </p>

          <a
            href="https://www.youtube.com/@theuntraveledroads"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-600/90 hover:bg-teal-500 text-white text-xs font-semibold transition-all duration-300 group-hover:shadow-lg group-hover:shadow-teal-500/30"
            onClick={(e) => e.stopPropagation()}
          >
            <Play size={11} fill="white" />
            Watch Vlog
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Destinations() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? destinations
      : destinations.filter((d) => d.category === activeCategory);

  return (
    <section id="destinations" className="relative py-24 lg:py-32 bg-forest-950">
      {/* Subtle background accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(20,184,166,0.4), transparent)",
        }}
      />
      <div
        className="absolute top-40 right-0 w-96 h-96 rounded-full pointer-events-none"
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
          className="mb-12"
        >
          <p className="text-teal-400 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
            Featured Destinations
          </p>
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-white leading-tight mb-4">
            Places Beyond the
            <br />
            <span className="text-gradient">Usual Path</span>
          </h2>
          <p className="text-gray-400 max-w-xl text-sm leading-relaxed">
            Every destination holds a story most travelers never find. These are
            the places I&apos;ve lived inside, one frame at a time.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-teal-600 text-white teal-glow"
                  : "glass border border-teal-900/50 text-gray-400 hover:text-teal-300 hover:border-teal-700/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Destination Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
            style={{ gridAutoRows: "auto" }}
          >
            {filtered.map((dest, i) => (
              <div
                key={dest.id}
                className={
                  dest.featured && filtered.indexOf(dest) === 0
                    ? "md:col-span-1 md:row-span-2"
                    : ""
                }
              >
                <DestinationCard
                  dest={dest}
                  index={i}
                  featured={dest.featured && filtered.indexOf(dest) === 0}
                />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
