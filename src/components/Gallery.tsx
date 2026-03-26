"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { galleryItems } from "@/data";

function GalleryItem({
  item,
  index,
}: {
  item: (typeof galleryItems)[0];
  index: number;
}) {
  const heightClass =
    item.span === "tall" ? "row-span-2" : "row-span-1";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className={`group relative overflow-hidden rounded-2xl cursor-pointer ${heightClass}`}
      style={{ minHeight: item.span === "tall" ? "420px" : "200px" }}
    >
      <Image
        src={item.image}
        alt={item.destination}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />

      {/* Default overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-forest-950/0 group-hover:bg-forest-950/60 transition-all duration-500" />

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(ellipse at 50% 80%, rgba(20,184,166,0.25) 0%, transparent 60%)",
        }}
      />

      {/* Caption – visible on hover */}
      <div className="absolute inset-0 flex flex-col justify-end p-5 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
        <div className="glass border border-teal-500/20 rounded-xl p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-teal-400 text-xs font-bold tracking-wide uppercase">
              {item.destination}
            </span>
            <span className="text-teal-300/60 text-xs italic">{item.mood}</span>
          </div>
          <p className="text-white/90 text-xs leading-relaxed italic">
            &ldquo;{item.phrase}&rdquo;
          </p>
        </div>
      </div>

      {/* Default bottom label */}
      <div className="absolute bottom-4 left-4 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
        <span className="text-white/70 text-xs font-medium tracking-wide">
          {item.destination}
        </span>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-24 lg:py-32 bg-forest-950">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(20,184,166,0.3), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="text-teal-400 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
              Travel Gallery
            </p>
            <h2 className="font-heading font-bold text-4xl lg:text-5xl text-white leading-tight">
              Frames from
              <br />
              <span className="text-gradient">the Journey</span>
            </h2>
          </div>
          <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
            Every photograph is a moment captured before it disappears forever.
            Hover to read its story.
          </p>
        </motion.div>

        {/* Gallery grid – CSS grid with row-span */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          style={{ gridAutoRows: "200px" }}
        >
          {galleryItems.map((item, i) => (
            <GalleryItem key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
