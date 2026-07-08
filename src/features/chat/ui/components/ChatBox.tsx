import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowUp, Loader2 } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import { SELECTED_ELEMENT_PREFIX } from "../hooks/useChat/constants";

const PLACEHOLDERS = [
  "Describe what you want to build…",
  "Build a landing page for a coffee shop",
  "Create a pricing section with 3 tiers",
  "Design a portfolio homepage",
  "Make a minimalist blog layout",
];

export default function ChatBox({
  prompt,
  submitPrompt,
  setPrompt,
  isResponseLoading,
  generatingsite,
}: Readonly<{
  prompt: string;
  submitPrompt: (e?: React.FormEvent | React.KeyboardEvent) => void;
  setPrompt: (p: string) => void;
  isResponseLoading: boolean;
  generatingsite: boolean;
}>) {
  const isLoading = isResponseLoading || generatingsite;
  const placeholderIndex = useMemo(
    () => Math.floor(Math.random() * PLACEHOLDERS.length),
    [],
  );

  const editableRef = useRef<HTMLDivElement>(null);

  const renderPromptToHtml = (text: string) => {
    if (!text) return "";
    const escaped = text
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
    const regex = new RegExp(
      String.raw`(${SELECTED_ELEMENT_PREFIX}\s+[a-zA-Z0-9_-]+)`,
      "g",
    );
    return escaped.replace(regex, (match) => {
      return `<span contenteditable="false" class="inline-flex items-center px-1.5 py-0.5 mx-0.5 rounded bg-teal-500/20 dark:bg-teal-400/20 text-teal-600 dark:text-teal-400 border border-teal-500/30 font-mono text-[12px] font-semibold align-middle select-all">${match}</span>`;
    });
  };

  // Synchronize prompt state to contenteditable DOM
  useEffect(() => {
    const el = editableRef.current;
    if (!el) return;

    const currentText = el.innerText || "";
    if (currentText !== prompt) {
      if (!prompt) {
        el.innerHTML = "";
      } else {
        el.innerHTML = renderPromptToHtml(prompt);

        // Restore cursor position to the end if focused
        if (document.activeElement === el) {
          const range = document.createRange();
          const sel = window.getSelection();
          range.selectNodeContents(el);
          range.collapse(false);
          if (sel) {
            sel.removeAllRanges();
            sel.addRange(range);
          }
        }
      }
    }
  }, [prompt]);

  const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    setPrompt(el.innerText || "");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSubmit) {
        submitPrompt(e);
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
  };

  const canSubmit = prompt.trim().length > 0 && !isLoading;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!canSubmit) return;
        submitPrompt(e);
      }}
      className={cn(
        "relative z-10 mx-auto flex w-full max-w-3xl items-end gap-2 shrink-0 my-1 md:my-2 px-1",
        "rounded-3xl border border-border/80 dark:border-border",
        "bg-white/80 dark:bg-stone-800/60 backdrop-blur-xl",
        "p-1.5 shadow-[0_12px_40px_rgba(28,25,23,0.03)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.18)]",
        "transition-all duration-300 focus-within:border-teal-500/50 focus-within:ring-4 focus-within:ring-teal-500/10",
        "text-left",
      )}
    >
      <div className="relative flex-1 flex min-w-0">
        {/* Placeholder */}
        {!prompt && (
          <div className="absolute left-4 top-2.5 text-sm text-stone-400 dark:text-stone-500 pointer-events-none select-none">
            {PLACEHOLDERS[placeholderIndex]}
          </div>
        )}

        <div
          ref={editableRef}
          contentEditable={!isLoading}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          onPaste={handlePaste}
          role="textbox"
          tabIndex={0}
          aria-multiline="true"
          aria-label="Prompt"
          className={cn(
            "w-full min-h-10 max-h-48 overflow-y-auto bg-transparent px-4 py-2.5 text-sm",
            "border-0 outline-none ring-0 focus:outline-none focus:ring-0",
            "text-stone-900 dark:text-stone-100",
            isLoading && "opacity-70",
          )}
          style={{
            lineHeight: "1.25rem",
          }}
        />
      </div>

      <Button
        type="submit"
        disabled={!canSubmit}
        aria-label="Send"
        className={cn(
          "h-9 w-9 shrink-0 rounded-full p-0 shadow-xs transition-all duration-300 mb-0.5",
          canSubmit
            ? "bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 hover:scale-105 active:scale-[0.95]"
            : "bg-stone-200/60 dark:bg-stone-800/60 text-stone-450 dark:text-stone-550 cursor-not-allowed opacity-60",
        )}
      >
        {isLoading ? (
          <Loader2 className="animate-spin" size={16} />
        ) : (
          <ArrowUp size={16} />
        )}
        <span className="sr-only">Send</span>
      </Button>
    </form>
  );
}
