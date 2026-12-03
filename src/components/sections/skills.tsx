"use client";

import Link from "next/link";
import React from "react";
import { BoxReveal } from "../reveal-animations";
import { cn } from "@/lib/utils";
import { SKILLS } from "@/data/constants";
import { useSkillInspector } from "@/contexts/skill-inspector";
import { Keyboard } from "lucide-react";

const SKILL_LIST = Object.values(SKILLS);

const SkillsSection = () => {
  const { selectedSkill, triggerSkillInspect } = useSkillInspector();

  return (
    <section
      id="skills"
      className="relative w-full min-h-screen md:min-h-[150dvh] flex flex-col justify-between pointer-events-none"
    >
      <div className="top-[70px] sticky pt-2 pb-6">
        <Link href={"#skills"} className="pointer-events-auto inline-block w-full">
          <BoxReveal width="100%">
            <h2
              className={cn(
                "bg-clip-text text-4xl text-center text-transparent md:text-7xl",
                "bg-gradient-to-b from-slate-900 to-slate-700",
                "dark:bg-gradient-to-b dark:from-white/85 dark:to-white/25 dark:bg-opacity-50"
              )}
            >
              SKILLS
            </h2>
          </BoxReveal>
        </Link>
        <p className="mx-auto mt-3 max-w-2xl px-4 font-normal text-sm md:text-base text-center text-slate-700 dark:text-neutral-300">
          (hint: hover or press a key on the 3D keyboard, or pick a skill below)
        </p>
      </div>

      {/* Interactive 3D Skill Inspector HUD */}
      <div className="sticky bottom-6 z-20 mx-auto w-full max-w-4xl px-4 pb-6 pointer-events-none">
        <div className="pointer-events-auto rounded-2xl border border-zinc-300/70 dark:border-zinc-700/70 bg-white/75 dark:bg-black/65 backdrop-blur-md p-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 pb-3 border-b border-zinc-200/70 dark:border-zinc-800/80">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border border-zinc-300/60 dark:border-zinc-700/60 bg-zinc-100/80 dark:bg-zinc-900/80"
                style={{
                  boxShadow: selectedSkill
                    ? `0 0 18px ${selectedSkill.color}40`
                    : undefined,
                }}
              >
                {selectedSkill ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selectedSkill.icon}
                    alt={selectedSkill.label}
                    className="w-5 h-5 object-contain"
                  />
                ) : (
                  <Keyboard className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                )}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                  {selectedSkill ? selectedSkill.label : "3D Keycap Inspector"}
                </div>
                <div className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-1">
                  {selectedSkill
                    ? selectedSkill.shortDescription
                    : "Tap any badge below or interact with the 3D keyboard above"}
                </div>
              </div>
            </div>
            {selectedSkill && (
              <span
                className="text-[11px] font-mono px-2.5 py-1 rounded-full w-fit shrink-0 border"
                style={{
                  borderColor: `${selectedSkill.color}66`,
                  backgroundColor: `${selectedSkill.color}1A`,
                }}
              >
                #{selectedSkill.name}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
            {SKILL_LIST.map((skill) => {
              const isSelected = selectedSkill?.name === skill.name;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => triggerSkillInspect(skill)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border transition-all duration-150",
                    isSelected
                      ? "bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black dark:border-white scale-[1.03]"
                      : "bg-zinc-100/70 dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-300 border-zinc-300/60 dark:border-zinc-700/70 hover:border-zinc-500"
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={skill.icon}
                    alt=""
                    className="w-3.5 h-3.5 object-contain"
                  />
                  <span>{skill.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
