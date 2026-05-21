"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowDown, Sparkles, MousePointer2 } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";

const techPills = [
  "Next.js", "TypeScript", "React", "Node.js",
  "MongoDB", "PostgreSQL", "Tailwind CSS", "Prisma",
];

const stats = [
  { value: "6", label: "Projects Built" },
  { value: "3", label: "Skill Levels" },
  { value: "100%", label: "Open Source" },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-16 overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute -bottom-32 -right-20 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-fuchsia-600/10 rounded-full blur-[80px]"
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center max-w-4xl mx-auto w-full"
      >
        {/* Avatar */}
        <motion.div variants={item} className="flex justify-center mb-8">
          <div className="relative">
            <div className="animate-pulse-ring w-20 h-20 rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-500 p-0.5">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                <span className="text-2xl font-black text-gradient">HM</span>
              </div>
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-5 w-5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-5 w-5 bg-emerald-500 border-2 border-background items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-white" />
              </span>
            </span>
          </div>
        </motion.div>

        {/* Available badge */}
        <motion.div variants={item} className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 glass-card px-4 py-1.5 rounded-full text-xs font-medium text-violet-400 border border-violet-500/25">
            <Sparkles size={12} className="animate-pulse" />
            Available for freelance &amp; full-time work
            <Sparkles size={12} className="animate-pulse" />
          </span>
        </motion.div>

        {/* Name */}
        <motion.div variants={item}>
          <p className="text-sm font-medium text-muted-foreground/70 tracking-[0.25em] uppercase mb-3">
            Hello, I&apos;m
          </p>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none mb-2">
            <span
              className="animate-gradient-text bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(90deg, #a78bfa, #e879f9, #67e8f9, #a78bfa)",
                backgroundSize: "200% auto",
              }}
            >
              Hanif
            </span>
            <br />
            <span className="text-foreground">Memon</span>
          </h1>
        </motion.div>

        {/* Title with typewriter-style styling */}
        <motion.div variants={item} className="mt-4 mb-6">
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl glass-card border border-white/10">
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-red-400" />
              <span className="w-2 h-2 rounded-full bg-yellow-400" />
              <span className="w-2 h-2 rounded-full bg-green-400" />
            </div>
            <code className="text-sm md:text-base font-mono text-muted-foreground">
              <span className="text-violet-400">const</span>{" "}
              <span className="text-cyan-400">role</span>{" "}
              <span className="text-foreground/60">=</span>{" "}
              <span className="text-amber-400">&quot;Full Stack Web Developer&quot;</span>
            </code>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.p
          variants={item}
          className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8"
        >
          I craft modern, performant web applications end-to-end — from pixel-perfect UIs to
          scalable backend APIs. Explore my journey from beginner foundations to advanced
          AI-powered systems.
        </motion.p>

        {/* Tech pills */}
        <motion.div variants={item} className="flex flex-wrap justify-center gap-2 mb-10">
          {techPills.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full text-xs font-medium glass-card border border-white/10 text-muted-foreground hover:text-foreground hover:border-violet-500/40 transition-all duration-200 cursor-default"
            >
              {tech}
            </span>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-3 mb-14">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-600 bg-[size:200%] text-white font-semibold shadow-xl shadow-violet-500/30 hover:shadow-violet-500/50 hover:bg-[position:100%] transition-all duration-500 text-sm"
          >
            View My Projects
            <ArrowDown size={15} className="group-hover:translate-y-0.5 transition-transform duration-200" />
          </a>
          <a
            href="https://github.com/Hanif8193"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full glass-card font-semibold text-sm border border-white/10 hover:border-violet-500/40 hover:text-violet-300 transition-all duration-300"
          >
            <GithubIcon className="size-4" />
            GitHub Profile
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div variants={item} className="flex items-center justify-center gap-6 md:gap-12">
          {stats.map(({ value, label }, i) => (
            <div key={label} className="flex items-center gap-6 md:gap-12">
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-black text-gradient">{value}</p>
                <p className="text-xs text-muted-foreground/60 mt-0.5 tracking-wide">{label}</p>
              </div>
              {i < stats.length - 1 && (
                <div className="h-8 w-px bg-border/60" />
              )}
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/40"
      >
        <MousePointer2 size={14} />
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-muted-foreground/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-muted-foreground/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
