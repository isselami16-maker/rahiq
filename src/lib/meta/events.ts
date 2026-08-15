/**
 * Meta Standard Events for the RAHIQ order flow.
 *
 * These are the only tracking calls the application should use. Each function
 * builds the correct Standard Event parameters from real business data.
 * There is intentionally no AddToCart — RAHIQ has no cart.
 */
import { track } from "./pixel";
import { CURRENCY } from "./config";

const PURCHASE_KEY_PREFIX = "rahiq-meta-purchase:";

/** PageView — fired on page load / route change. */
export function pageView(): void {
  track("PageView");
}

/** ViewContent — fired when a customer meaningfully views an offer page. */
export function viewContent(offer: { id: string; name: string; value: number }): void {
  track("ViewContent", {
    content_ids: [offer.id],
    content_name: offer.name,
    content_type: "product",
    value: offer.value,
    currency: CURRENCY,
  });
}

/** InitiateCheckout — fired when the customer actually starts the order. */
export function initiateCheckout(info: {
  id: string;
  name: string;
  quantity: number;
  value: number;
}): void {
  track("InitiateCheckout", {
    content_ids: [info.id],
    content_name: info.name,
    content_type: "product",
    num_items: info.quantity,
    value: info.value,
    currency: CURRENCY,
  });
}

/**
 * Purchase — the primary conversion event.
 *
 * Deduplicated by the unique Order Reference using sessionStorage, so a refresh
 * or re-render can never fire a second Purchase for the same order.
 */
export function purchase(info: {
  reference: string;
  offerId: string;
  offerName: string;
  quantity: number;
  value: number;
}): void {
  if (typeof window === "undefined") return;

  const key = PURCHASE_KEY_PREFIX + info.reference;
  try {
    if (window.sessionStorage.getItem(key)) return; // already tracked for this order
    window.sessionStorage.setItem(key, "1");
  } catch {
    // sessionStorage unavailable — proceed and track once for this call.
  }

  track("Purchase", {
    content_ids: [info.offerId],
    content_name: info.offerName,
    content_type: "product",
    num_items: info.quantity,
    value: info.value,
    currency: CURRENCY,
  });
}
