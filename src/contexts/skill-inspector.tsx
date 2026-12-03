"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { Skill } from "@/data/constants";

export type PortfolioSection = "hero" | "about" | "skills" | "projects" | "contact";

type SkillInspectorContextType = {
  selectedSkill: Skill | null;
  setSelectedSkill: (skill: Skill | null) => void;
  activeSection: PortfolioSection;
  setActiveSection: (section: PortfolioSection) => void;
  requestedSkill: Skill | null;
  triggerSkillInspect: (skill: Skill | null) => void;
};

const SkillInspectorContext = createContext<SkillInspectorContextType>({
  selectedSkill: null,
  setSelectedSkill: () => {},
  activeSection: "hero",
  setActiveSection: () => {},
  requestedSkill: null,
  triggerSkillInspect: () => {},
});

export const SkillInspectorProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [activeSection, setActiveSection] = useState<PortfolioSection>("hero");
  const [requestedSkill, setRequestedSkill] = useState<Skill | null>(null);

  const triggerSkillInspect = useCallback((skill: Skill | null) => {
    setSelectedSkill(skill);
    setRequestedSkill(skill ? { ...skill } : null);
  }, []);

  return (
    <SkillInspectorContext.Provider
      value={{
        selectedSkill,
        setSelectedSkill,
        activeSection,
        setActiveSection,
        requestedSkill,
        triggerSkillInspect,
      }}
    >
      {children}
    </SkillInspectorContext.Provider>
  );
};

export const useSkillInspector = () => useContext(SkillInspectorContext);

