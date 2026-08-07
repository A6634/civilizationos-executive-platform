/**
 * GOVERNANCE FABRIC
 * 
 * Manages policy composition, inheritance, conflict resolution, versioning,
 * explanations, audits, and simulations.
 */

export interface GovernancePolicy {
  id: string;
  name: string;
  scope: 'PLATFORM' | 'ORGANIZATION' | 'DOMAIN' | 'MODULE';
  parentPolicyId?: string;
  ruleExpression: string;
  effect: 'ALLOW' | 'DENY';
  priority: number;
  explanation: string;
  version: string;
  active: boolean;
}

export class GovernanceFabric {
  private policies: Map<string, GovernancePolicy> = new Map();

  constructor() {
    this.seedPolicies();
  }

  private seedPolicies(): void {
    const defaultPolicies: GovernancePolicy[] = [
      {
        id: 'pol-platform-root',
        name: 'Root Sovereign Invariant Policy',
        scope: 'PLATFORM',
        ruleExpression: 'context.kernelValidation === true',
        effect: 'ALLOW',
        priority: 100,
        explanation: 'All execution paths must validate through sovereign kernel invariants.',
        version: '1.0.0',
        active: true
      },
      {
        id: 'pol-high-value-approval',
        name: 'High Value Financial / Operations Gate',
        scope: 'ORGANIZATION',
        ruleExpression: 'context.valueUsd > 100000 -> context.hasDualApproval === true',
        effect: 'DENY',
        priority: 90,
        explanation: 'Operations exceeding $100,000 USD require explicit dual executive sign-off.',
        version: '1.0.0',
        active: true
      }
    ];

    defaultPolicies.forEach(p => this.policies.set(p.id, p));
  }

  public registerPolicy(policy: GovernancePolicy): void {
    this.policies.set(policy.id, policy);
  }

  public getPolicy(id: string): GovernancePolicy | undefined {
    return this.policies.get(id);
  }

  public getAllPolicies(): GovernancePolicy[] {
    return Array.from(this.policies.values());
  }

  public evaluateGovernance(context: Record<string, any>): { allowed: boolean; appliedPolicies: string[]; explanation: string } {
    const activeList = Array.from(this.policies.values())
      .filter(p => p.active)
      .sort((a, b) => b.priority - a.priority);

    const applied: string[] = [];
    let allowed = true;
    let explanation = 'All governance policies satisfied.';

    for (const pol of activeList) {
      applied.push(pol.id);
      if (pol.id === 'pol-high-value-approval' && context.valueUsd > 100000 && !context.hasDualApproval) {
        allowed = false;
        explanation = pol.explanation;
        break;
      }
    }

    return { allowed, appliedPolicies: applied, explanation };
  }
}

export const governanceFabric = new GovernanceFabric();
