"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Video, Film, Users } from "lucide-react";
import { stats } from "@/data";

const iconMap: Record<string, React.ReactNode> = {
  MapPin: <MapPin size={20} className="text-teal-400" />,
  Video: <Video size={20} className="text-teal-400" />,
  Film: <Film size={20} className="text-teal-400" />,
  Users: <Users size={20} className="text-teal-400" />,
};

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-forest-950 overflow-hidden">
      {/* Accent lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(20,184,166,0.3), transparent)",
        }}
      />
      <div
        className="absolute top-20 left-1/2 w-[600px] h-[600px] -translate-x-1/2 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(20,184,166,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left – Image column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0">
              <Image
                src="https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=800&q=80&auto=format&fit=crop"
                alt="The Untraveled – Travel vlogger with camera in landscape"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 90vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />

              {/* Teal border glow */}
              <div
                className="absolute inset-0 rounded-3xl"
                style={{
                  boxShadow: "inset 0 0 0 1px rgba(20,184,166,0.25)",
                }}
              />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-4 sm:right-6 lg:-right-8 glass border border-teal-500/30 rounded-2xl p-4 teal-glow"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-600/30 border border-teal-500/40 flex items-center justify-center">
                  <Video size={18} className="text-teal-400" />
                </div>
                <div>
                  <p className="text-white font-bold text-xl leading-none">50+</p>
                  <p className="text-gray-400 text-xs mt-0.5">Vlogs Published</p>
                </div>
              </div>
            </motion.div>

            {/* Second floating badge */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2,
              }}
              className="absolute -top-4 -left-4 sm:left-0 lg:-left-8 glass border border-teal-500/30 rounded-2xl p-4 teal-glow"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-600/30 border border-teal-500/40 flex items-center justify-center">
                  <MapPin size={18} className="text-teal-400" />
                </div>
                <div>
                  <p className="text-white font-bold text-xl leading-none">15+</p>
                  <p className="text-gray-400 text-xs mt-0.5">Destinations</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right – Text column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <p className="text-teal-400 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
              About Me
            </p>
            <h2 className="font-heading font-bold text-4xl lg:text-5xl text-white leading-tight mb-6">
              The Story Behind
              <br />
              <span className="text-gradient">The Untraveled</span>
            </h2>

            <p className="text-gray-300 text-base leading-relaxed mb-6">
              I am the creator behind The Untraveled, a travel vlogger passionate
              about discovering places beyond the obvious. My journey is not just
              about visiting destinations — it is about capturing emotions,
              cultures, hidden paths, and real experiences through cinematic
              storytelling.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-10">
              From city streets to mountains, historic landmarks to quiet escapes,
              I create videos that invite people to see the world differently.
              Through every vlog, I want my audience to feel the journey, not just
              watch it.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="glass border border-teal-900/40 rounded-xl p-4 hover:border-teal-700/50 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-2 mb-2">
                    {iconMap[stat.icon]}
                  </div>
                  <p className="font-heading font-bold text-2xl text-white mb-0.5 group-hover:text-teal-300 transition-colors duration-300">
                    {stat.value}
                  </p>
                  <p className="text-gray-400 text-xs">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
