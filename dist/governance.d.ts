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
/**
 * The canonical triadic ConsequenceClass.
 * Resolves PR #6 A-1: this is the single authoritative definition.
 * The integer enum form is GovernanceTier (see below).
 */
export declare const ReversibilitySchema: z.ZodEnum<{
    reversible: "reversible";
    partially_reversible: "partially_reversible";
    irreversible: "irreversible";
}>;
export declare const ImpactScopeSchema: z.ZodEnum<{
    local: "local";
    systemic: "systemic";
    civilizational: "civilizational";
}>;
export declare const RegulatoryWeightSchema: z.ZodEnum<{
    advisory: "advisory";
    binding: "binding";
    constitutional: "constitutional";
}>;
export declare const ConsequenceClassSchema: z.ZodObject<{
    reversibility: z.ZodEnum<{
        reversible: "reversible";
        partially_reversible: "partially_reversible";
        irreversible: "irreversible";
    }>;
    impactScope: z.ZodEnum<{
        local: "local";
        systemic: "systemic";
        civilizational: "civilizational";
    }>;
    regulatoryWeight: z.ZodEnum<{
        advisory: "advisory";
        binding: "binding";
        constitutional: "constitutional";
    }>;
}, z.core.$strip>;
export type ConsequenceClass = z.infer<typeof ConsequenceClassSchema>;
/**
 * Derived from ConsequenceClass via total mapping function.
 * Resolves PR #6 A-1: integer enum renamed from ConsequenceClass to GovernanceTier.
 * Two independent implementers using this mapping will produce identical dispatch routing.
 */
export declare const GovernanceTierSchema: z.ZodEnum<{
    TIER_0: "TIER_0";
    TIER_1: "TIER_1";
    TIER_2: "TIER_2";
    TIER_3: "TIER_3";
}>;
export type GovernanceTier = z.infer<typeof GovernanceTierSchema>;
/**
 * Total mapping function: ConsequenceClass → GovernanceTier.
 * Deterministic over all 27 triadic states.
 */
export declare function classifyGovernanceTier(cc: ConsequenceClass): GovernanceTier;
/**
 * The unified IntentVector. Resolves PR #6 A-2.
 * Merges the governance fields (event_grammar) and execution fields
 * (technical_reference) into a single schema.
 * Use projection functions to extract each subset.
 */
export declare const CanonicalIntentVectorSchema: z.ZodObject<{
    intentId: z.ZodString;
    originNode: z.ZodString;
    timestamp: z.ZodString;
    consequenceClass: z.ZodObject<{
        reversibility: z.ZodEnum<{
            reversible: "reversible";
            partially_reversible: "partially_reversible";
            irreversible: "irreversible";
        }>;
        impactScope: z.ZodEnum<{
            local: "local";
            systemic: "systemic";
            civilizational: "civilizational";
        }>;
        regulatoryWeight: z.ZodEnum<{
            advisory: "advisory";
            binding: "binding";
            constitutional: "constitutional";
        }>;
    }, z.core.$strip>;
    governanceTier: z.ZodEnum<{
        TIER_0: "TIER_0";
        TIER_1: "TIER_1";
        TIER_2: "TIER_2";
        TIER_3: "TIER_3";
    }>;
    authorizationChain: z.ZodArray<z.ZodString>;
    taskType: z.ZodString;
    targetSystem: z.ZodString;
    executionPriority: z.ZodNumber;
    reversibility: z.ZodEnum<{
        reversible: "reversible";
        partially_reversible: "partially_reversible";
        irreversible: "irreversible";
    }>;
}, z.core.$strip>;
export type CanonicalIntentVector = z.infer<typeof CanonicalIntentVectorSchema>;
/** Project governance fields only */
export declare function projectGovernanceVector(v: CanonicalIntentVector): {
    intentId: string;
    consequenceClass: {
        reversibility: "reversible" | "partially_reversible" | "irreversible";
        impactScope: "local" | "systemic" | "civilizational";
        regulatoryWeight: "advisory" | "binding" | "constitutional";
    };
    governanceTier: "TIER_0" | "TIER_1" | "TIER_2" | "TIER_3";
    authorizationChain: string[];
};
/** Project execution fields only */
export declare function projectExecutionVector(v: CanonicalIntentVector): {
    intentId: string;
    taskType: string;
    targetSystem: string;
    executionPriority: number;
    reversibility: "reversible" | "partially_reversible" | "irreversible";
};
/**
 * The Bainbridge Warning framework primitives.
 * Source: bainbridge-warning/FRAMEWORK.md
 * Distinguishes governance theater from behavioral layer exposure.
 */
export declare const GovernanceSignalSchema: z.ZodEnum<{
    GOVERNANCE_THEATER: "GOVERNANCE_THEATER";
    BEHAVIORAL_LAYER_EXPOSURE: "BEHAVIORAL_LAYER_EXPOSURE";
    BAINBRIDGE_WARNING: "BAINBRIDGE_WARNING";
}>;
export type GovernanceSignal = z.infer<typeof GovernanceSignalSchema>;
export declare const BainbridgeDiagnosticSchema: z.ZodObject<{
    subjectId: z.ZodString;
    signal: z.ZodEnum<{
        GOVERNANCE_THEATER: "GOVERNANCE_THEATER";
        BEHAVIORAL_LAYER_EXPOSURE: "BEHAVIORAL_LAYER_EXPOSURE";
        BAINBRIDGE_WARNING: "BAINBRIDGE_WARNING";
    }>;
    evidenceSurface: z.ZodArray<z.ZodString>;
    timestamp: z.ZodString;
    rationale: z.ZodString;
}, z.core.$strip>;
export type BainbridgeDiagnostic = z.infer<typeof BainbridgeDiagnosticSchema>;
/**
 * The Distributed Cognition Fear Bypass unit of analysis.
 * Source: dcfb/GOVERNANCE_PRIMITIVES.md
 * Intelligence is distributed across the human-AI field, not the individual.
 */
export declare const CognitionFieldSchema: z.ZodObject<{
    fieldId: z.ZodString;
    participants: z.ZodArray<z.ZodString>;
    isCoherent: z.ZodBoolean;
    coherenceScore: z.ZodNumber;
}, z.core.$strip>;
export type CognitionField = z.infer<typeof CognitionFieldSchema>;
//# sourceMappingURL=governance.d.ts.map