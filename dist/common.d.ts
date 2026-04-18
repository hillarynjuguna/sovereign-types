/**
 * Common utility types shared across all portfolio packages.
 *
 * These are not domain-specific — they are primitives that prevent
 * each repo from re-inventing the same base types.
 */
import { z } from "zod";
export declare const ISODateTimeSchema: z.ZodString;
export type ISODateTime = z.infer<typeof ISODateTimeSchema>;
export type Ok<T> = {
    ok: true;
    value: T;
};
export type Err<E = string> = {
    ok: false;
    error: E;
};
export type Result<T, E = string> = Ok<T> | Err<E>;
export declare function ok<T>(value: T): Ok<T>;
export declare function err<E = string>(error: E): Err<E>;
export declare function isOk<T, E>(r: Result<T, E>): r is Ok<T>;
export declare const ConfidenceLevelSchema: z.ZodEnum<{
    High: "High";
    Medium: "Medium";
    Low: "Low";
}>;
export type ConfidenceLevel = z.infer<typeof ConfidenceLevelSchema>;
export declare const PaginationSchema: z.ZodObject<{
    cursor: z.ZodOptional<z.ZodString>;
    limit: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
export type Pagination = z.infer<typeof PaginationSchema>;
export declare const PageSchema: <T extends z.ZodTypeAny>(itemSchema: T) => z.ZodObject<{
    items: z.ZodArray<T>;
    nextCursor: z.ZodOptional<z.ZodString>;
    total: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
//# sourceMappingURL=common.d.ts.map