import { kernelDb } from '../../server';
import { OrganizationalLearningEngine } from './learningEngine';

export class KnowledgeGraphEngine {
  static getKnowledgeGraph() {
    const entities = kernelDb.getAllEntities(1000) as any[];
    const events = kernelDb.getAllEvents();
    const learningMetrics = OrganizationalLearningEngine.getLearningMetrics();

    // Group by hierarchical institutional layers
    const graphLayers = {
      organizations: entities.filter((e: any) => e.primitiveType === 'Organization'),
      projects: entities.filter((e: any) => e.primitiveType === 'Project'),
      processes: entities.filter((e: any) => e.primitiveType === 'Process' || e.primitiveType === 'Objective'),
      resources: entities.filter((e: any) => e.primitiveType === 'Resource'),
      people: entities.filter((e: any) => e.primitiveType === 'Person'),
      contracts: entities.filter((e: any) => e.primitiveType === 'Contract'),
      evidence: entities.filter((e: any) => e.primitiveType === 'Evidence'),
      decisions: entities.filter((e: any) => e.primitiveType === 'Decision'),
      learnedPatterns: learningMetrics.patterns,
      eventsCount: events.length
    };

    const nodes = entities.map((e: any) => ({
      id: e.id,
      type: e.primitiveType,
      label: e.name || e.title || e.fullName || e.id,
      state: e.lifecycleState,
      attributes: e
    }));

    // Append learned pattern nodes
    learningMetrics.patterns.forEach(p => {
      nodes.push({
        id: p.patternId,
        type: 'LearnedPattern',
        label: p.title,
        state: 'active',
        attributes: {
          category: p.category,
          confidence: p.confidence,
          frequency: p.frequency,
          description: p.description
        }
      });
    });

    const edges: any[] = [];
    entities.forEach((e: any) => {
      if (e.scopeId) {
        edges.push({ source: e.id, target: e.scopeId, relation: 'SCOPES_TO' });
      }
      if (e.partyIds && Array.isArray(e.partyIds)) {
        e.partyIds.forEach((pid: string) => {
          edges.push({ source: e.id, target: pid, relation: 'PARTY_TO' });
        });
      }
      if (e.evidenceIds && Array.isArray(e.evidenceIds)) {
        e.evidenceIds.forEach((evId: string) => {
          edges.push({ source: e.id, target: evId, relation: 'BACKED_BY' });
        });
      }
    });

    // Append learned pattern edges to related entities
    learningMetrics.patterns.forEach(p => {
      p.relatedEntityIds.forEach(targetId => {
        edges.push({
          source: p.patternId,
          target: targetId,
          relation: 'INFORMS_PATTERN'
        });
      });
    });

    return {
      graphStatistics: {
        totalEntities: entities.length,
        totalLearnedPatterns: learningMetrics.patterns.length,
        totalEdges: edges.length,
        totalEvents: events.length,
        layersSummary: {
          organizations: graphLayers.organizations.length,
          projects: graphLayers.projects.length,
          processes: graphLayers.processes.length,
          resources: graphLayers.resources.length,
          people: graphLayers.people.length,
          contracts: graphLayers.contracts.length,
          evidence: graphLayers.evidence.length,
          decisions: graphLayers.decisions.length,
          learnedPatterns: learningMetrics.patterns.length
        }
      },
      nodes,
      edges,
      timestamp: new Date().toISOString()
    };
  }

  static getEntityTraversal(entityId: string) {
    const graph = this.getKnowledgeGraph();
    const entityNode = graph.nodes.find((n: any) => n.id === entityId);
    if (!entityNode) return null;

    const outgoingEdges = graph.edges.filter((e: any) => e.source === entityId);
    const incomingEdges = graph.edges.filter((e: any) => e.target === entityId);

    const connectedNodes = graph.nodes.filter((n: any) => 
      outgoingEdges.some((e: any) => e.target === n.id) ||
      incomingEdges.some((e: any) => e.source === n.id)
    );

    const allEvents = kernelDb.getAllEvents();
    const entityEvents = allEvents.filter((ev: any) => ev.entityId === entityId);

    return {
      focusEntity: entityNode,
      outgoingEdges,
      incomingEdges,
      connectedNodes,
      events: entityEvents,
      timestamp: new Date().toISOString()
    };
  }
}
