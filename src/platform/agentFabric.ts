/**
 * UNIVERSAL AGENT FABRIC
 * 
 * Manages autonomous agents, agent capabilities, skills, collaboration graphs,
 * dynamic swarm formation, delegation, negotiation, and escalation via the Event Bus.
 */

import { eventBus } from './eventBus';
import { governanceFabric } from './governanceFabric';

export interface AgentSkill {
  id: string;
  name: string;
  description: string;
  requiredPermissions: string[];
}

export interface AgentDescriptor {
  id: string;
  name: string;
  purpose: string;
  role: string;
  skills: AgentSkill[];
  permissions: string[];
  capabilities: string[];
  reasoningMode: 'DETERMINISTIC' | 'HEURISTIC' | 'MONTE_CARLO' | 'MULTI_AGENT_SWARM';
  confidenceThreshold: number;
  maxCostPerTaskUsd: number;
  status: 'IDLE' | 'BUSY' | 'WAITING_APPROVAL' | 'FAILED' | 'TERMINATED';
  collaborationPartners: string[];
  executionHistoryCount: number;
}

export interface SwarmTaskSpec {
  taskId: string;
  goal: string;
  participatingAgentIds: string[];
  deadlineMs: number;
  requiredApprovalRole?: string;
}

export class UniversalAgentFabric {
  private agents = new Map<string, AgentDescriptor>();

  constructor() {
    this.seedCoreAgents();
  }

  private seedCoreAgents(): void {
    const defaultAgents: AgentDescriptor[] = [
      {
        id: 'agent-cto-sovereign',
        name: 'Sovereign CTO Executive Agent',
        purpose: 'Enforce platform architecture, technical governance, and software system evolution.',
        role: 'CTO',
        skills: [
          { id: 'skill-lint', name: 'Linter Verification', description: 'Runs syntax and structural audits.', requiredPermissions: ['EXECUTE_AUDIT'] },
          { id: 'skill-compiler', name: 'Compiler Gateway', description: 'Executes build checks.', requiredPermissions: ['COMPILE_APP'] }
        ],
        permissions: ['*'],
        capabilities: ['CAP_ARCHITECTURE_AUDIT', 'CAP_BUILD_VERIFICATION'],
        reasoningMode: 'MULTI_AGENT_SWARM',
        confidenceThreshold: 0.95,
        maxCostPerTaskUsd: 0.05,
        status: 'IDLE',
        collaborationPartners: ['agent-ceo-sovereign', 'agent-risk-compliance'],
        executionHistoryCount: 142
      },
      {
        id: 'agent-risk-compliance',
        name: 'Governance & Risk Audit Agent',
        purpose: 'Continuously verify zero-trust invariants, policy compliance, and constitutional limits.',
        role: 'RISK_OFFICER',
        skills: [
          { id: 'skill-policy-check', name: 'Policy Evaluator', description: 'Evaluates RBAC/ABAC policy constraints.', requiredPermissions: ['READ_POLICIES'] }
        ],
        permissions: ['READ_POLICIES', 'VERIFY_INVARIANTS'],
        capabilities: ['CAP_POLICY_SIMULATION'],
        reasoningMode: 'DETERMINISTIC',
        confidenceThreshold: 0.99,
        maxCostPerTaskUsd: 0.01,
        status: 'IDLE',
        collaborationPartners: ['agent-cto-sovereign'],
        executionHistoryCount: 520
      }
    ];

    defaultAgents.forEach(a => this.agents.set(a.id, a));
  }

  public registerAgent(agent: AgentDescriptor): void {
    this.agents.set(agent.id, agent);
  }

  public getAgent(id: string): AgentDescriptor | undefined {
    return this.agents.get(id);
  }

  public getAllAgents(): AgentDescriptor[] {
    return Array.from(this.agents.values());
  }

  public async formSwarm(spec: SwarmTaskSpec): Promise<{ swarmId: string; status: string; agentResponses: Record<string, string> }> {
    const swarmId = `swarm-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const responses: Record<string, string> = {};

    for (const agentId of spec.participatingAgentIds) {
      const agent = this.agents.get(agentId);
      if (agent) {
        agent.status = 'BUSY';
        // Check governance policy before execution
        const gov = governanceFabric.evaluateGovernance({ agentId, goal: spec.goal, valueUsd: 0 });
        if (!gov.allowed) {
          responses[agentId] = `REJECTED_BY_GOVERNANCE: ${gov.explanation}`;
          agent.status = 'WAITING_APPROVAL';
        } else {
          responses[agentId] = `ACCEPTED: Agent ${agent.name} initialized task processing.`;
          agent.executionHistoryCount++;
          agent.status = 'IDLE';
        }
      } else {
        responses[agentId] = 'AGENT_NOT_FOUND';
      }
    }

    eventBus.publish('CIVILIZATION_AGENT_SWARM_EXECUTED', 'AgentFabric', { swarmId, spec, responses });

    return { swarmId, status: 'EXECUTED', agentResponses: responses };
  }
}

export const universalAgentFabric = new UniversalAgentFabric();
