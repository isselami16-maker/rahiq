/**
 * Public API for the isolated Meta tracking module.
 *
 * Usage across the app:
 *   import { meta } from "@/lib/meta";
 *   meta.init();
 *   meta.pageView();
 *   meta.viewContent({ ... });
 *   meta.initiateCheckout({ ... });
 *   meta.purchase({ ... });
 *
 * This is the ONLY entry point components should import from. No component
 * should ever touch `fbq` directly.
 */
import { initPixel } from "./pixel";
import { pageView, viewContent, initiateCheckout, purchase } from "./events";

export { PIXEL_ID, CURRENCY } from "./config";

export const meta = {
  init: initPixel,
  pageView,
  viewContent,
  initiateCheckout,
  purchase,
} as const;
