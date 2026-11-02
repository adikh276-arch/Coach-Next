import React from "react";
import { ChevronLeft } from "lucide-react";
import { handleExit } from "@/lib/navigation";

interface HeaderBackButtonProps {
  onBack?: () => void;
  className?: string;
  title?: string;
}

export function HeaderBackButton({ onBack, className = "", title = "Back" }: HeaderBackButtonProps) {
  const handleClick = () => {
    if (onBack) {
      onBack();
    } else {
      handleExit();
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-card border border-border/60 shadow-sm hover:bg-muted transition-all text-foreground ${className}`}
      aria-label={title}
      title={title}
      type="button"
    >
      <ChevronLeft className="h-5 w-5" />
    </button>
  );
}

export default HeaderBackButton;
