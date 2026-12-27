"use client";

import React from "react";
import { Keyboard } from "lucide-react";
import { SKILLS } from "@/data/constants";
import {
  SKILL_BY_SHORTCUT_KEY,
  SKILL_SHORTCUT_BY_NAME,
  useSkills,
} from "@/contexts/skills";
import { Button } from "../ui/button";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const ALL_SKILLS = Object.values(SKILLS);

const SkillsSection = () => {
  const {
    selectedSkill,
    selectSkill,
    shortcutsEnabled,
    toggleShortcuts,
    setIsSkillsRegionFocused,
  } = useSkills();

  const handleRegionKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!shortcutsEnabled) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    const target = event.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable)
    ) {
      return;
    }

    // Preserve native Enter/Space button activation and non-character keys.
    if (event.key.length !== 1 || event.key === " ") return;

    const matchedSkill = SKILL_BY_SHORTCUT_KEY[event.key.toLowerCase()];
    if (matchedSkill) {
      event.preventDefault();
      selectSkill(matchedSkill);
    }
  };

  const handleFocusCapture = () => {
    setIsSkillsRegionFocused(true);
  };

  const handleBlurCapture = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsSkillsRegionFocused(false);
    }
  };

  return (
    <SectionWrapper
      id="skills"
      className="w-full min-h-screen md:min-h-[150dvh] flex flex-col justify-between py-20 px-4 pointer-events-none"
    >
      <SectionHeader
        id="skills"
        title="Tech Stack"
        desc="Select a skill below or press a shortcut key while focused here"
        className="mb-8 md:mb-12"
      />

      <div
        role="region"
        aria-label="Tech Stack skill controls"
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlurCapture}
        onKeyDown={handleRegionKeyDown}
        className="relative z-10 mx-auto mt-auto w-full max-w-4xl rounded-xl border border-border bg-background/85 p-4 md:p-6 shadow-lg backdrop-blur-md pointer-events-auto"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="min-h-[4rem] flex-1 rounded-lg border border-border/80 bg-card/90 px-4 py-3 text-left"
          >
            {selectedSkill ? (
              <>
                <p className="text-base font-semibold text-foreground">
                  {selectedSkill.label}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {selectedSkill.shortDescription}
                </p>
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-foreground">
                  No skill selected
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Choose any technology below to inspect its details and highlight its 3D keycap.
                </p>
              </>
            )}
          </div>

          <div className="flex shrink-0 items-center">
            <Button
              type="button"
              variant={shortcutsEnabled ? "secondary" : "outline"}
              size="sm"
              aria-pressed={shortcutsEnabled}
              onClick={toggleShortcuts}
              className="gap-2"
            >
              <Keyboard className="h-4 w-4" aria-hidden="true" />
              <span>
                Keyboard shortcuts: {shortcutsEnabled ? "On" : "Off"}
              </span>
            </Button>
          </div>
        </div>

        <ul
          aria-label="Technical skills"
          className="mt-4 flex flex-wrap gap-2"
        >
          {ALL_SKILLS.map((skill) => {
            const isSelected = selectedSkill?.name === skill.name;
            const shortcutKey = SKILL_SHORTCUT_BY_NAME[skill.name];

            return (
              <li key={skill.name}>
                <Button
                  type="button"
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  aria-pressed={isSelected}
                  onClick={() => selectSkill(skill)}
                  className="gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full border border-border/60"
                    style={{ backgroundColor: skill.color }}
                  />
                  <span>{skill.label}</span>
                  {shortcutsEnabled && shortcutKey && (
                    <kbd
                      aria-hidden="true"
                      className="ml-0.5 rounded border border-current/25 px-1 text-[10px] font-mono uppercase opacity-75"
                    >
                      {shortcutKey}
                    </kbd>
                  )}
                </Button>
              </li>
            );
          })}
        </ul>
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
