import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import { useCookieConsent } from "./cookieConsentState";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function CookieConsent() {
  const reduce = useReducedMotion();
  const {
    preferences,
    hasResponded,
    settingsOpen,
    acceptAll,
    rejectNonEssential,
    savePreferences,
    openSettings,
    closeSettings,
  } = useCookieConsent();

  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const analyticsId = useId();
  const marketingId = useId();

  useEffect(() => {
    if (settingsOpen) {
      setAnalytics(preferences?.analytics ?? false);
      setMarketing(preferences?.marketing ?? false);
    }
  }, [settingsOpen, preferences]);

  useMenuDialog(settingsOpen, panelRef, closeSettings);

  return (
    <>
      <AnimatePresence>
        {!hasResponded && !settingsOpen && (
          <motion.aside
            role="region"
            aria-label="Cookie consent"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: EXPO_OUT }}
            className="fixed inset-x-0 bottom-0 z-[90] p-[var(--gutter)] sm:p-5"
          >
            <div className="mx-auto flex w-full max-w-[var(--max-w)] flex-col gap-5 rounded-[var(--radius-card)] border border-border bg-card p-5 text-card-foreground shadow-[0_1.5rem_3rem_-1.5rem_color-mix(in_srgb,var(--deep)_85%,transparent)] sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
              <div className="flex min-w-0 flex-col gap-2">
                <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                  Privacy &amp; cookies
                </p>
                <p className="max-w-[58ch] text-pretty text-[length:var(--text-small)] leading-[1.55] text-card-foreground/90">
                  This site uses strictly necessary browser storage to remember your privacy choices. No analytics or advertising cookies are active. You can accept, reject optional categories, or manage preferences anytime — see our{" "}
                  <Link to="/cookie-policy" className="underline underline-offset-4 transition-opacity hover:opacity-75">
                    Cookie Policy
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy-policy" className="underline underline-offset-4 transition-opacity hover:opacity-75">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
                <button
                  type="button"
                  onClick={rejectNonEssential}
                  className="btn-secondary min-h-11 flex-1 whitespace-nowrap sm:flex-none"
                >
                  <span className="btn-label">Reject non-essential</span>
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="btn-secondary min-h-11 flex-1 whitespace-nowrap sm:flex-none"
                >
                  <span className="btn-label">Accept all cookies</span>
                </button>
                <button
                  type="button"
                  onClick={openSettings}
                  className="btn-primary min-h-11 w-full whitespace-nowrap sm:w-auto"
                >
                  <span className="btn-label">Manage preferences</span>
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {settingsOpen && (
          <motion.div
            key="cookie-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeSettings}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EXPO_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90svh] w-full max-w-[38rem] flex-col gap-5 overflow-y-auto rounded-[var(--radius-card)] border border-border bg-card p-6 text-card-foreground shadow-[0_2rem_4rem_-1.5rem_rgba(0,0,0,0.75)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                <div className="flex flex-col gap-1.5">
                  <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                    Cookie preferences
                  </p>
                  <h2 id={titleId} className="text-[length:var(--text-h3)] leading-[1.05]">
                    Manage storage choices
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeSettings}
                  aria-label="Close cookie preferences"
                  className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-button)] border border-border text-card-foreground transition-colors hover:border-foreground"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <p className="text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                We only store what is required to remember your preference. No tracking or advertising tools are currently installed on this website. Optional toggles below remain off unless you choose to opt in.
              </p>

              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-4 rounded-[var(--radius-card)] border border-border bg-background/60 p-4">
                  <div className="flex flex-col gap-1">
                    <p className="text-[length:var(--text-body)] font-semibold text-foreground">
                      Strictly necessary
                    </p>
                    <p className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                      Saves your cookie consent choice locally in your browser so the notice does not reappear on every page visit.
                    </p>
                  </div>
                  <span className="shrink-0 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                    Always on
                  </span>
                </div>

                <label
                  htmlFor={analyticsId}
                  className="flex cursor-pointer items-start justify-between gap-4 rounded-[var(--radius-card)] border border-border bg-background/40 p-4 transition-colors hover:border-foreground/40"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-[length:var(--text-body)] font-semibold text-foreground">
                      Analytics (not currently used)
                    </span>
                    <span className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                      Reserved for future privacy-respecting site measurement. No analytics script is active today.
                    </span>
                  </div>
                  <input
                    id={analyticsId}
                    type="checkbox"
                    checked={analytics}
                    onChange={(e) => setAnalytics(e.target.checked)}
                    className="mt-1 size-5 shrink-0 accent-[var(--accent)]"
                  />
                </label>

                <label
                  htmlFor={marketingId}
                  className="flex cursor-pointer items-start justify-between gap-4 rounded-[var(--radius-card)] border border-border bg-background/40 p-4 transition-colors hover:border-foreground/40"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-[length:var(--text-body)] font-semibold text-foreground">
                      Marketing (not currently used)
                    </span>
                    <span className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                      Reserved for future advertising or remarketing tags. None are installed or loaded on this site.
                    </span>
                  </div>
                  <input
                    id={marketingId}
                    type="checkbox"
                    checked={marketing}
                    onChange={(e) => setMarketing(e.target.checked)}
                    className="mt-1 size-5 shrink-0 accent-[var(--accent)]"
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={rejectNonEssential}
                  className="btn-secondary min-h-11"
                >
                  <span className="btn-label">Reject non-essential</span>
                </button>
                <button
                  type="button"
                  onClick={() => savePreferences({ analytics, marketing })}
                  className="btn-primary min-h-11"
                >
                  <span className="btn-label">Save preferences</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
