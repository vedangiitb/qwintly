"use client";

import { useUserLimits } from "@/features/auth/ui/hooks/useUserLimits";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Gauge, Info } from "lucide-react";

export default function RateLimits({
  isExpanded,
}: Readonly<{ isExpanded: boolean }>) {
  const { limits, isLoading } = useUserLimits();

  if (isLoading || !limits) {
    return null;
  }

  const messagePercentage = Math.min(
    100,
    (limits.messageNum / (limits.messageLimit || 1)) * 100,
  );
  const genPercentage = Math.min(
    100,
    (limits.genNum / (limits.genLimit || 1)) * 100,
  );
  const depPercentage = Math.min(
    100,
    (limits.depNum / (limits.depLimit || 1)) * 100,
  );

  if (!isExpanded) {
    return (
      <Popover>
        <PopoverTrigger asChild>
          <button className="flex items-center justify-center w-10 h-10 mx-auto mt-4 rounded-lg hover:bg-accent/50 text-muted-foreground hover:text-foreground transition-all duration-200 cursor-pointer active:scale-95 focus:outline-none">
            <Gauge className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
          </button>
        </PopoverTrigger>
        <PopoverContent
          side="right"
          sideOffset={14}
          className="p-4 rounded-3xl shadow-2xl border border-white/10 glass-popover min-w-56 bg-white/20 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200"
        >
          <p className="text-xs font-semibold text-chart-2 uppercase tracking-wide border-b border-white/10 pb-2 mb-3">
            Usage Limits
          </p>
          <div className="flex flex-col gap-3.5">
            {/* Messages */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-muted-foreground font-medium">
                  Daily Messages
                </span>
                <span className="font-semibold text-foreground">
                  {limits.messageNum}/{limits.messageLimit}
                </span>
              </div>
              <div className="h-1.5 w-full bg-black/8 dark:bg-white/8 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500/80 dark:bg-indigo-400/80 rounded-full transition-all duration-500"
                  style={{ width: `${messagePercentage}%` }}
                />
              </div>
            </div>

            {/* Weekly Generations */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-muted-foreground font-medium">
                  Weekly Gens
                </span>
                <span className="font-semibold text-foreground">
                  {limits.genNum}/{limits.genLimit}
                </span>
              </div>
              <div className="h-1.5 w-full bg-black/8 dark:bg-white/8 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500/80 dark:bg-emerald-450/80 rounded-full transition-all duration-500"
                  style={{ width: `${genPercentage}%` }}
                />
              </div>
            </div>

            {/* Weekly Deployments */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-muted-foreground font-medium">
                  Weekly Deploys
                </span>
                <span className="font-semibold text-foreground">
                  {limits.depNum}/{limits.depLimit}
                </span>
              </div>
              <div className="h-1.5 w-full bg-black/8 dark:bg-white/8 rounded-full overflow-hidden">
                <div
                  className="h-full bg-violet-500/80 dark:bg-violet-400/80 rounded-full transition-all duration-500"
                  style={{ width: `${depPercentage}%` }}
                />
              </div>
            </div>
          </div>
          {/* Glass effect styling to match UserPopover */}
          <style jsx>{`
            .glass-popover {
              background: linear-gradient(
                120deg,
                rgba(102, 255, 230, 0.12),
                rgba(195, 189, 255, 0.13) 70%
              );
              backdrop-filter: blur(24px) saturate(180%);
              box-shadow: 0 12px 60px rgba(80, 68, 204, 0.09);
            }
          `}</style>
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <div className="flex flex-col gap-2.5 py-3 border-t border-border/40 animate-in fade-in duration-350 select-none">
      <div className="flex items-center gap-1.5 px-1">
        <span className="text-xs font-semibold text-chart-2 uppercase tracking-wide">
          Usage Limits
        </span>
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="cursor-help text-muted-foreground/60 hover:text-muted-foreground transition-colors focus:outline-none">
              <Info className="w-3.5 h-3.5" />
            </button>
          </TooltipTrigger>
          <TooltipContent
            side="top"
            align="start"
            className="max-w-55 text-xs p-2.5 leading-relaxed bg-popover text-popover-foreground border border-border shadow-md rounded-xl"
          >
            Generation limits are valid for free tier. Using BYOK allows
            unlimited generations.
          </TooltipContent>
        </Tooltip>
      </div>
      <div className="flex flex-col gap-2.5 px-2">
        {/* Messages */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px]">
            <span className="text-muted-foreground font-medium">
              Daily Messages
            </span>
            <span className="font-semibold text-foreground">
              {limits.messageNum}/{limits.messageLimit}
            </span>
          </div>
          <div className="h-1 w-full bg-black/5 dark:bg-white/6 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500/80 dark:bg-indigo-400/80 rounded-full transition-all duration-500"
              style={{ width: `${messagePercentage}%` }}
            />
          </div>
        </div>

        {/* Weekly Generations */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px]">
            <span className="text-muted-foreground font-medium">
              Weekly Gens
            </span>
            <span className="font-semibold text-foreground">
              {limits.genNum}/{limits.genLimit}
            </span>
          </div>
          <div className="h-1 w-full bg-black/5 dark:bg-white/6 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500/80 dark:bg-emerald-450/80 rounded-full transition-all duration-500"
              style={{ width: `${genPercentage}%` }}
            />
          </div>
        </div>

        {/* Weekly Deployments */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px]">
            <span className="text-muted-foreground font-medium">
              Weekly Deploys
            </span>
            <span className="font-semibold text-foreground">
              {limits.depNum}/{limits.depLimit}
            </span>
          </div>
          <div className="h-1 w-full bg-black/5 dark:bg-white/6 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-500/80 dark:bg-violet-400/80 rounded-full transition-all duration-500"
              style={{ width: `${depPercentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
