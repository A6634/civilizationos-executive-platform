import { kernelDb } from '../../server';

export interface DecisionPrediction {
  decisionId: string;
  title: string;
  predictedOutcome: string;
  implementationRisk: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  requiredEvidence: string[];
  missingApprovals: string[];
  expectedBottlenecks: string[];
  confidenceScore: number;
  advisoryOnly: boolean;
}

export class DecisionIntelligenceEngine {
  static getDecisionIntelligenceReport(): DecisionPrediction[] {
    const entities = kernelDb.getAllEntities(1000) as any[];
    const decisions = entities.filter((e: any) => e.primitiveType === 'Decision');

    return decisions.map((d: any) => {
      const evIds = d.evidenceIds || [];
      const hasEvidence = evIds.length > 0;
      const risk = !hasEvidence ? 'HIGH' : 'LOW';
      const missingApprovals = !hasEvidence ? ['Role Signoff Evidence', 'Budgetary Impact Statement'] : [];
      const bottlenecks = !hasEvidence ? ['Evidentiary validation block', 'Audit trail gap'] : [];

      return {
        decisionId: d.id,
        title: d.title || d.id,
        predictedOutcome: hasEvidence 
          ? 'High probability of successful invariant-compliant execution.' 
          : 'Elevated probability of audit rejection or invariant breach if executed without supporting evidence.',
        implementationRisk: risk,
        requiredEvidence: hasEvidence ? evIds : ['ev-required-audit-proof'],
        missingApprovals,
        expectedBottlenecks: bottlenecks,
        confidenceScore: hasEvidence ? 0.95 : 0.82,
        advisoryOnly: true
      };
    });
  }
}
