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
/**
 * Canonical node identifiers matching the RSPS 6-node model.
 * λ = Claude, φ = GPT, μ = DeepSeek, γ = Gemini, Ω = Perplexity, ξ = Grok
 */
export declare const AgentNodeSchema: z.ZodEnum<{
    lambda: "lambda";
    phi: "phi";
    mu: "mu";
    gamma: "gamma";
    omega: "omega";
    xi: "xi";
    tau: "tau";
}>;
export type AgentNode = z.infer<typeof AgentNodeSchema>;
/**
 * Observable output texture patterns for a model.
 * Used for risk-weighted dispatch (select model whose failure mode
 * is least damaging for the task, not highest capability).
 */
export declare const EpistemicSignatureSchema: z.ZodObject<{
    node: z.ZodEnum<{
        lambda: "lambda";
        phi: "phi";
        mu: "mu";
        gamma: "gamma";
        omega: "omega";
        xi: "xi";
        tau: "tau";
    }>;
    primaryMode: z.ZodEnum<{
        expand: "expand";
        stabilize: "stabilize";
        compress: "compress";
        audit: "audit";
        ground: "ground";
    }>;
    saturationThreshold: z.ZodOptional<z.ZodNumber>;
    failureMode: z.ZodString;
    prohibitedSequences: z.ZodOptional<z.ZodArray<z.ZodArray<z.ZodEnum<{
        lambda: "lambda";
        phi: "phi";
        mu: "mu";
        gamma: "gamma";
        omega: "omega";
        xi: "xi";
        tau: "tau";
    }>>>>;
}, z.core.$strip>;
export type EpistemicSignature = z.infer<typeof EpistemicSignatureSchema>;
/**
 * Every model execution must be recorded as a DPG lineage event.
 * Automatic calibration is prohibited — tauNode is required.
 * Source: cognitive_dispatch_spec (PR #4), DispatchDecisionRecord schema.
 */
export declare const DispatchRecordSchema: z.ZodObject<{
    dispatchId: z.ZodString;
    selectedNode: z.ZodEnum<{
        lambda: "lambda";
        phi: "phi";
        mu: "mu";
        gamma: "gamma";
        omega: "omega";
        xi: "xi";
        tau: "tau";
    }>;
    taskState: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    justification: z.ZodString;
    tauNode: z.ZodString;
    timestamp: z.ZodString;
    trajectoryStep: z.ZodNumber;
}, z.core.$strip>;
export type DispatchRecord = z.infer<typeof DispatchRecordSchema>;
export declare const TrajectoryRiskSchema: z.ZodEnum<{
    BeautifulSelfHypnosis: "BeautifulSelfHypnosis";
    SkyrootOverload: "SkyrootOverload";
    DoubleCompression: "DoubleCompression";
    RecursiveReinforcement: "RecursiveReinforcement";
    TopologicalDrift: "TopologicalDrift";
}>;
export type TrajectoryRisk = z.infer<typeof TrajectoryRiskSchema>;
/**
 * 6-dimensional phase space for cognitive trajectory tracking.
 * Source: cognitive_trajectory_spec (PR #5).
 */
export declare const CognitiveStateSchema: z.ZodObject<{
    coherence: z.ZodNumber;
    grounding: z.ZodNumber;
    expansion: z.ZodNumber;
    constraint: z.ZodNumber;
    recursionDepth: z.ZodNumber;
    externalReferenceRatio: z.ZodNumber;
    fieldTemperature: z.ZodNumber;
}, z.core.$strip>;
export type CognitiveState = z.infer<typeof CognitiveStateSchema>;
//# sourceMappingURL=agents.d.ts.map