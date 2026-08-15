/**
 * Meta Pixel configuration — single source of truth.
 *
 * The Pixel ID is read from the Vite public env var `VITE_META_PIXEL_ID` when
 * present, otherwise it falls back to the current production Pixel ID.
 * Keeping the ID and currency here makes the whole tracking module portable to
 * another website with a one-line change.
 */
const ENV_PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID as string | undefined)?.trim();

/** The active Meta Pixel ID. */
export const PIXEL_ID: string = ENV_PIXEL_ID || "886844317516110";

/** RAHIQ operates in Algerian Dinar. Meta expects the ISO code, not "DA". */
export const CURRENCY = "DZD";
