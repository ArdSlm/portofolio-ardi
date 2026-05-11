"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, Download, Mail, Layers } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 -right-32 w-96 h-96 rounded-full bg-amber-400/10 dark:bg-amber-500/5 blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-80 h-80 rounded-full bg-orange-400/10 dark:bg-orange-500/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-300/5 dark:bg-amber-600/5 blur-3xl" />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(circle, #f59e0b 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800/60 text-green-700 dark:text-green-400 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Open to Opportunities
              </span>
            </motion.div>

            {/* Greeting + Name */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">
                Halo, perkenalkan 👋
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-[1.05]">
                Saya{" "}
                <span className="relative">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">
                    Ardi
                  </span>
                  <motion.span
                    className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                  />
                </span>
                <span className="text-amber-500">.</span>
              </h1>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-2"
            >
              <p className="text-xl sm:text-2xl text-gray-700 dark:text-gray-300 font-medium">
                {personalInfo.title}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-base italic">
                {personalInfo.tagline}
              </p>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed max-w-xl"
            >
              {personalInfo.shortBio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <button
                onClick={() => scrollTo("#projects")}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition-all hover:shadow-lg hover:shadow-amber-500/25 active:scale-95"
              >
                <Layers size={16} />
                Lihat Project
              </button>
              <button
                onClick={() => scrollTo("#contact")}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold text-sm hover:border-amber-400 dark:hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 transition-all"
              >
                <Mail size={16} />
                Hubungi Saya
              </button>
              <a
                href="/CV_ARDI_SALIM.pdf"
                download
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold text-sm transition-all"
              >
                <Download size={16} />
                Download CV
              </a>
            </motion.div>
          </div>

          {/* Right Card — Premium Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35, type: "spring", stiffness: 80 }}
            className="lg:col-span-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Ambient glow layers */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-amber-500/20 via-cyan-500/10 to-blue-600/20 blur-2xl -z-10 animate-pulse" style={{ animationDuration: "3s" }} />
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-amber-400/10 to-blue-500/10 blur-md -z-10" />

              {/* Floating chip — Location */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-5 -right-5 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0f172a]/80 backdrop-blur-md border border-white/10 shadow-lg"
              >
                <span className="text-[10px] text-slate-400">Saat ini di</span>
                <span className="text-[11px] font-semibold text-white">Semarang 📍</span>
              </motion.div>

              {/* Floating chip — Status */}
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute -bottom-5 -left-5 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0f172a]/80 backdrop-blur-md border border-white/10 shadow-lg"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[11px] font-semibold text-white">Semester 6</span>
              </motion.div>

              {/* === MAIN PROFILE CARD === */}
              <motion.div
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="relative w-72 sm:w-80 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
                style={{
                  background: "linear-gradient(145deg, #0f1f3d 0%, #0d1b2e 50%, #091526 100%)",
                  boxShadow: "0 25px 60px -12px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06)",
                }}
              >
                {/* Dotted background pattern */}
                <div
                  className="absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage: "radial-gradient(circle, #94a3b8 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />

                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-60" />

                <div className="relative z-10 flex flex-col items-center gap-4 p-7 pt-8">
                  {/* Avatar with gradient ring */}
                  <div className="relative">
                    {/* Outer glow ring */}
                    <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-amber-400 via-orange-400 to-cyan-400 blur-sm opacity-70 animate-spin" style={{ animationDuration: "6s" }} />
                    {/* Gradient ring */}
                    <div className="relative w-24 h-24 rounded-full p-[3px] bg-gradient-to-br from-amber-400 via-orange-400 to-cyan-500 shadow-lg shadow-amber-500/30">
                      <div className="w-full h-full rounded-full overflow-hidden bg-slate-900">
                        <Image
                          src="/profile.jpg"
                          alt="Ardi Salim"
                          width={96}
                          height={96}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    {/* Online dot */}
                    <span className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-green-400 border-2 border-[#0f1f3d] shadow-md shadow-green-400/40" />
                  </div>

                  {/* Name & Role */}
                  <div className="text-center space-y-1">
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {personalInfo.name}
                    </h3>
                    <p className="text-amber-400 text-xs font-semibold tracking-wider uppercase">
                      Automation Engineering Student
                    </p>
                    <p className="text-slate-400 text-[11px] leading-relaxed max-w-[220px] mx-auto">
                      Building IoT, embedded systems, and automation projects
                    </p>
                    <div className="flex items-center justify-center gap-1.5 pt-0.5">
                      <svg className="w-3 h-3 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                        <circle cx="12" cy="9" r="2.5"/>
                      </svg>
                      <span className="text-slate-500 text-[10px]">{personalInfo.university}</span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                  {/* Skill Badges */}
                  <div className="flex flex-wrap gap-1.5 justify-center">
                    {[
                      { label: "ESP32", color: "from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-300" },
                      { label: "IoT", color: "from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-300" },
                      { label: "PCB Design", color: "from-purple-500/20 to-violet-500/20 border-purple-500/30 text-purple-300" },
                      { label: "C/C++", color: "from-orange-500/20 to-amber-500/20 border-orange-500/30 text-orange-300" },
                      { label: "Embedded System", color: "from-cyan-500/20 to-teal-500/20 border-cyan-500/30 text-cyan-300" },
                    ].map((badge) => (
                      <motion.span
                        key={badge.label}
                        whileHover={{ scale: 1.08, y: -1 }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg bg-gradient-to-br ${badge.color} border backdrop-blur-sm cursor-default select-none`}
                      >
                        {badge.label}
                      </motion.span>
                    ))}
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                  {/* CTA Buttons */}
                  <div className="flex gap-2 w-full">
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        const el = document.querySelector("#projects");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-orange-500 shadow-md shadow-amber-500/30 hover:shadow-amber-500/50 transition-shadow"
                    >
                      <Layers size={13} />
                      View Projects
                    </motion.button>
                    <motion.a
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      href="/CV_ARDI_SALIM.pdf"
                      download
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-slate-300 border border-white/10 bg-white/5 hover:bg-white/10 hover:text-white hover:border-white/20 transition-all"
                    >
                      <Download size={13} />
                      Download CV
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          onClick={() => scrollTo("#about")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 dark:text-gray-600 hover:text-amber-500 transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={16} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
