/**
 * Governance primitives contract types.
 *
 * Canonical for: ai-governance-coherence-architecture, bainbridge-warning,
 *               dcfb, hillary-njuguna-intelligence-site
 *
 * These types make the governance theory executable.
 * Source: ai-governance-coherence-architecture (PRs #3–#6),
 *         bainbridge-warning FRAMEWORK.md,
 *         dcfb GOVERNANCE_PRIMITIVES.md
 */

import { z } from "zod";

// ─── ConsequenceClass (Triadic — Canonical) ───────────────────────────────────

/**
 * The canonical triadic ConsequenceClass.
 * Resolves PR #6 A-1: this is the single authoritative definition.
 * The integer enum form is GovernanceTier (see below).
 */
export const ReversibilitySchema = z.enum(["reversible", "partially_reversible", "irreversible"]);
export const ImpactScopeSchema = z.enum(["local", "systemic", "civilizational"]);
export const RegulatoryWeightSchema = z.enum(["advisory", "binding", "constitutional"]);

export const ConsequenceClassSchema = z.object({
  reversibility: ReversibilitySchema,
  impactScope: ImpactScopeSchema,
  regulatoryWeight: RegulatoryWeightSchema,
});

export type ConsequenceClass = z.infer<typeof ConsequenceClassSchema>;

// ─── GovernanceTier (Derived Integer Enum) ────────────────────────────────────

/**
 * Derived from ConsequenceClass via total mapping function.
 * Resolves PR #6 A-1: integer enum renamed from ConsequenceClass to GovernanceTier.
 * Two independent implementers using this mapping will produce identical dispatch routing.
 */
export const GovernanceTierSchema = z.enum(["TIER_0", "TIER_1", "TIER_2", "TIER_3"]);
export type GovernanceTier = z.infer<typeof GovernanceTierSchema>;

/**
 * Total mapping function: ConsequenceClass → GovernanceTier.
 * Deterministic over all 27 triadic states.
 */
export function classifyGovernanceTier(cc: ConsequenceClass): GovernanceTier {
  if (cc.reversibility === "irreversible" && cc.impactScope === "civilizational") return "TIER_3";
  if (cc.reversibility === "irreversible" && cc.impactScope === "systemic") return "TIER_2";
  if (cc.reversibility === "irreversible" || cc.impactScope === "systemic") return "TIER_1";
  return "TIER_0";
}

// ─── CanonicalIntentVector (Union — Resolves PR #6 A-2) ─────────────────────

/**
 * The unified IntentVector. Resolves PR #6 A-2.
 * Merges the governance fields (event_grammar) and execution fields
 * (technical_reference) into a single schema.
 * Use projection functions to extract each subset.
 */
export const CanonicalIntentVectorSchema = z.object({
  // Provenance layer
  intentId: z.string().uuid(),
  originNode: z.string(),
  timestamp: z.string().datetime(),

  // Governance layer (from event_grammar)
  consequenceClass: ConsequenceClassSchema,
  governanceTier: GovernanceTierSchema,
  authorizationChain: z.array(z.string()),

  // Execution layer (from technical_reference)
  taskType: z.string(),
  targetSystem: z.string(),
  executionPriority: z.number().int().min(0).max(10),
  /** Derived from consequenceClass.reversibility — cannot diverge */
  reversibility: ReversibilitySchema,
});

export type CanonicalIntentVector = z.infer<typeof CanonicalIntentVectorSchema>;

/** Project governance fields only */
export function projectGovernanceVector(v: CanonicalIntentVector) {
  return {
    intentId: v.intentId,
    consequenceClass: v.consequenceClass,
    governanceTier: v.governanceTier,
    authorizationChain: v.authorizationChain,
  };
}

/** Project execution fields only */
export function projectExecutionVector(v: CanonicalIntentVector) {
  return {
    intentId: v.intentId,
    taskType: v.taskType,
    targetSystem: v.targetSystem,
    executionPriority: v.executionPriority,
    reversibility: v.reversibility, // derived, never set independently
  };
}

// ─── Bainbridge Diagnostic ────────────────────────────────────────────────────

/**
 * The Bainbridge Warning framework primitives.
 * Source: bainbridge-warning/FRAMEWORK.md
 * Distinguishes governance theater from behavioral layer exposure.
 */
export const GovernanceSignalSchema = z.enum([
  "GOVERNANCE_THEATER",        // policy statements without operational change
  "BEHAVIORAL_LAYER_EXPOSURE", // actual operational changes evidenced in behavior
  "BAINBRIDGE_WARNING",        // transparency masks decreased reliability
]);

export type GovernanceSignal = z.infer<typeof GovernanceSignalSchema>;

export const BainbridgeDiagnosticSchema = z.object({
  subjectId: z.string(),
  signal: GovernanceSignalSchema,
  evidenceSurface: z.array(z.string()),
  timestamp: z.string().datetime(),
  /** Free-text rationale grounded in observed behavior, not policy claims */
  rationale: z.string(),
});

export type BainbridgeDiagnostic = z.infer<typeof BainbridgeDiagnosticSchema>;

// ─── DCFB: Distributed Cognition Primitives ───────────────────────────────────

/**
 * The Distributed Cognition Fear Bypass unit of analysis.
 * Source: dcfb/GOVERNANCE_PRIMITIVES.md
 * Intelligence is distributed across the human-AI field, not the individual.
 */
export const CognitionFieldSchema = z.object({
  fieldId: z.string().uuid(),
  participants: z.array(z.string()),
  /** Whether the field has crossed the threshold of distributed coherence */
  isCoherent: z.boolean(),
  coherenceScore: z.number().min(0).max(1),
});

export type CognitionField = z.infer<typeof CognitionFieldSchema>;
