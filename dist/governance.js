"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CognitionFieldSchema = exports.BainbridgeDiagnosticSchema = exports.GovernanceSignalSchema = exports.CanonicalIntentVectorSchema = exports.GovernanceTierSchema = exports.ConsequenceClassSchema = exports.RegulatoryWeightSchema = exports.ImpactScopeSchema = exports.ReversibilitySchema = void 0;
exports.classifyGovernanceTier = classifyGovernanceTier;
exports.projectGovernanceVector = projectGovernanceVector;
exports.projectExecutionVector = projectExecutionVector;
const zod_1 = require("zod");
// ─── ConsequenceClass (Triadic — Canonical) ───────────────────────────────────
/**
 * The canonical triadic ConsequenceClass.
 * Resolves PR #6 A-1: this is the single authoritative definition.
 * The integer enum form is GovernanceTier (see below).
 */
exports.ReversibilitySchema = zod_1.z.enum(["reversible", "partially_reversible", "irreversible"]);
exports.ImpactScopeSchema = zod_1.z.enum(["local", "systemic", "civilizational"]);
exports.RegulatoryWeightSchema = zod_1.z.enum(["advisory", "binding", "constitutional"]);
exports.ConsequenceClassSchema = zod_1.z.object({
    reversibility: exports.ReversibilitySchema,
    impactScope: exports.ImpactScopeSchema,
    regulatoryWeight: exports.RegulatoryWeightSchema,
});
// ─── GovernanceTier (Derived Integer Enum) ────────────────────────────────────
/**
 * Derived from ConsequenceClass via total mapping function.
 * Resolves PR #6 A-1: integer enum renamed from ConsequenceClass to GovernanceTier.
 * Two independent implementers using this mapping will produce identical dispatch routing.
 */
exports.GovernanceTierSchema = zod_1.z.enum(["TIER_0", "TIER_1", "TIER_2", "TIER_3"]);
/**
 * Total mapping function: ConsequenceClass → GovernanceTier.
 * Deterministic over all 27 triadic states.
 */
function classifyGovernanceTier(cc) {
    if (cc.reversibility === "irreversible" && cc.impactScope === "civilizational")
        return "TIER_3";
    if (cc.reversibility === "irreversible" && cc.impactScope === "systemic")
        return "TIER_2";
    if (cc.reversibility === "irreversible" || cc.impactScope === "systemic")
        return "TIER_1";
    return "TIER_0";
}
// ─── CanonicalIntentVector (Union — Resolves PR #6 A-2) ─────────────────────
/**
 * The unified IntentVector. Resolves PR #6 A-2.
 * Merges the governance fields (event_grammar) and execution fields
 * (technical_reference) into a single schema.
 * Use projection functions to extract each subset.
 */
exports.CanonicalIntentVectorSchema = zod_1.z.object({
    // Provenance layer
    intentId: zod_1.z.string().uuid(),
    originNode: zod_1.z.string(),
    timestamp: zod_1.z.string().datetime(),
    // Governance layer (from event_grammar)
    consequenceClass: exports.ConsequenceClassSchema,
    governanceTier: exports.GovernanceTierSchema,
    authorizationChain: zod_1.z.array(zod_1.z.string()),
    // Execution layer (from technical_reference)
    taskType: zod_1.z.string(),
    targetSystem: zod_1.z.string(),
    executionPriority: zod_1.z.number().int().min(0).max(10),
    /** Derived from consequenceClass.reversibility — cannot diverge */
    reversibility: exports.ReversibilitySchema,
});
/** Project governance fields only */
function projectGovernanceVector(v) {
    return {
        intentId: v.intentId,
        consequenceClass: v.consequenceClass,
        governanceTier: v.governanceTier,
        authorizationChain: v.authorizationChain,
    };
}
/** Project execution fields only */
function projectExecutionVector(v) {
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
exports.GovernanceSignalSchema = zod_1.z.enum([
    "GOVERNANCE_THEATER", // policy statements without operational change
    "BEHAVIORAL_LAYER_EXPOSURE", // actual operational changes evidenced in behavior
    "BAINBRIDGE_WARNING", // transparency masks decreased reliability
]);
exports.BainbridgeDiagnosticSchema = zod_1.z.object({
    subjectId: zod_1.z.string(),
    signal: exports.GovernanceSignalSchema,
    evidenceSurface: zod_1.z.array(zod_1.z.string()),
    timestamp: zod_1.z.string().datetime(),
    /** Free-text rationale grounded in observed behavior, not policy claims */
    rationale: zod_1.z.string(),
});
// ─── DCFB: Distributed Cognition Primitives ───────────────────────────────────
/**
 * The Distributed Cognition Fear Bypass unit of analysis.
 * Source: dcfb/GOVERNANCE_PRIMITIVES.md
 * Intelligence is distributed across the human-AI field, not the individual.
 */
exports.CognitionFieldSchema = zod_1.z.object({
    fieldId: zod_1.z.string().uuid(),
    participants: zod_1.z.array(zod_1.z.string()),
    /** Whether the field has crossed the threshold of distributed coherence */
    isCoherent: zod_1.z.boolean(),
    coherenceScore: zod_1.z.number().min(0).max(1),
});
//# sourceMappingURL=governance.js.map