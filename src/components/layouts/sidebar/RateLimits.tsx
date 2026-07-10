"use client";

import { useUserLimits } from "@/features/auth/ui/hooks/useUserLimits";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Gauge } from "lucide-react";

export default function RateLimits({ isExpanded }: { isExpanded: boolean }) {
  const { limits, isLoading } = useUserLimits();

  if (isLoading || !limits) {
    return null;
  }

  const messagePercentage = Math.min(
    100,
    (limits.messageNum / (limits.messageLimit || 1)) * 100
  );
  const genPercentage = Math.min(
    100,
    (limits.genNum / (limits.genLimit || 1)) * 100
  );
  const depPercentage = Math.min(
    100,
    (limits.depNum / (limits.depLimit || 1)) * 100
  );

  if (!isExpanded) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <button className="flex items-center justify-center w-10 h-10 mx-auto mt-4 rounded-lg hover:bg-accent/50 text-muted-foreground hover:text-foreground transition-all duration-200 cursor-pointer active:scale-95">
            <Gauge className="w-4 h-4 text-stone-500 hover:text-stone-900 dark:hover:text-stone-100" />
          </button>
        </TooltipTrigger>
        <TooltipContent
          side="right"
          className="p-3.5 w-48 space-y-3 border border-stone-200/50 dark:border-stone-800/50 bg-white/95 dark:bg-stone-950/95 backdrop-blur-md shadow-lg rounded-2xl text-xs"
        >
          <p className="text-[10px] font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-widest border-b border-stone-100 dark:border-stone-850 pb-1.5">
            Usage Limits
          </p>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-stone-500">Daily Messages</span>
              <span className="font-medium">
                {limits.messageNum}/{limits.messageLimit}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-stone-500">Weekly Gens</span>
              <span className="font-medium">
                {limits.genNum}/{limits.genLimit}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-stone-500">Weekly Deploys</span>
              <span className="font-medium">
                {limits.depNum}/{limits.depLimit}
              </span>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <div className="flex flex-col gap-3 p-3 mt-4 border-t border-stone-200/30 dark:border-stone-800/30 animate-in fade-in duration-300">
      <p className="text-[10px] font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-widest px-1">
        Usage Limits
      </p>
      <div className="flex flex-col gap-3 rounded-2xl bg-stone-50/45 dark:bg-stone-900/45 border border-stone-200/20 dark:border-stone-800/20 p-3 backdrop-blur-md">
        {/* Messages */}
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] text-stone-500 dark:text-stone-400">
            <span>Daily Messages</span>
            <span className="font-medium text-stone-700 dark:text-stone-300">
              {limits.messageNum}/{limits.messageLimit}
            </span>
          </div>
          <div className="h-1.5 w-full bg-stone-200/50 dark:bg-stone-800/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500/80 rounded-full transition-all duration-500"
              style={{ width: `${messagePercentage}%` }}
            />
          </div>
        </div>

        {/* Weekly Generations */}
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] text-stone-500 dark:text-stone-400">
            <span>Weekly Gens</span>
            <span className="font-medium text-stone-700 dark:text-stone-300">
              {limits.genNum}/{limits.genLimit}
            </span>
          </div>
          <div className="h-1.5 w-full bg-stone-200/50 dark:bg-stone-800/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-500/80 rounded-full transition-all duration-500"
              style={{ width: `${genPercentage}%` }}
            />
          </div>
        </div>

        {/* Weekly Deployments */}
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] text-stone-500 dark:text-stone-400">
            <span>Weekly Deploys</span>
            <span className="font-medium text-stone-700 dark:text-stone-300">
              {limits.depNum}/{limits.depLimit}
            </span>
          </div>
          <div className="h-1.5 w-full bg-stone-200/50 dark:bg-stone-800/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-500/80 rounded-full transition-all duration-500"
              style={{ width: `${depPercentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
