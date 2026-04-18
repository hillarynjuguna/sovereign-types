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

import { z } from "zod";

// ─── Identity ────────────────────────────────────────────────────────────────

export const ProvenanceIdSchema = z.string().uuid();
export type ProvenanceId = z.infer<typeof ProvenanceIdSchema>;

// ─── Envelope ────────────────────────────────────────────────────────────────

/**
 * A provenance envelope wraps any cognitive event with a canonical
 * identity, timestamp, originator, and optional cryptographic proof.
 *
 * Source: CE-Ledger envelope-ops surface + cognitive_provenance model
 * in witness-infrastructure.
 */
export const ProvenanceEnvelopeSchema = z.object({
  id: ProvenanceIdSchema,
  /** ISO-8601 timestamp at emission */
  timestamp: z.string().datetime(),
  /** The system or agent that produced this event */
  source: z.string(),
  /** Canonical event type — must match EventType enum in consuming system */
  eventType: z.string(),
  /** Opaque payload; validated by consuming system */
  payload: z.unknown(),
  /**
   * Optional MerkleTree root hash from CE-Ledger.
   * Present only when the envelope has been committed to the ledger.
   */
  merkleRoot: z.string().optional(),
  /**
   * Optional cryptographic signature (NaCl / tweetnacl).
   * Format: base64(signature) || "." || base64(publicKey)
   */
  signature: z.string().optional(),
  /** Confidence score (0-100) mapped from EnvelopeNode */
  confidence: z.number().min(0).max(100).optional(),
});

export type ProvenanceEnvelope = z.infer<typeof ProvenanceEnvelopeSchema>;

// ─── Lineage ──────────────────────────────────────────────────────────────────

/**
 * A lineage node links an event to its causal predecessors.
 * Implements the CMCP (Cognitive Morphology Consistency Protocol)
 * lineage model from rsps-architecture.
 */
export const LineageNodeSchema = z.object({
  envelopeId: ProvenanceIdSchema,
  parentIds: z.array(ProvenanceIdSchema),
  depth: z.number().int().nonnegative(),
  /** τ-node identifier: the human operator in the loop */
  tauNode: z.string().optional(),
});

export type LineageNode = z.infer<typeof LineageNodeSchema>;

// ─── Ledger Entry ─────────────────────────────────────────────────────────────

export const LedgerEntrySchema = z.object({
  envelope: ProvenanceEnvelopeSchema,
  lineage: LineageNodeSchema,
  /** Drizzle/level store sequence number. Monotonically increasing. */
  seq: z.number().int().nonnegative(),
});

export type LedgerEntry = z.infer<typeof LedgerEntrySchema>;
