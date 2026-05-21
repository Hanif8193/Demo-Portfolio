"use client";

import { motion } from "framer-motion";
import { Mail, Code2, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";

const socials = [
  {
    icon: GithubIcon,
    label: "GitHub",
    href: "https://github.com/Hanif8193",
    color: "hover:text-white hover:border-white/30 hover:bg-white/8",
    isExternal: true,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hanif-memon-821b602b4/",
    color: "hover:text-sky-400 hover:border-sky-500/40 hover:bg-sky-500/8",
    isExternal: true,
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:hanifdostmuhammad8193@gmail.com",
    color: "hover:text-violet-400 hover:border-violet-500/40 hover:bg-violet-500/8",
    isExternal: false,
  },
];

export function Footer() {
  return (
    <footer className="relative px-4 pt-16 pb-10">
      {/* Top border gradient */}
      <div className="max-w-6xl mx-auto">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent mb-16" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="flex flex-col items-center gap-10"
        >
          {/* CTA block */}
          <div className="text-center max-w-lg">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-lg shadow-violet-500/25 mb-5">
              <Code2 size={22} className="text-white" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Let&apos;s build something{" "}
              <span className="text-gradient">together</span>
            </h3>
            <p className="text-sm text-muted-foreground/70">
              Open to new opportunities, collaborations, and interesting projects.
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3 flex-wrap justify-center">
            {socials.map(({ icon: Icon, label, href, color, isExternal }) => (
              <a
                key={label}
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={label}
                className={`group flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-muted-foreground border border-white/[0.08] bg-white/[0.03] transition-all duration-250 ${color}`}
              >
                <Icon className="size-4" />
                {label}
                <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-100 -translate-y-0.5 translate-x-0.5 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-200" />
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-border/50" />

          {/* Bottom row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 w-full text-xs text-muted-foreground/50">
            <p>© {new Date().getFullYear()} Hanif Memon. All rights reserved.</p>
            <p>Built with Next.js · Tailwind CSS · Framer Motion</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
