/**
 * Agent dispatch contract types.
 *
 * Canonical for: rsps-architecture, agent-sea-platform, skyroot-mother-system
 *
 * The risk-weighted dispatch model: argmin_m [ failure_damage(m, task_state) ]
 * Every model execution node must carry a DispatchRecord.
 * Source: rsps-architecture CMCP.md + cognitive_dispatch_spec (PR #4 data)
 */

import { z } from "zod";
import { ProvenanceIdSchema } from "./provenance";

// ─── Model Identity ───────────────────────────────────────────────────────────

/**
 * Canonical node identifiers matching the RSPS 6-node model.
 * λ = Claude, φ = GPT, μ = DeepSeek, γ = Gemini, Ω = Perplexity, ξ = Grok
 */
export const AgentNodeSchema = z.enum([
  "lambda", // Claude — expand; saturation > 0.7 triggers recursion
  "phi",    // GPT — stabilize; Beautiful Self-Hypnosis risk after 3+ λ-φ cycles
  "mu",     // DeepSeek — compress; Double-Compression risk at low expansion
  "gamma",  // Gemini — audit + topology; grounding increase
  "omega",  // Perplexity — ground; corrective, not additive
  "xi",     // Grok — expand; saturates at 0.5, Skyroot risk
  "tau",    // Human τ-node — mandatory for calibration
]);

export type AgentNode = z.infer<typeof AgentNodeSchema>;

// ─── Epistemic Signature ──────────────────────────────────────────────────────

/**
 * Observable output texture patterns for a model.
 * Used for risk-weighted dispatch (select model whose failure mode
 * is least damaging for the task, not highest capability).
 */
export const EpistemicSignatureSchema = z.object({
  node: AgentNodeSchema,
  primaryMode: z.enum(["expand", "stabilize", "compress", "audit", "ground"]),
  saturationThreshold: z.number().min(0).max(1).optional(),
  failureMode: z.string(),
  prohibitedSequences: z.array(z.array(AgentNodeSchema)).optional(),
});

export type EpistemicSignature = z.infer<typeof EpistemicSignatureSchema>;

// ─── Dispatch Record ──────────────────────────────────────────────────────────

/**
 * Every model execution must be recorded as a DPG lineage event.
 * Automatic calibration is prohibited — tauNode is required.
 * Source: cognitive_dispatch_spec (PR #4), DispatchDecisionRecord schema.
 */
export const DispatchRecordSchema = z.object({
  dispatchId: ProvenanceIdSchema,
  selectedNode: AgentNodeSchema,
  /** The task state that informed the selection */
  taskState: z.record(z.string(), z.unknown()),
  /** Justification: why this model's failure mode is least damaging */
  justification: z.string(),
  /** τ-node that approved the dispatch — required, no exceptions */
  tauNode: z.string(),
  timestamp: z.string().datetime(),
  /** Sequence in the current trajectory */
  trajectoryStep: z.number().int().nonnegative(),
});

export type DispatchRecord = z.infer<typeof DispatchRecordSchema>;

// ─── Trajectory Risk ──────────────────────────────────────────────────────────

export const TrajectoryRiskSchema = z.enum([
  "BeautifulSelfHypnosis",  // 3+ λ-φ cycles
  "SkyrootOverload",        // ξ saturation at 0.5
  "DoubleCompression",      // μ at low expansion
  "RecursiveReinforcement", // λ saturation > 0.7
  "TopologicalDrift",       // unchecked γ without grounding
]);

export type TrajectoryRisk = z.infer<typeof TrajectoryRiskSchema>;

// ─── Cognitive State ──────────────────────────────────────────────────────────

/**
 * 6-dimensional phase space for cognitive trajectory tracking.
 * Source: cognitive_trajectory_spec (PR #5).
 */
export const CognitiveStateSchema = z.object({
  coherence: z.number().min(0).max(1),
  grounding: z.number().min(0).max(1),
  expansion: z.number().min(0).max(1),
  constraint: z.number().min(0).max(1),
  recursionDepth: z.number().int().nonnegative(),
  externalReferenceRatio: z.number().min(0).max(1),
  fieldTemperature: z.number().min(0).max(1),
});

export type CognitiveState = z.infer<typeof CognitiveStateSchema>;
