"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Code2, Mail } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GithubIcon } from "@/components/icons/BrandIcons";

export function Navbar() {
  const { scrollY } = useScroll();
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 px-4 pt-4"
    >
      <motion.nav
        style={{ borderColor: `oklch(1 0 0 / calc(${borderOpacity} * 7%))` }}
        className="max-w-6xl mx-auto glass-nav rounded-2xl px-5 py-3 flex items-center justify-between"
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 shadow-lg shadow-violet-500/25 group-hover:shadow-violet-500/40 transition-shadow duration-300">
            <Code2 size={16} className="text-white" />
          </div>
          <span className="font-bold text-sm tracking-tight">
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Hanif
            </span>
            <span className="text-foreground/70 font-medium"> Memon</span>
          </span>
        </a>

        {/* Links */}
        <div className="hidden sm:flex items-center gap-1">
          <a
            href="#projects"
            className="px-3 py-1.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-200"
          >
            Projects
          </a>
          <a
            href="https://github.com/Hanif8193"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-200 flex items-center gap-1.5"
          >
            <GithubIcon className="size-3.5" />
            GitHub
          </a>
          <a
            href="mailto:hanifdostmuhammad8193@gmail.com"
            className="ml-2 px-4 py-1.5 rounded-lg text-sm font-medium bg-gradient-to-r from-violet-600 to-violet-500 text-white shadow-md shadow-violet-500/20 hover:shadow-violet-500/35 hover:brightness-110 transition-all duration-200 flex items-center gap-1.5"
          >
            <Mail size={13} />
            Hire Me
          </a>
        </div>

        <div className="flex items-center gap-2">
          <div className="sm:hidden">
            <a
              href="mailto:hanifdostmuhammad8193@gmail.com"
              className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gradient-to-r from-violet-600 to-violet-500 text-white"
            >
              Hire Me
            </a>
          </div>
          <ThemeToggle />
        </div>
      </motion.nav>
    </motion.header>
  );
}
