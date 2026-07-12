"use client";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { SidebarClose, SidebarIcon } from "lucide-react";

export default function SidebarToggle({
  isExpanded,
  onToggle,
}: Readonly<{
  isExpanded: boolean;
  onToggle: () => void;
}>) {
  return (
    <div className={`flex items-center  ${isExpanded ? "justify-end" : ""}`}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={onToggle}
            className={`
              cursor-pointer
    flex items-center justify-center
   h-9 rounded-lg
     hover:bg-accent/50
    transition-all duration-200
    ${!isExpanded ? "justify-center w-10 mx-auto" : "justify-start gap-2 px-3"}
  `}
            aria-label={isExpanded ? "Collapse Sidebar" : "Expand Sidebar"}
          >
            {isExpanded ? (
              <SidebarClose className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
            ) : (
              <SidebarIcon className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
            )}
          </button>
        </TooltipTrigger>
        <TooltipContent side="right" className="text-xs">
          {isExpanded ? "Collapse Sidebar" : "Expand Sidebar"}
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
