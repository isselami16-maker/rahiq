/**
 * Low-level Meta Pixel loader + tracker.
 *
 * Responsibilities:
 *  - Load fbevents.js exactly once (official browser snippet, typed).
 *  - Initialize the Pixel exactly once (guarded against React re-renders /
 *    Strict Mode double-invocation).
 *  - Provide a single, safe `track()` primitive. No raw `fbq` calls should
 *    exist anywhere else in the app.
 */
import { PIXEL_ID } from "./config";

interface Fbq {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
}

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let initialized = false;

/**
 * Load fbevents.js and initialize the Pixel. Safe to call multiple times and
 * safe to call during SSR (it no-ops when `window` is unavailable).
 */
export function initPixel(): void {
  if (typeof window === "undefined") return;
  if (initialized) return;
  initialized = true;

  if (!window.fbq) {
    let n: Fbq;
    n = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod.apply(n, args);
      else n.queue.push(args);
    } as unknown as Fbq;
    n.queue = [];
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    window.fbq = n;
    if (!window._fbq) window._fbq = n;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    const first = document.getElementsByTagName("script")[0];
    first?.parentNode?.insertBefore(script, first);
  }

  window.fbq?.("init", PIXEL_ID);
}

/** Fire a Meta Standard Event. No-ops safely if the Pixel isn't ready. */
export function track(event: string, params?: Record<string, unknown>): void {
  if (typeof window === "undefined" || !window.fbq) return;
  if (params) window.fbq("track", event, params);
  else window.fbq("track", event);
}
