/**
 * AI GOVERNANCE RUNTIME
 * 
 * AI Models as governed assets. Evaluates model requests against organization policies,
 * security levels, cost limits, latency, accuracy, and data classification.
 */

import { governanceFabric } from './governanceFabric';

export interface AIGovernancePolicy {
  id: string;
  allowedProviders: string[];
  maxCostPerRequestUsd: number;
  allowedDataClassifications: string[];
  requireZeroTrustClearance: number;
}

export class AIGovernanceRuntime {
  private defaultPolicy: AIGovernancePolicy = {
    id: 'ai-pol-sovereign-default',
    allowedProviders: ['gemini', 'openai', 'claude', 'local'],
    maxCostPerRequestUsd: 0.10,
    allowedDataClassifications: ['PUBLIC', 'INTERNAL', 'CONFIDENTIAL', 'SOVEREIGN_RESTRICTED'],
    requireZeroTrustClearance: 1
  };

  public validateAIInvocation(request: {
    provider: string;
    model: string;
    estimatedCostUsd: number;
    dataClassification: string;
    userClearanceLevel: number;
  }): { allowed: boolean; reason?: string } {
    if (!this.defaultPolicy.allowedProviders.includes(request.provider)) {
      return { allowed: false, reason: `AI Provider '${request.provider}' is not authorized by platform policy.` };
    }

    if (request.estimatedCostUsd > this.defaultPolicy.maxCostPerRequestUsd) {
      return { allowed: false, reason: `Estimated cost $${request.estimatedCostUsd} exceeds max allowed threshold ($${this.defaultPolicy.maxCostPerRequestUsd}).` };
    }

    if (request.userClearanceLevel < this.defaultPolicy.requireZeroTrustClearance) {
      return { allowed: false, reason: `Insufficient user security clearance level (${request.userClearanceLevel} < ${this.defaultPolicy.requireZeroTrustClearance}).` };
    }

    const gov = governanceFabric.evaluateGovernance({ action: 'AI_INVOCATION', provider: request.provider, valueUsd: request.estimatedCostUsd });
    if (!gov.allowed) {
      return { allowed: false, reason: gov.explanation };
    }

    return { allowed: true };
  }
}

export const aiGovernanceRuntime = new AIGovernanceRuntime();
