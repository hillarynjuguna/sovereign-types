"use strict";
/**
 * Common utility types shared across all portfolio packages.
 *
 * These are not domain-specific — they are primitives that prevent
 * each repo from re-inventing the same base types.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.PageSchema = exports.PaginationSchema = exports.ConfidenceLevelSchema = exports.ISODateTimeSchema = void 0;
exports.ok = ok;
exports.err = err;
exports.isOk = isOk;
const zod_1 = require("zod");
// ─── Timestamps ───────────────────────────────────────────────────────────────
exports.ISODateTimeSchema = zod_1.z.string().datetime();
function ok(value) {
    return { ok: true, value };
}
function err(error) {
    return { ok: false, error };
}
function isOk(r) {
    return r.ok;
}
// ─── Confidence levels (from audit vocabulary) ────────────────────────────────
exports.ConfidenceLevelSchema = zod_1.z.enum(["High", "Medium", "Low"]);
// ─── Pagination ───────────────────────────────────────────────────────────────
exports.PaginationSchema = zod_1.z.object({
    cursor: zod_1.z.string().optional(),
    limit: zod_1.z.number().int().min(1).max(100).default(50),
});
const PageSchema = (itemSchema) => zod_1.z.object({
    items: zod_1.z.array(itemSchema),
    nextCursor: zod_1.z.string().optional(),
    total: zod_1.z.number().int().nonnegative().optional(),
});
exports.PageSchema = PageSchema;
//# sourceMappingURL=common.js.map