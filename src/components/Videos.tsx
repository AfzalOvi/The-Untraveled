"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Play, Youtube, Clock } from "lucide-react";
import { videos } from "@/data";

const labelColors: Record<string, string> = {
  "Cinematic Journey": "bg-teal-600/80",
  "Special Journey": "bg-emerald-600/80",
  "Hidden Places": "bg-cyan-600/80",
  "Travel Stories": "bg-teal-700/80",
  "Latest Vlogs": "bg-teal-500/80",
};

function VideoCard({
  video,
  index,
}: {
  video: (typeof videos)[0];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group glass border border-teal-900/30 rounded-2xl overflow-hidden hover:border-teal-700/50 transition-all duration-300 teal-glow-hover"
    >
      {/* Thumbnail */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-forest-950/40 group-hover:bg-forest-950/20 transition-colors duration-300" />

        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-teal-600/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 shadow-lg shadow-teal-500/40">
            <Play size={18} fill="white" className="text-white ml-1" />
          </div>
        </div>

        {/* Label badge */}
        <div
          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full backdrop-blur-sm text-xs font-semibold text-white ${
            labelColors[video.label] ?? "bg-teal-600/80"
          }`}
        >
          {video.label}
        </div>

        {/* Duration */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-md bg-black/60 text-white text-xs font-medium">
          <Clock size={10} />
          {video.duration}
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-heading font-semibold text-white text-base leading-snug mb-2 group-hover:text-teal-300 transition-colors duration-300 line-clamp-2">
          {video.title}
        </h3>
        <p className="text-gray-400 text-xs leading-relaxed mb-4 line-clamp-2">
          {video.description}
        </p>
        <a
          href={video.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold text-teal-400 hover:text-teal-300 transition-colors duration-300 group/link"
        >
          <Youtube size={14} />
          Watch on YouTube
          <span className="opacity-0 group-hover/link:opacity-100 transition-opacity duration-300">→</span>
        </a>
      </div>
    </motion.article>
  );
}

export default function Videos() {
  const featuredVideo = videos.find((v) => v.featured)!;
  const gridVideos = videos.filter((v) => !v.featured);

  return (
    <section id="videos" className="relative py-24 lg:py-32 bg-forest-950">
      {/* Background accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(20,184,166,0.3), transparent)",
        }}
      />
      <div
        className="absolute bottom-40 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(20,184,166,0.05) 0%, transparent 70%)",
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
            YouTube Portfolio
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-heading font-bold text-4xl lg:text-5xl text-white leading-tight">
              Cinematic
              <br />
              <span className="text-gradient">Travel Stories</span>
            </h2>
            <a
              href="https://www.youtube.com/@theuntraveledroads"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-teal-700/40 text-sm font-semibold text-teal-300 hover:bg-teal-600 hover:text-white hover:border-teal-600 transition-all duration-300"
            >
              <Youtube size={16} />
              View All Videos
            </a>
          </div>
        </motion.div>

        {/* Featured Video */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="group relative rounded-3xl overflow-hidden mb-10 cursor-pointer"
        >
          <a
            href={featuredVideo.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <div className="relative h-72 sm:h-96 lg:h-[480px]">
              <Image
                src={featuredVideo.thumbnail}
                alt={featuredVideo.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 80vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-transparent" />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 80%, rgba(20,184,166,0.15) 0%, transparent 60%)",
                }}
              />
            </div>

            {/* Featured tag */}
            <div className="absolute top-5 left-5 px-3 py-1 rounded-full bg-teal-600/90 backdrop-blur-sm text-xs font-bold text-white tracking-wide uppercase">
              Featured Vlog
            </div>

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-teal-600/80 backdrop-blur-sm border-2 border-white/20 flex items-center justify-center shadow-2xl shadow-teal-500/30 group-hover:scale-110 group-hover:bg-teal-500/90 transition-all duration-300">
                <Play size={28} fill="white" className="text-white ml-2" />
              </div>
            </div>

            {/* Content overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
              <div
                className={`inline-block px-2.5 py-1 rounded-full backdrop-blur-sm text-xs font-semibold text-white mb-3 ${
                  labelColors[featuredVideo.label] ?? "bg-teal-600/80"
                }`}
              >
                {featuredVideo.label}
              </div>
              <h3 className="font-heading font-bold text-2xl lg:text-3xl text-white mb-2 leading-tight">
                {featuredVideo.title}
              </h3>
              <p className="text-gray-300 text-sm max-w-2xl leading-relaxed mb-3">
                {featuredVideo.description}
              </p>
              <div className="flex items-center gap-3 text-teal-400 text-sm font-medium">
                <span className="flex items-center gap-1">
                  <Clock size={13} />
                  {featuredVideo.duration}
                </span>
                <span className="w-1 h-1 rounded-full bg-teal-600" />
                <span className="group-hover:text-teal-300 transition-colors">
                  Watch on YouTube →
                </span>
              </div>
            </div>
          </a>
        </motion.div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {gridVideos.map((video, i) => (
            <VideoCard key={video.id} video={video} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
