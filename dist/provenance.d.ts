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
export declare const ProvenanceIdSchema: z.ZodString;
export type ProvenanceId = z.infer<typeof ProvenanceIdSchema>;
/**
 * A provenance envelope wraps any cognitive event with a canonical
 * identity, timestamp, originator, and optional cryptographic proof.
 *
 * Source: CE-Ledger envelope-ops surface + cognitive_provenance model
 * in witness-infrastructure.
 */
export declare const ProvenanceEnvelopeSchema: z.ZodObject<{
    id: z.ZodString;
    timestamp: z.ZodString;
    source: z.ZodString;
    eventType: z.ZodString;
    payload: z.ZodUnknown;
    merkleRoot: z.ZodOptional<z.ZodString>;
    signature: z.ZodOptional<z.ZodString>;
    confidence: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type ProvenanceEnvelope = z.infer<typeof ProvenanceEnvelopeSchema>;
/**
 * A lineage node links an event to its causal predecessors.
 * Implements the CMCP (Cognitive Morphology Consistency Protocol)
 * lineage model from rsps-architecture.
 */
export declare const LineageNodeSchema: z.ZodObject<{
    envelopeId: z.ZodString;
    parentIds: z.ZodArray<z.ZodString>;
    depth: z.ZodNumber;
    tauNode: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type LineageNode = z.infer<typeof LineageNodeSchema>;
export declare const LedgerEntrySchema: z.ZodObject<{
    envelope: z.ZodObject<{
        id: z.ZodString;
        timestamp: z.ZodString;
        source: z.ZodString;
        eventType: z.ZodString;
        payload: z.ZodUnknown;
        merkleRoot: z.ZodOptional<z.ZodString>;
        signature: z.ZodOptional<z.ZodString>;
        confidence: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    lineage: z.ZodObject<{
        envelopeId: z.ZodString;
        parentIds: z.ZodArray<z.ZodString>;
        depth: z.ZodNumber;
        tauNode: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    seq: z.ZodNumber;
}, z.core.$strip>;
export type LedgerEntry = z.infer<typeof LedgerEntrySchema>;
//# sourceMappingURL=provenance.d.ts.map