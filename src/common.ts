/**
 * Common utility types shared across all portfolio packages.
 *
 * These are not domain-specific — they are primitives that prevent
 * each repo from re-inventing the same base types.
 */

import { z } from "zod";

// ─── Timestamps ───────────────────────────────────────────────────────────────

export const ISODateTimeSchema = z.string().datetime();
export type ISODateTime = z.infer<typeof ISODateTimeSchema>;

// ─── Result type (no-throw pattern) ──────────────────────────────────────────

export type Ok<T> = { ok: true; value: T };
export type Err<E = string> = { ok: false; error: E };
export type Result<T, E = string> = Ok<T> | Err<E>;

export function ok<T>(value: T): Ok<T> {
  return { ok: true, value };
}

export function err<E = string>(error: E): Err<E> {
  return { ok: false, error };
}

export function isOk<T, E>(r: Result<T, E>): r is Ok<T> {
  return r.ok;
}

// ─── Confidence levels (from audit vocabulary) ────────────────────────────────

export const ConfidenceLevelSchema = z.enum(["High", "Medium", "Low"]);
export type ConfidenceLevel = z.infer<typeof ConfidenceLevelSchema>;

// ─── Pagination ───────────────────────────────────────────────────────────────

export const PaginationSchema = z.object({
  cursor: z.string().optional(),
  limit: z.number().int().min(1).max(100).default(50),
});

export type Pagination = z.infer<typeof PaginationSchema>;

export const PageSchema = <T extends z.ZodTypeAny>(itemSchema: T) =>
  z.object({
    items: z.array(itemSchema),
    nextCursor: z.string().optional(),
    total: z.number().int().nonnegative().optional(),
  });
