"use strict";
/**
 * Provenance contract types.
 *
 * Canonical for: CE-Ledger, witness-infrastructure, integrating-rri
 *
 * These types define the Sovereign Cognitive Provenance model.
 * CE-Ledger is the canonical implementation; these types are extracted
 * from its merkle + tRPC surface to allow other repos to interface
 * without depending on CE-Ledger directly.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerEntrySchema = exports.LineageNodeSchema = exports.ProvenanceEnvelopeSchema = exports.ProvenanceIdSchema = void 0;
const zod_1 = require("zod");
// ─── Identity ────────────────────────────────────────────────────────────────
exports.ProvenanceIdSchema = zod_1.z.string().uuid();
// ─── Envelope ────────────────────────────────────────────────────────────────
/**
 * A provenance envelope wraps any cognitive event with a canonical
 * identity, timestamp, originator, and optional cryptographic proof.
 *
 * Source: CE-Ledger envelope-ops surface + cognitive_provenance model
 * in witness-infrastructure.
 */
exports.ProvenanceEnvelopeSchema = zod_1.z.object({
    id: exports.ProvenanceIdSchema,
    /** ISO-8601 timestamp at emission */
    timestamp: zod_1.z.string().datetime(),
    /** The system or agent that produced this event */
    source: zod_1.z.string(),
    /** Canonical event type — must match EventType enum in consuming system */
    eventType: zod_1.z.string(),
    /** Opaque payload; validated by consuming system */
    payload: zod_1.z.unknown(),
    /**
     * Optional MerkleTree root hash from CE-Ledger.
     * Present only when the envelope has been committed to the ledger.
     */
    merkleRoot: zod_1.z.string().optional(),
    /**
     * Optional cryptographic signature (NaCl / tweetnacl).
     * Format: base64(signature) || "." || base64(publicKey)
     */
    signature: zod_1.z.string().optional(),
    /** Confidence score (0-100) mapped from EnvelopeNode */
    confidence: zod_1.z.number().min(0).max(100).optional(),
});
// ─── Lineage ──────────────────────────────────────────────────────────────────
/**
 * A lineage node links an event to its causal predecessors.
 * Implements the CMCP (Cognitive Morphology Consistency Protocol)
 * lineage model from rsps-architecture.
 */
exports.LineageNodeSchema = zod_1.z.object({
    envelopeId: exports.ProvenanceIdSchema,
    parentIds: zod_1.z.array(exports.ProvenanceIdSchema),
    depth: zod_1.z.number().int().nonnegative(),
    /** τ-node identifier: the human operator in the loop */
    tauNode: zod_1.z.string().optional(),
});
// ─── Ledger Entry ─────────────────────────────────────────────────────────────
exports.LedgerEntrySchema = zod_1.z.object({
    envelope: exports.ProvenanceEnvelopeSchema,
    lineage: exports.LineageNodeSchema,
    /** Drizzle/level store sequence number. Monotonically increasing. */
    seq: zod_1.z.number().int().nonnegative(),
});
//# sourceMappingURL=provenance.js.map