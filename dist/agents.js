"use strict";
/**
 * Agent dispatch contract types.
 *
 * Canonical for: rsps-architecture, agent-sea-platform, skyroot-mother-system
 *
 * The risk-weighted dispatch model: argmin_m [ failure_damage(m, task_state) ]
 * Every model execution node must carry a DispatchRecord.
 * Source: rsps-architecture CMCP.md + cognitive_dispatch_spec (PR #4 data)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CognitiveStateSchema = exports.TrajectoryRiskSchema = exports.DispatchRecordSchema = exports.EpistemicSignatureSchema = exports.AgentNodeSchema = void 0;
const zod_1 = require("zod");
const provenance_1 = require("./provenance");
// ─── Model Identity ───────────────────────────────────────────────────────────
/**
 * Canonical node identifiers matching the RSPS 6-node model.
 * λ = Claude, φ = GPT, μ = DeepSeek, γ = Gemini, Ω = Perplexity, ξ = Grok
 */
exports.AgentNodeSchema = zod_1.z.enum([
    "lambda", // Claude — expand; saturation > 0.7 triggers recursion
    "phi", // GPT — stabilize; Beautiful Self-Hypnosis risk after 3+ λ-φ cycles
    "mu", // DeepSeek — compress; Double-Compression risk at low expansion
    "gamma", // Gemini — audit + topology; grounding increase
    "omega", // Perplexity — ground; corrective, not additive
    "xi", // Grok — expand; saturates at 0.5, Skyroot risk
    "tau", // Human τ-node — mandatory for calibration
]);
// ─── Epistemic Signature ──────────────────────────────────────────────────────
/**
 * Observable output texture patterns for a model.
 * Used for risk-weighted dispatch (select model whose failure mode
 * is least damaging for the task, not highest capability).
 */
exports.EpistemicSignatureSchema = zod_1.z.object({
    node: exports.AgentNodeSchema,
    primaryMode: zod_1.z.enum(["expand", "stabilize", "compress", "audit", "ground"]),
    saturationThreshold: zod_1.z.number().min(0).max(1).optional(),
    failureMode: zod_1.z.string(),
    prohibitedSequences: zod_1.z.array(zod_1.z.array(exports.AgentNodeSchema)).optional(),
});
// ─── Dispatch Record ──────────────────────────────────────────────────────────
/**
 * Every model execution must be recorded as a DPG lineage event.
 * Automatic calibration is prohibited — tauNode is required.
 * Source: cognitive_dispatch_spec (PR #4), DispatchDecisionRecord schema.
 */
exports.DispatchRecordSchema = zod_1.z.object({
    dispatchId: provenance_1.ProvenanceIdSchema,
    selectedNode: exports.AgentNodeSchema,
    /** The task state that informed the selection */
    taskState: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()),
    /** Justification: why this model's failure mode is least damaging */
    justification: zod_1.z.string(),
    /** τ-node that approved the dispatch — required, no exceptions */
    tauNode: zod_1.z.string(),
    timestamp: zod_1.z.string().datetime(),
    /** Sequence in the current trajectory */
    trajectoryStep: zod_1.z.number().int().nonnegative(),
});
// ─── Trajectory Risk ──────────────────────────────────────────────────────────
exports.TrajectoryRiskSchema = zod_1.z.enum([
    "BeautifulSelfHypnosis", // 3+ λ-φ cycles
    "SkyrootOverload", // ξ saturation at 0.5
    "DoubleCompression", // μ at low expansion
    "RecursiveReinforcement", // λ saturation > 0.7
    "TopologicalDrift", // unchecked γ without grounding
]);
// ─── Cognitive State ──────────────────────────────────────────────────────────
/**
 * 6-dimensional phase space for cognitive trajectory tracking.
 * Source: cognitive_trajectory_spec (PR #5).
 */
exports.CognitiveStateSchema = zod_1.z.object({
    coherence: zod_1.z.number().min(0).max(1),
    grounding: zod_1.z.number().min(0).max(1),
    expansion: zod_1.z.number().min(0).max(1),
    constraint: zod_1.z.number().min(0).max(1),
    recursionDepth: zod_1.z.number().int().nonnegative(),
    externalReferenceRatio: zod_1.z.number().min(0).max(1),
    fieldTemperature: zod_1.z.number().min(0).max(1),
});
//# sourceMappingURL=agents.js.map