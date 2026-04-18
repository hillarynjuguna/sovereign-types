/**
 * @sovereign/types — Canonical contract layer
 *
 * This is the single source of truth for all cross-repo schemas.
 * Three bridges:
 *   1. CE-Ledger provenance  → ./provenance
 *   2. RSPS agent dispatch   → ./agents
 *   3. Governance primitives → ./governance
 *
 * All consuming repos import from here. Types do not live in apps.
 */
export * from "./provenance";
export * from "./agents";
export * from "./governance";
export * from "./common";
//# sourceMappingURL=index.d.ts.map