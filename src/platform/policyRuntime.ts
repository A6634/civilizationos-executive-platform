/**
 * CIVILIZATIONOS EXECUTABLE POLICY RUNTIME
 * 
 * Policy verification engine enforcing non-violable rules, governance standards,
 * invariants, and compliance gates prior to workflow execution or entity mutation.
 */

import { eventBus } from './eventBus';

export type PolicyEnforcementLevel = 'STRICT' | 'ADVISORY' | 'APPROVAL_REQUIRED';

export interface PolicyEvaluationContext {
  organizationId?: string;
  actorId?: string;
  actionType: string;
  targetEntityId?: string;
  targetEntityType?: string;
  proposedChanges?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
}

export interface PolicyEvaluationResult {
  policyId: string;
  passed: boolean;
  enforcementLevel: PolicyEnforcementLevel;
  violationMessage?: string;
  explanation: string;
  requiredApprovals?: string[];
}

export type PolicyEvaluatorFn = (context: PolicyEvaluationContext) => Promise<PolicyEvaluationResult> | PolicyEvaluationResult;

export interface ExecutablePolicy {
  id: string;
  name: string;
  category: 'invariant' | 'governance' | 'compliance' | 'security' | 'financial';
  enforcementLevel: PolicyEnforcementLevel;
  evaluator: PolicyEvaluatorFn;
}

export class PolicyRuntimeEngine {
  private policies = new Map<string, ExecutablePolicy>();

  constructor() {
    this.registerStandardPolicies();
  }

  public registerPolicy(policy: ExecutablePolicy): void {
    this.policies.set(policy.id, policy);
  }

  public getAllPolicies(): ExecutablePolicy[] {
    return Array.from(this.policies.values());
  }

  /**
   * Evaluate all registered policies or a specific subset against context.
   */
  public async evaluatePolicies(
    context: PolicyEvaluationContext,
    policyIds?: string[]
  ): Promise<{
    allowed: boolean;
    results: PolicyEvaluationResult[];
    violations: PolicyEvaluationResult[];
  }> {
    const targetPolicies = policyIds 
      ? policyIds.map(id => this.policies.get(id)).filter(Boolean) as ExecutablePolicy[]
      : Array.from(this.policies.values());

    const results: PolicyEvaluationResult[] = [];
    const violations: PolicyEvaluationResult[] = [];
    let allowed = true;

    for (const pol of targetPolicies) {
      try {
        const res = await pol.evaluator(context);
        results.push(res);
        if (!res.passed) {
          violations.push(res);
          if (pol.enforcementLevel === 'STRICT') {
            allowed = false;
          }
          await eventBus.publish('PolicyViolated', 'PolicyRuntime', {
            policyId: pol.id,
            policyName: pol.name,
            context,
            result: res
          }, { priority: 'HIGH' });
        }
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        const failRes: PolicyEvaluationResult = {
          policyId: pol.id,
          passed: false,
          enforcementLevel: pol.enforcementLevel,
          violationMessage: `Policy evaluation threw exception: ${errorMsg}`,
          explanation: 'Unexpected evaluator error'
        };
        results.push(failRes);
        violations.push(failRes);
        if (pol.enforcementLevel === 'STRICT') allowed = false;
      }
    }

    return { allowed, results, violations };
  }

  private registerStandardPolicies(): void {
    // Standard Policy 1: Kernel Immutable Boundary
    this.registerPolicy({
      id: 'pol-kernel-immutable-boundary',
      name: 'Kernel Direct Mutation Boundary Safeguard',
      category: 'invariant',
      enforcementLevel: 'STRICT',
      evaluator: (ctx) => {
        if (ctx.actionType === 'DIRECT_KERNEL_BYPASS') {
          return {
            policyId: 'pol-kernel-immutable-boundary',
            passed: false,
            enforcementLevel: 'STRICT',
            violationMessage: 'Direct kernel state bypass is strictly prohibited. Mutations must route through mutateEntity or specific RPC handlers.',
            explanation: 'Sovereign Kernel Invariant enforcement'
          };
        }
        return {
          policyId: 'pol-kernel-immutable-boundary',
          passed: true,
          enforcementLevel: 'STRICT',
          explanation: 'Kernel mutation routing verified compliant'
        };
      }
    });

    // Standard Policy 2: High Financial Value Approval Requirement
    this.registerPolicy({
      id: 'pol-high-value-approval',
      name: 'High Financial Value Approval Threshold',
      category: 'financial',
      enforcementLevel: 'APPROVAL_REQUIRED',
      evaluator: (ctx) => {
        const proposedAmount = Number(ctx.proposedChanges?.amount || ctx.proposedChanges?.totalValue || 0);
        if (proposedAmount > 500000) {
          return {
            policyId: 'pol-high-value-approval',
            passed: false,
            enforcementLevel: 'APPROVAL_REQUIRED',
            violationMessage: `Proposed amount ($${proposedAmount.toLocaleString()}) exceeds automatic approval threshold ($500,000).`,
            explanation: 'Executive Board approval required prior to ledger commitment',
            requiredApprovals: ['ROLE_CHIEF_EXECUTIVE', 'ROLE_CHIEF_FINANCIAL']
          };
        }
        return {
          policyId: 'pol-high-value-approval',
          passed: true,
          enforcementLevel: 'APPROVAL_REQUIRED',
          explanation: 'Value within automatic authorization threshold'
        };
      }
    });
  }
}

export const policyRuntimeEngine = new PolicyRuntimeEngine();
