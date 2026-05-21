"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="p-2 rounded-full glass-card hover:scale-110 transition-transform duration-200 text-muted-foreground hover:text-foreground"
      aria-label="Toggle theme"
    >
      <Sun size={17} className="block dark:hidden" />
      <Moon size={17} className="hidden dark:block" />
    </button>
  );
}
