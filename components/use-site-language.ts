"use client";

import { useSyncExternalStore } from "react";
import type { LeadLanguage } from "@/lib/lead";

const storageKey = "tadup:language";
const changeEvent = "tadup:language-change";
let browserPreference: LeadLanguage = "en";

function readPreference(): LeadLanguage {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === "en" || stored === "fr" || stored === "ar") return stored;
  } catch { /* Use the in-memory preference when storage is unavailable. */ }
  return browserPreference;
}

function subscribe(listener: () => void) {
  window.addEventListener(changeEvent, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(changeEvent, listener);
    window.removeEventListener("storage", listener);
  };
}

export function setSiteLanguage(language: LeadLanguage) {
  browserPreference = language;
  try { localStorage.setItem(storageKey, language); } catch { /* Use the in-memory preference. */ }
  window.dispatchEvent(new Event(changeEvent));
}

export function useSiteLanguage() {
  return useSyncExternalStore<LeadLanguage>(subscribe, readPreference, () => "en");
}
