/**
 * Ended rooms and series retry their archive steps with backoff, and stop after
 * a day instead of keeping an alarm alive forever (for example while R2 is
 * disabled on the account, which fails every archive upload).
 */
export const CLEANUP_RETRY_WINDOW_MS = 24 * 60 * 60 * 1000;

export const CLEANUP_RETRY_MAX_DELAY_MS = 60 * 60 * 1000;

/** Exponential backoff from `baseMs`, capped at an hour. `attempt` counts from 1. */
export function cleanupRetryDelay(attempt: number, baseMs: number): number {
  return Math.min(baseMs * 2 ** Math.max(0, attempt - 1), CLEANUP_RETRY_MAX_DELAY_MS);
}

export interface CleanupFailure {
  firstAt: number;
  attempts: number;
}
