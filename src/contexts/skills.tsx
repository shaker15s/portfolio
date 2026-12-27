"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { Skill, SKILLS } from "@/data/constants";

const SHORTCUT_KEYS = "qwertyuiopasdfghjklzxcvbn".split("");
const SKILL_LIST = Object.values(SKILLS);

/** Maps each skill name (e.g. "js") to its single-character shortcut key. */
export const SKILL_SHORTCUT_BY_NAME: Record<string, string> = Object.fromEntries(
  SKILL_LIST.map((skill, idx) => [skill.name, SHORTCUT_KEYS[idx] ?? ""])
);

/** Maps each lowercase single-character shortcut key to its corresponding Skill. */
export const SKILL_BY_SHORTCUT_KEY: Record<string, Skill> = Object.fromEntries(
  SKILL_LIST.map((skill, idx) => [SHORTCUT_KEYS[idx], skill]).filter(
    ([key]) => Boolean(key)
  )
);

export interface SkillsContextValue {
  selectedSkill: Skill | null;
  selectSkill: (skill: Skill | null) => void;
  shortcutsEnabled: boolean;
  setShortcutsEnabled: (enabled: boolean) => void;
  toggleShortcuts: () => void;
  isSkillsRegionFocused: boolean;
  setIsSkillsRegionFocused: (focused: boolean) => void;
}

const SkillsContext = createContext<SkillsContextValue | null>(null);

export function SkillsProvider({ children }: { children: React.ReactNode }) {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [shortcutsEnabled, setShortcutsEnabled] = useState<boolean>(true);
  const [isSkillsRegionFocused, setIsSkillsRegionFocused] =
    useState<boolean>(false);

  const selectSkill = useCallback((skill: Skill | null) => {
    setSelectedSkill(skill);
  }, []);

  const toggleShortcuts = useCallback(() => {
    setShortcutsEnabled((prev) => !prev);
  }, []);

  const value = useMemo<SkillsContextValue>(
    () => ({
      selectedSkill,
      selectSkill,
      shortcutsEnabled,
      setShortcutsEnabled,
      toggleShortcuts,
      isSkillsRegionFocused,
      setIsSkillsRegionFocused,
    }),
    [
      selectedSkill,
      selectSkill,
      shortcutsEnabled,
      toggleShortcuts,
      isSkillsRegionFocused,
    ]
  );

  return (
    <SkillsContext.Provider value={value}>{children}</SkillsContext.Provider>
  );
}

export function useSkills(): SkillsContextValue {
  const context = useContext(SkillsContext);
  if (!context) {
    throw new Error("useSkills must be used within a SkillsProvider");
  }
  return context;
}
