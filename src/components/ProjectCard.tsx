"use client";

import { motion } from "framer-motion";
import { CheckCircle, Clock, Circle, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GithubIcon, YoutubeIcon } from "@/components/icons/BrandIcons";
import type { Project, ProjectStatus } from "@/data/projects";

const statusConfig: Record<ProjectStatus, { icon: typeof CheckCircle; label: string; className: string }> = {
  Completed: {
    icon: CheckCircle,
    label: "Completed",
    className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
  },
  "In Progress": {
    icon: Clock,
    label: "In Progress",
    className: "bg-amber-500/10 text-amber-400 border-amber-500/25",
  },
  Planned: {
    icon: Circle,
    label: "Planned",
    className: "bg-sky-500/10 text-sky-400 border-sky-500/25",
  },
};

type Props = {
  project: Project;
  index: number;
  accentGradient: string;
  glowColor: string;
};

export function ProjectCard({ project, index, accentGradient, glowColor }: Props) {
  const status = statusConfig[project.status];
  const StatusIcon = status.icon;
  const num = String(project.id).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: "easeOut" }}
      whileHover={{
        y: -8,
        boxShadow: `0 24px 64px -16px ${glowColor}`,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      className="group relative rounded-2xl overflow-hidden flex flex-col h-full"
      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
    >
      {/* Accent top strip */}
      <div className={`h-0.5 w-full bg-gradient-to-r ${accentGradient} opacity-70`} />

      {/* Hover gradient overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${glowColor.replace("0.35", "0.04")}, transparent 70%)`,
        }}
      />

      <div className="relative p-6 flex flex-col gap-4 flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            {/* Project number */}
            <span
              className={`text-xs font-black font-mono mt-0.5 bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
            >
              #{num}
            </span>
            <h3 className="text-base font-bold text-foreground/90 group-hover:text-foreground leading-snug transition-colors duration-200">
              {project.title}
            </h3>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border shrink-0 ${status.className}`}
          >
            <StatusIcon size={10} />
            {status.label}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground/80 leading-relaxed flex-1 group-hover:text-muted-foreground transition-colors duration-200">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className="text-[11px] px-2 py-0.5 rounded-md border-border/50 text-muted-foreground/70 bg-white/[0.02] hover:bg-white/5 hover:text-foreground transition-colors duration-150 cursor-default"
            >
              {tech}
            </Badge>
          ))}
        </div>

        {/* Divider */}
        <div className={`h-px w-full bg-gradient-to-r ${accentGradient} opacity-15 group-hover:opacity-40 transition-opacity duration-300`} />

        {/* Action buttons */}
        <div className="grid grid-cols-3 gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 h-9 px-2 rounded-xl text-xs font-medium text-muted-foreground bg-white/[0.04] border border-white/[0.06] hover:bg-white/10 hover:text-foreground hover:border-white/15 transition-all duration-200 group/btn"
          >
            <GithubIcon className="size-3.5 group-hover/btn:scale-110 transition-transform duration-150" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 h-9 px-2 rounded-xl text-xs font-medium text-muted-foreground bg-white/[0.04] border border-white/[0.06] hover:bg-violet-500/15 hover:text-violet-300 hover:border-violet-500/25 transition-all duration-200 group/btn"
          >
            <ExternalLink size={13} className="group-hover/btn:scale-110 transition-transform duration-150" />
            <span className="hidden sm:inline">Demo</span>
          </a>

          <a
            href={project.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 h-9 px-2 rounded-xl text-xs font-medium text-muted-foreground bg-white/[0.04] border border-white/[0.06] hover:bg-red-500/15 hover:text-red-300 hover:border-red-500/25 transition-all duration-200 group/btn"
          >
            <YoutubeIcon className="size-3.5 group-hover/btn:scale-110 transition-transform duration-150" />
            <span className="hidden sm:inline">Watch</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
