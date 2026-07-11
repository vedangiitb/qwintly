"use client";

import { useChatContext } from "@/features/chat/ui/hooks/chatContext";
import { SELECTED_ELEMENT_PREFIX } from "@/features/chat/ui/hooks/useChat/constants";
import { generateClient } from "@/features/generate/ui/api/generate.client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { PreviewDomOp } from "../../types/previewDon.types";

const IFRAME_EDITOR_SOURCE = "qwintly-preview-editor";

type PreviewEditorMessage = {
  source?: unknown;
  type?: unknown;
  route?: unknown;
  op?: unknown;
  id?: unknown;
};

const isPreviewEditorMessage = (data: unknown): data is PreviewEditorMessage => (
  typeof data === "object" &&
  data !== null &&
  "source" in data &&
  (data as PreviewEditorMessage).source === IFRAME_EDITOR_SOURCE
);

const getRouteFromMessage = (data: PreviewEditorMessage) => (
  typeof data.route === "string" && data.route.trim() ? data.route : null
);

const tryGetOrigin = (url: string | null | undefined) => {
  if (!url) return null;
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
};

const tryGetPathFromUrl = (url: string | null | undefined) => {
  console.log(url);
  if (!url) return "/";
  if (url.startsWith("/")) {
    return url;
  }
  try {
    let targetUrl = url;
    if (url.startsWith("//")) {
      targetUrl = `https:${url}`;
    } else if (!/^[a-zA-Z]+:\/\//.test(url)) {
      targetUrl = `https://${url}`;
    }
    const parsed = new URL(targetUrl);
    const path = parsed.pathname || "/";
    const search = parsed.search || "";
    const hash = parsed.hash || "";
    console.log(`${path}${search}${hash}`);
    return `${path}${search}${hash}`;
  } catch {
    return "/";
  }
};

export const getGenIdFromUrl = (url: string): string | null => {
  if (!url) return null;
  const match = new RegExp(/^(?:https?:\/\/)?([0-9a-fA-F-]{36})-(?:dev)?previews\.qwintly\.com(?:\/|$)/).exec(url);

  return match?.[1] ?? null;
};

export function usePreviewDomEdits(params: {
  displayUrl: string;
  iframeRef: React.RefObject<HTMLIFrameElement | null>;
  genId: string | null;
  chatId: string | null;
}) {
  const { displayUrl, iframeRef, chatId } = params;
  const { setPrompt } = useChatContext();

  const [editMode, setEditMode] = useState(false);
  const [editingAvailable, setEditingAvailable] = useState(false);
  const [appliedOps, setAppliedOps] = useState<PreviewDomOp[]>([]);
  const [undoneOps, setUndoneOps] = useState<PreviewDomOp[]>([]);
  const [genId, setGenId] = useState("");
  const [currentRoute, setCurrentRoute] = useState(() =>
    tryGetPathFromUrl(displayUrl),
  );

  const readyTimeoutRef = useRef<number | null>(null);

  const iframeOrigin = useMemo(() => tryGetOrigin(displayUrl), [displayUrl]);

  const canUndo = appliedOps.length > 0;
  const canRedo = undoneOps.length > 0;

  const pendingEditsLabel = useMemo(() => {
    if (!appliedOps.length) return null;
    return `${appliedOps.length} change${appliedOps.length === 1 ? "" : "s"}`;
  }, [appliedOps.length]);

  const postToIframe = useCallback(
    (payload: Record<string, unknown>) => {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      win.postMessage(
        { source: IFRAME_EDITOR_SOURCE, ...payload },
        iframeOrigin ?? "*",
      );
    },
    [iframeOrigin, iframeRef],
  );

  useEffect(() => {
    setGenId(getGenIdFromUrl(displayUrl));
    setCurrentRoute(tryGetPathFromUrl(displayUrl));
  }, [displayUrl]);

  useEffect(() => {
    return () => {
      if (readyTimeoutRef.current) {
        window.clearTimeout(readyTimeoutRef.current);
        readyTimeoutRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const iframeWin = iframeRef.current?.contentWindow;
      if (!iframeWin || event.source !== iframeWin) return;
      if (iframeOrigin && event.origin !== iframeOrigin) return;
      if (!isPreviewEditorMessage(event.data)) return;

      const route = getRouteFromMessage(event.data);

      switch (event.data.type) {
        case "READY":
          setEditingAvailable(true);
          if (readyTimeoutRef.current) {
            window.clearTimeout(readyTimeoutRef.current);
            readyTimeoutRef.current = null;
          }
          if (route) setCurrentRoute(route);
          postToIframe({ type: "SET_EDIT_MODE", enabled: editMode });
          break;

        case "ROUTE":
          if (route) setCurrentRoute(route);
          break;

        case "OP_CONFIRMED":
          if (!event.data.op) break;
          setAppliedOps((prev) => [...prev, event.data.op as PreviewDomOp]);
          setUndoneOps([]);
          break;

        case "ELEMENT_SELECTED":
          if (typeof event.data.id !== "string" || !event.data.id) break;
          setPrompt((prev) => {
            const elementId = `${SELECTED_ELEMENT_PREFIX} ${event.data.id}`;
            return prev ? `${prev} ${elementId}` : elementId;
          });
          break;
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [editMode, iframeOrigin, iframeRef, postToIframe, setPrompt]);

  const onIframeLoad = () => {
    setEditingAvailable(false);
    if (readyTimeoutRef.current) window.clearTimeout(readyTimeoutRef.current);
    readyTimeoutRef.current = window.setTimeout(() => {
      setEditingAvailable(false);
    }, 1500);

    postToIframe({ type: "PING" });
  };

  const onToggleEditMode = () => {
    if (!editingAvailable) return;
    setEditMode((prev) => {
      const next = !prev;
      postToIframe({ type: "SET_EDIT_MODE", enabled: next });
      return next;
    });
  };

  const onUndo = () => {
    if (!appliedOps.length) return;
    const op = appliedOps.at(-1);
    setAppliedOps((prev) => prev.slice(0, -1));
    setUndoneOps((prev) => [...prev, op]);
    postToIframe({ type: "REVERT_OP", op });
  };

  const onRedo = () => {
    if (!undoneOps.length) return;
    const op = undoneOps.at(-1);
    setUndoneOps((prev) => prev.slice(0, -1));
    setAppliedOps((prev) => [...prev, op]);
    postToIframe({ type: "APPLY_OP", op });
  };

  const onClearEdits = () => {
    setAppliedOps([]);
    setUndoneOps([]);
  };

  const onSaveEdits = async () => {
    if (!appliedOps.length) {
      toast("No changes to save");
      return;
    }

    try {
      await generateClient.saveEdits({
        route: currentRoute || "/",
        genId,
        chatId,
        operations: appliedOps,
      });
      onClearEdits();
      toast.success("Saved edits");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save edits");
    }
  };

  return {
    editMode,
    editingAvailable,
    appliedOps,
    canUndo,
    canRedo,
    pendingEditsLabel,
    currentRoute,
    onIframeLoad,
    onToggleEditMode,
    onUndo,
    onRedo,
    onSaveEdits,
    onClearEdits,
  } as const;
}
