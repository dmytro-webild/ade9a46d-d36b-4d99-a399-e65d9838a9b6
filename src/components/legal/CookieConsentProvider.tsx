import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  CONSENT_VERSION,
  CookieConsentContext,
  STORAGE_KEY,
  type CookieConsentContextValue,
  type CookiePreferences,
} from "./cookieConsentState";

function readStoredPreferences(): CookiePreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (
      parsed.version !== CONSENT_VERSION ||
      typeof parsed.analytics !== "boolean" ||
      typeof parsed.marketing !== "boolean" ||
      typeof parsed.updatedAt !== "string"
    ) {
      return null;
    }
    return {
      version: CONSENT_VERSION,
      necessary: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      updatedAt: parsed.updatedAt,
    };
  } catch {
    return null;
  }
}

function writeStoredPreferences(next: CookiePreferences) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage may be unavailable in private browsing or restricted sandboxes.
  }
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<CookiePreferences | null>(null);
  const [ready, setReady] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    setPreferences(readStoredPreferences());
    setReady(true);
  }, []);

  const persist = useCallback((analytics: boolean, marketing: boolean) => {
    const next: CookiePreferences = {
      version: CONSENT_VERSION,
      necessary: true,
      analytics,
      marketing,
      updatedAt: new Date().toISOString(),
    };
    writeStoredPreferences(next);
    setPreferences(next);
    setSettingsOpen(false);
  }, []);

  const acceptAll = useCallback(() => persist(true, true), [persist]);
  const rejectNonEssential = useCallback(() => persist(false, false), [persist]);
  const savePreferences = useCallback(
    (next: { analytics: boolean; marketing: boolean }) => persist(next.analytics, next.marketing),
    [persist],
  );
  const openSettings = useCallback(() => setSettingsOpen(true), []);
  const closeSettings = useCallback(() => setSettingsOpen(false), []);

  const value = useMemo<CookieConsentContextValue>(
    () => ({
      preferences,
      hasResponded: !ready || preferences !== null,
      settingsOpen,
      acceptAll,
      rejectNonEssential,
      savePreferences,
      openSettings,
      closeSettings,
    }),
    [preferences, ready, settingsOpen, acceptAll, rejectNonEssential, savePreferences, openSettings, closeSettings],
  );

  return <CookieConsentContext.Provider value={value}>{children}</CookieConsentContext.Provider>;
}
