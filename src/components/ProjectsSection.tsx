"use client";

import { Rocket, Zap, Brain } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { ProjectCard } from "@/components/ProjectCard";
import { projectsByLevel } from "@/data/projects";

const sections = [
  {
    level: "Beginner" as const,
    icon: Rocket,
    gradient: "from-emerald-400 to-teal-500",
    glowColor: "rgba(16, 185, 129, 0.35)",
    subtitle: "Foundation projects that established core skills in HTML, CSS, JavaScript, and React.",
  },
  {
    level: "Intermediate" as const,
    icon: Zap,
    gradient: "from-amber-400 to-orange-500",
    glowColor: "rgba(245, 158, 11, 0.35)",
    subtitle: "More complex applications featuring databases, authentication, and third-party APIs.",
  },
  {
    level: "Advanced" as const,
    icon: Brain,
    gradient: "from-violet-500 to-cyan-500",
    glowColor: "rgba(139, 92, 246, 0.35)",
    subtitle: "Sophisticated systems with AI integration, real-time data, and enterprise-grade architecture.",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="relative px-4 py-20 md:py-32">
      <div className="max-w-6xl mx-auto space-y-28">
        {sections.map(({ level, icon, gradient, glowColor, subtitle }, sectionIndex) => {
          const levelProjects = projectsByLevel[level];
          return (
            <div key={level}>
              <SectionTitle
                title={`${level} Projects`}
                subtitle={subtitle}
                icon={icon}
                gradient={gradient}
                count={levelProjects.length}
                index={sectionIndex}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {levelProjects.map((project, i) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={i}
                    accentGradient={gradient}
                    glowColor={glowColor}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
