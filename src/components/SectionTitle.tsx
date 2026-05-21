"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

type Props = {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  gradient: string;
  count: number;
  index: number;
};

export function SectionTitle({ title, subtitle, icon: Icon, gradient, count, index }: Props) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65 }}
      className="mb-14"
    >
      <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-8">
        {/* Large background number */}
        <div className="relative flex-shrink-0">
          <span
            className={`text-8xl md:text-[10rem] font-black leading-none select-none pointer-events-none bg-gradient-to-b ${gradient} opacity-[0.07] bg-clip-text text-transparent`}
          >
            {num}
          </span>
          <div className="absolute bottom-2 left-0 flex items-center gap-3">
            <div className={`p-2.5 rounded-xl bg-gradient-to-br ${gradient} shadow-lg shadow-black/20`}>
              <Icon size={20} className="text-white" />
            </div>
          </div>
        </div>

        {/* Title block */}
        <div className="pb-1">
          <div className="flex items-center gap-3 mb-2">
            <h2 className={`text-3xl md:text-4xl font-black bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
              {title}
            </h2>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground">
              {count} project{count !== 1 ? "s" : ""}
            </span>
          </div>
          <p className="text-muted-foreground text-sm md:text-base max-w-lg">{subtitle}</p>
          <div className={`mt-3 h-0.5 w-16 rounded-full bg-gradient-to-r ${gradient}`} />
        </div>
      </div>
    </motion.div>
  );
}
