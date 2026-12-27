import React, { useState, useEffect, useMemo, useId } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { User } from "@/contexts/socketio";
import { THEME } from "../constants";
import { getAvatarUrl } from "@/lib/avatar";

const COLORS = [
  { value: "#60a5fa", name: "Blue" },
  { value: "#f87171", name: "Red" },
  { value: "#4ade80", name: "Green" },
  { value: "#facc15", name: "Yellow" },
  { value: "#c084fc", name: "Purple" },
  { value: "#fb923c", name: "Orange" },
  { value: "#f43f5e", name: "Rose" },
  { value: "#818cf8", name: "Indigo" },
  { value: "#22d3ee", name: "Cyan" },
  { value: "#a3e635", name: "Lime" },
];

interface EditProfileModalProps {
  user: User;
  isOpen: boolean;
  onClose: () => void;
  updateProfile: (data: { name: string; avatar: string; color: string }) => void;
}

export const EditProfileModal = ({
  user,
  isOpen,
  onClose,
  updateProfile,
}: EditProfileModalProps) => {
  const nameInputId = useId();
  const [name, setName] = useState(user.name);
  const [avatarSeed, setAvatarSeed] = useState(user.avatar);
  const [color, setColor] = useState(user.color || COLORS[0].value);
  const avatarSeeds = useMemo(() => Array.from({ length: 100 }, (_, i) => (i + 1).toString()), []);

  // Reset state when opening
  useEffect(() => {
    if (isOpen) {
      setName(user.name);
      setAvatarSeed(user.avatar);
      setColor(user.color || COLORS[0].value);
    }
  }, [isOpen, user]);

  const handleSave = () => {
    if (name.trim()) {
      updateProfile({ name, avatar: avatarSeed, color });
      onClose();
    }
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        className={cn(
          "w-[400px] max-w-[90vw] h-[600px] max-h-[85vh] p-4 gap-0 rounded-xl shadow-2xl flex flex-col",
          "bg-white dark:bg-[#2b2d31] border border-white/10",
          "ring-1 ring-black/5 dark:ring-white/10"
        )}
      >
        <DialogHeader className="mb-3 pr-6 text-left">
          <DialogTitle className={cn("text-sm font-semibold uppercase tracking-wide", THEME.text.header)}>
            Edit Profile
          </DialogTitle>
          <DialogDescription className="sr-only">
            Update your display name, avatar, and accent color.
          </DialogDescription>
        </DialogHeader>

        {/* Header with preview */}
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-black/10 dark:border-white/10 shrink-0">
          <div className="relative">
            <img
              src={getAvatarUrl(avatarSeed)}
              alt="Profile avatar preview"
              className="w-12 h-12 rounded-full ring-2 ring-offset-2 ring-offset-white dark:ring-offset-[#2b2d31]"
              style={{ backgroundColor: color, "--tw-ring-color": color } as React.CSSProperties}
            />
          </div>
          <div className="flex-1 min-w-0">
            <Label
              htmlFor={nameInputId}
              className={cn("text-xs font-medium uppercase tracking-wide mb-1 block", THEME.text.secondary)}
            >
              Display Name
            </Label>
            <input
              id={nameInputId}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className={cn(
                "w-full text-base font-semibold px-2 py-1 rounded-md border-none outline-none",
                "bg-black/5 dark:bg-white/5 focus:bg-black/10 dark:focus:bg-white/10",
                "focus-visible:ring-2 focus-visible:ring-ring transition-colors",
                THEME.text.header
              )}
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
              }}
            />
          </div>
        </div>

        {/* Avatar selection */}
        <div className="mb-4 flex-1 flex flex-col min-h-0">
          <div className={cn("text-xs font-medium uppercase tracking-wide mb-2", THEME.text.secondary)}>
            Avatar
          </div>
          <ScrollArea className="flex-1 w-full rounded-lg border border-black/10 dark:border-white/10 bg-black/5 dark:bg-black/20" data-lenis-prevent>
            <div className="grid grid-cols-5 gap-1.5 p-2" data-lenis-prevent>
              {avatarSeeds.map((seed) => (
                <button
                  key={seed}
                  type="button"
                  aria-pressed={avatarSeed === seed}
                  className={cn(
                    "rounded-full p-0.5 transition-all hover:scale-105 aspect-square focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    avatarSeed === seed
                      ? "bg-[#5865f2] ring-2 ring-[#5865f2] scale-105"
                      : "hover:bg-black/10 dark:hover:bg-white/10"
                  )}
                  onClick={() => setAvatarSeed(seed)}
                >
                  <img
                    src={getAvatarUrl(seed)}
                    className="w-full h-full rounded-full"
                    style={{ backgroundColor: color }}
                    loading="lazy"
                    alt={`Avatar ${seed}`}
                  />
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Color selection */}
        <div className="mb-5 shrink-0">
          <div className={cn("text-xs font-medium uppercase tracking-wide mb-2", THEME.text.secondary)}>
            Accent Color
          </div>
          <div className="flex flex-wrap gap-2 justify-center" role="group" aria-label="Accent color options">
            {COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                aria-label={`Select ${c.name} accent color`}
                aria-pressed={color === c.value}
                className={cn(
                  "w-7 h-7 rounded-full transition-all hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  color === c.value && "ring-2 ring-offset-2 ring-offset-white dark:ring-offset-[#2b2d31] scale-110 shadow-lg"
                )}
                style={{ backgroundColor: c.value, "--tw-ring-color": c.value } as React.CSSProperties}
                onClick={() => setColor(c.value)}
              />
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <DialogFooter className="flex flex-row justify-end gap-2 pt-3 border-t border-black/10 dark:border-white/10 shrink-0 sm:space-x-0">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={handleCancel}
            className="h-8 px-4 text-sm"
          >
            Cancel
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleSave}
            className="h-8 px-4 text-sm bg-[#5865f2] hover:bg-[#4752c4] text-white"
          >
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
