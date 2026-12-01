"use client";

import dynamic from "next/dynamic";
import {
  createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode,
} from "react";
import { leadPromptConfig, type LeadInterest } from "@/lib/lead";

const LeadDialog = dynamic(() => import("./lead-dialog"), { ssr: false });
const sessionKey = "tadup:lead-prompt-seen";
const cooldownKey = "tadup:lead-prompt-dismissed";
const LeadContext = createContext<(interest: LeadInterest | undefined, trigger: HTMLElement) => void>(() => {});

function readPreferences() {
  try {
    return {
      seen: sessionStorage.getItem(sessionKey) === "1",
      dismissedAt: Number(localStorage.getItem(cooldownKey)),
    };
  } catch {
    return { seen: false, dismissedAt: 0 };
  }
}

function rememberPrompt() {
  try { sessionStorage.setItem(sessionKey, "1"); } catch { /* Keep the in-memory state. */ }
}

export function LeadProvider({ children }: { children: ReactNode }) {
  const [dialog, setDialog] = useState<{ open: boolean; interest?: LeadInterest } | null>(null);
  const seen = useRef(false);
  const returnTarget = useRef<HTMLElement | null>(null);

  const open = useCallback((interest?: LeadInterest, trigger?: HTMLElement) => {
    seen.current = true;
    rememberPrompt();
    returnTarget.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setDialog({ open: true, interest });
  }, []);

  const dismiss = useCallback(() => {
    try { localStorage.setItem(cooldownKey, String(Date.now())); } catch { /* Session state still applies. */ }
    setDialog((current) => current && { ...current, open: false });
  }, []);

  const restoreFocus = useCallback(() => {
    const target = returnTarget.current;
    if (target?.isConnected && target !== document.body && target.getClientRects().length) {
      target.focus({ preventScroll: true });
    } else {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    const { seen: seenInSession, dismissedAt } = readPreferences();
    const { engagedAfterMs, fallbackAfterMs, scrollProgress, cooldownMs } = leadPromptConfig;
    if (seenInSession || Date.now() - dismissedAt < cooldownMs) return;

    let activeMs = 0;
    let maxProgress = 0;
    let lastTick = performance.now();

    function trackScroll() {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      if (available > 0) maxProgress = Math.max(maxProgress, window.scrollY / available);
    }

    function tick() {
      const now = performance.now();
      const browsing = document.visibilityState === "visible" && document.hasFocus();
      if (browsing) activeMs += Math.min(now - lastTick, 500);
      lastTick = now;
      if (seen.current) return window.clearInterval(timer);
      if (!browsing || document.activeElement?.matches("input, select, textarea, [contenteditable], [aria-expanded='true']")) return;
      if (activeMs >= fallbackAfterMs || (activeMs >= engagedAfterMs && maxProgress >= scrollProgress)) {
        if (Date.now() - readPreferences().dismissedAt >= cooldownMs) open();
        window.clearInterval(timer);
      }
    }

    const timer = window.setInterval(tick, 250);
    trackScroll();
    window.addEventListener("scroll", trackScroll, { passive: true });
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", trackScroll);
    };
  }, [open]);

  return (
    <LeadContext.Provider value={open}>
      {children}
      {dialog && <LeadDialog open={dialog.open} interest={dialog.interest} onDismiss={dismiss} restoreFocus={restoreFocus} />}
    </LeadContext.Provider>
  );
}

export function LeadLink({ children, className, interest, label, onActivate }: {
  children: ReactNode;
  className?: string;
  interest?: LeadInterest;
  label?: string;
  onActivate?: () => void;
}) {
  const open = useContext(LeadContext);
  return (
    <a href="#contact" className={className} aria-label={label} onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(interest, event.currentTarget);
      onActivate?.();
    }}>
      {children}
    </a>
  );
}
