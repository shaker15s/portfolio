import React, { useState, useEffect, useId } from "react";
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
import { THEME } from "../constants";
import { Shield } from "lucide-react";

interface AdminPasswordDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (password: string) => void;
}

export const AdminPasswordDialog = ({ isOpen, onClose, onSubmit }: AdminPasswordDialogProps) => {
  const passwordInputId = useId();
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (isOpen) {
      setPassword("");
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    onSubmit(password.trim());
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        className={cn(
          "w-[320px] max-w-[90vw] p-5 rounded-xl shadow-2xl flex flex-col gap-4",
          "bg-white dark:bg-[#2b2d31] border border-white/10",
        )}
      >
        <DialogHeader className="text-left pr-6">
          <DialogTitle className={cn("flex items-center gap-2 text-base font-semibold", THEME.text.header)}>
            <Shield className="w-5 h-5 text-amber-500" aria-hidden="true" />
            Admin Authentication
          </DialogTitle>
          <DialogDescription className="sr-only">
            Enter the admin password to authenticate.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={passwordInputId} className={cn("text-xs font-medium", THEME.text.secondary)}>
              Admin Password
            </Label>
            <input
              id={passwordInputId}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className={cn(
                "w-full px-3 py-2 rounded-lg border text-sm outline-none transition-colors",
                "bg-black/5 dark:bg-black/20 border-black/10 dark:border-white/10",
                "focus:border-[#5865f2] focus:ring-1 focus:ring-[#5865f2]",
                THEME.text.primary, THEME.text.placeholder,
              )}
              autoComplete="off"
              autoFocus
            />
          </div>
          <DialogFooter className="flex flex-row gap-2 justify-end sm:space-x-0">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onClose}
              className={cn(THEME.text.secondary)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              className="bg-[#5865f2] hover:bg-[#4752c4] text-white"
              disabled={!password.trim()}
            >
              Authenticate
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
