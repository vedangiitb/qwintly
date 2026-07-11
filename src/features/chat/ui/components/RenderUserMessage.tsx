"use client";

import { MESSAGE_TYPES } from "../../types/messages.types";
import { SELECTED_ELEMENT_PREFIX } from "../hooks/useChat/constants";

export default function RenderUserMessage({
  data,
  messageType,
}: Readonly<{
  data: string;
  messageType: string;
}>) {
  let content: string | React.ReactNode = data;
  if (messageType == MESSAGE_TYPES.QUESTIONS) {
    content = "Answers submitted successfully!";
  }

  const renderMessageContent = (text: string) => {
    if (!text) return null;
    const regex = new RegExp(`(${SELECTED_ELEMENT_PREFIX}\\s+[a-zA-Z0-9_-]+)`, "g");
    const parts = text.split(regex);
    return parts.map((part, index) => {
      if (part.startsWith(SELECTED_ELEMENT_PREFIX) && part.length > 1) {
        const displayName = part.replace(SELECTED_ELEMENT_PREFIX, "#").replace(/\s+/, "");
        return (
          <span
            key={SELECTED_ELEMENT_PREFIX + index}
            className="inline-flex items-center px-1.5 py-0.5 mx-0.5 rounded bg-teal-500/10 dark:bg-teal-400/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 font-mono text-[12px] font-semibold align-middle"
          >
            {displayName}
          </span>
        );
      }
      return part;
    });
  };

  return (
    <div className="flex justify-end my-2 sm:my-3 select-text">
      <div className="md:max-w-[75%] sm:max-w-[70vw] px-5 py-2.5 rounded-[1.25rem] bg-white/35 dark:bg-stone-900/35 text-stone-800 dark:text-stone-200 text-sm shadow-[0_8px_30px_rgba(0,0,0,0.01)] border border-stone-200/35 dark:border-stone-800/35 whitespace-pre-wrap leading-relaxed">
        {typeof content === "string" ? renderMessageContent(content) : content}
      </div>
    </div>
  );
}
