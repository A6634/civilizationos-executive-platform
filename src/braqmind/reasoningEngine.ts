import { kernelDb } from '../../server';
import { KnowledgeGraphEngine } from './knowledgeGraphEngine';

export interface ReasoningRecommendation {
  id: string;
  title: string;
  category: 'RESOURCE' | 'FINANCIAL' | 'PROJECT' | 'GOVERNANCE' | 'RISK';
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  entityId: string;
  entityName: string;
  description: string;
  confidence: number;
  impactScore: number;
  supportingEntities: any[];
  supportingEvents: any[];
  supportingEvidence: any[];
  alternativeActions: string[];
  risksIfIgnored: string;
  knowledgeGraphTrace?: {
    connectedNodesCount: number;
    graphEdges: any[];
  };
  actionPayload?: {
    action: string;
    entityId: string;
    delta?: number;
    mutation?: any;
  };
  timestamp: string;
}

export class ExecutiveReasoningEngine {
  static getExecutiveDashboard() {
    const entities = kernelDb.getAllEntities(1000) as any[];
    const events = kernelDb.getAllEvents();
    const kg = KnowledgeGraphEngine.getKnowledgeGraph();

    let activeResources = 0;
    let criticalBottlenecks = 0;
    let activeProjects = 0;
    let activeContracts = 0;
    let unverifiedDecisions = 0;

    const recommendations: ReasoningRecommendation[] = [];

    entities.forEach((entity: any) => {
      const traversal = KnowledgeGraphEngine.getEntityTraversal(entity.id);
      const connectedNodes = traversal?.connectedNodes || [];
      const graphEdges = traversal ? [...traversal.outgoingEdges, ...traversal.incomingEdges] : [];

      if (entity.primitiveType === 'Resource') {
        activeResources++;
        const avail = entity.availableCapacity ?? 0;
        const total = entity.totalCapacity ?? 1;
        if (avail === 0) {
          criticalBottlenecks++;
          const entEvents = events.filter((e: any) => e.entityId === entity.id);
          const evidence = entities.filter((e: any) => e.primitiveType === 'Evidence' && entity.evidenceIds?.includes(e.id));
          recommendations.push({
            id: `rec-res-${entity.id}`,
            title: `Critical Capacity Depletion: ${entity.name || entity.id}`,
            category: 'RESOURCE',
            severity: 'CRITICAL',
            entityId: entity.id,
            entityName: entity.name || entity.id,
            description: `Resource availableCapacity has reached 0/${total} ${entity.unitOfMeasure || 'units'}. Operations facing total bottleneck. Linked to ${connectedNodes.length} graph entities.`,
            confidence: 0.98,
            impactScore: 0.95,
            supportingEntities: [entity, ...connectedNodes],
            supportingEvents: entEvents.slice(-5),
            supportingEvidence: evidence,
            alternativeActions: [
              `Allocate buffer resource capacity via Kernel adjustResourceCapacity`,
              `Reassign tasks to secondary idle resources`,
              `Procure external contractor capacity`
            ],
            risksIfIgnored: 'Complete project standstill, SLA breach, and financial penalty cascade.',
            knowledgeGraphTrace: {
              connectedNodesCount: connectedNodes.length,
              graphEdges
            },
            actionPayload: {
              action: 'adjust-capacity',
              entityId: entity.id,
              delta: Math.ceil(total * 0.25)
            },
            timestamp: new Date().toISOString()
          });
        }
      } else if (entity.primitiveType === 'Project') {
        if (entity.lifecycleState === 'active') activeProjects++;
      } else if (entity.primitiveType === 'Contract') {
        if (entity.lifecycleState === 'active') {
          activeContracts++;
          if (entity.retainagePercentage !== undefined && (entity.retainagePercentage < 0 || entity.retainagePercentage > 100)) {
            const entEvents = events.filter((e: any) => e.entityId === entity.id);
            recommendations.push({
              id: `rec-contract-${entity.id}`,
              title: `Invalid Contract Retainage Term: ${entity.title || entity.id}`,
              category: 'FINANCIAL',
              severity: 'CRITICAL',
              entityId: entity.id,
              entityName: entity.title || entity.id,
              description: `Contract retainage percentage (${entity.retainagePercentage}%) violates K-INV-06 boundaries [0, 100]. Graph connects ${connectedNodes.length} parties/contracts.`,
              confidence: 1.0,
              impactScore: 0.90,
              supportingEntities: [entity, ...connectedNodes],
              supportingEvents: entEvents.slice(-5),
              supportingEvidence: [],
              alternativeActions: [
                `Mutate retainage percentage to 10% via Kernel mutation API`,
                `Suspend contract execution pending legal review`
              ],
              risksIfIgnored: 'Regulatory non-compliance, legal audit failure, and financial ledger inconsistency.',
              knowledgeGraphTrace: {
                connectedNodesCount: connectedNodes.length,
                graphEdges
              },
              actionPayload: {
                action: 'patch',
                entityId: entity.id,
                mutation: { retainagePercentage: 10 }
              },
              timestamp: new Date().toISOString()
            });
          }
        }
      } else if (entity.primitiveType === 'Decision') {
        const evIds = entity.evidenceIds || [];
        if (evIds.length === 0) {
          unverifiedDecisions++;
          const entEvents = events.filter((e: any) => e.entityId === entity.id);
          recommendations.push({
            id: `rec-decision-${entity.id}`,
            title: `Unverified Decision Lacks Evidence: ${entity.title || entity.id}`,
            category: 'GOVERNANCE',
            severity: 'WARNING',
            entityId: entity.id,
            entityName: entity.title || entity.id,
            description: `Decision entity was recorded without linked Evidence items, violating K-INV-02 evidentiary requirements. Connected to ${connectedNodes.length} scoping entities.`,
            confidence: 0.95,
            impactScore: 0.75,
            supportingEntities: [entity, ...connectedNodes],
            supportingEvents: entEvents.slice(-5),
            supportingEvidence: [],
            alternativeActions: [
              `Attach verified Evidence entity ID to decision`,
              `Rollback unverified decision record`
            ],
            risksIfIgnored: 'Governance violation, unauthorized resource allocation, audit rejection.',
            knowledgeGraphTrace: {
              connectedNodesCount: connectedNodes.length,
              graphEdges
            },
            timestamp: new Date().toISOString()
          });
        }
      }
    });

    // Calculate organizational health score (0-100)
    let healthScore = 100;
    healthScore -= criticalBottlenecks * 15;
    healthScore -= unverifiedDecisions * 5;
    healthScore = Math.max(20, Math.min(100, healthScore));

    return {
      healthScore,
      summary: {
        totalEntities: entities.length,
        activeResources,
        criticalBottlenecks,
        activeProjects,
        activeContracts,
        unverifiedDecisions,
        totalEventsRecorded: events.length
      },
      recommendations,
      timestamp: new Date().toISOString()
    };
  }

  static explainRecommendation(recId: string) {
    const dashboard = this.getExecutiveDashboard();
    const rec = dashboard.recommendations.find(r => r.id === recId);
    if (!rec) return null;

    return {
      recommendationId: rec.id,
      title: rec.title,
      confidence: rec.confidence,
      impactScore: rec.impactScore,
      explanation: {
        reasoningPath: `BraqMind observed entity [${rec.entityName} (${rec.entityId})] state violating nominal bounds or invariant telemetry.`,
        supportingEntities: rec.supportingEntities,
        supportingEvents: rec.supportingEvents,
        supportingEvidence: rec.supportingEvidence,
        alternativeActions: rec.alternativeActions,
        risksIfIgnored: rec.risksIfIgnored
      },
      timestamp: new Date().toISOString()
    };
  }
}
