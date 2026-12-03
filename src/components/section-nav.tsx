"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { PortfolioSection, useSkillInspector } from "@/contexts/skill-inspector";

const SECTIONS: { id: PortfolioSection; label: string; href: string }[] = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const SectionNav = () => {
  const { activeSection } = useSkillInspector();

  const handleNavigate = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label="3D section navigation"
      className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 pointer-events-auto"
    >
      <div className="flex flex-col items-end gap-2.5 px-2.5 py-3 rounded-full border border-zinc-300/60 dark:border-zinc-700/70 bg-white/50 dark:bg-black/50 backdrop-blur-md">
        {SECTIONS.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => handleNavigate(section.href)}
              aria-label={`Jump to ${section.label}`}
              className="group flex items-center gap-2 focus:outline-none"
            >
              <span
                className={cn(
                  "text-[11px] font-medium transition-all duration-200 px-2 py-0.5 rounded-full",
                  isActive
                    ? "opacity-100 text-zinc-900 dark:text-zinc-100 bg-zinc-200/80 dark:bg-zinc-800/80"
                    : "opacity-0 group-hover:opacity-100 text-zinc-600 dark:text-zinc-400"
                )}
              >
                {section.label}
              </span>
              <span
                className={cn(
                  "rounded-full transition-all duration-300",
                  isActive
                    ? "w-3 h-3 bg-zinc-900 dark:bg-white shadow-[0_0_10px_rgba(255,255,255,0.6)]"
                    : "w-2 h-2 bg-zinc-400 dark:bg-zinc-600 group-hover:bg-zinc-700 dark:group-hover:bg-zinc-300"
                )}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default SectionNav;

