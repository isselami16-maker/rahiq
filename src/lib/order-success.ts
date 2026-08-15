/**
 * Client-side successful-order state.
 *
 * A completed order is handed from the OrderForm to the /order-success page
 * via sessionStorage — no database, no server storage. The unique Order
 * Reference also drives Purchase deduplication in the Meta module.
 */
export type CompletedOrder = {
  reference: string;
  offerId: string;
  offerName: string;
  quantity: number;
  unitPrice: number;
  deliveryPrice: number;
  total: number;
};

const STORAGE_KEY = "rahiq-last-order";

/** Generate a unique, human-readable order reference, e.g. "RAHIQ-1A2B3C4D". */
export function generateOrderReference(): string {
  const time = Date.now().toString(36).toUpperCase().slice(-4);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 6);
  return `RAHIQ-${time}${rand}`;
}

/** Persist the completed order for the success page (current tab session). */
export function saveCompletedOrder(order: CompletedOrder): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  } catch {
    // Ignore storage failures — the Purchase event has already fired.
  }
}

/** Read the completed order on the success page. Returns null when absent. */
export function loadCompletedOrder(): CompletedOrder | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CompletedOrder) : null;
  } catch {
    return null;
  }
}
