/* Minimal event instrumentation (docs/RISK_PLAYBOOK.md, Risk 4).
 * No third-party SDK — console + localStorage only.
 * Funnel: session_started → low_confidence_shown → escalate_clicked →
 * thread_posted → thread_viewed → helpful_marked / answer_upvoted / verdict_set.
 */

const STORAGE_KEY = "orbiq_events";

export function track(event: string, props?: Record<string, unknown>) {
  console.info("[track]", event, props);
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const events: unknown[] = raw ? JSON.parse(raw) : [];
    events.push({ event, props, timestamp: new Date().toISOString() });
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch {
    // localStorage unavailable (private mode/quota) — console record still emitted
  }
}
