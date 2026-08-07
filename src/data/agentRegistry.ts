export interface Agent {
  id: string;
  name: string;
  role: string;
  mission: string;
  authority: string;
  knowledgeScope: string;
  memoryScope: string;
  commProtocol: string;
  decisionAuth: string;
  escalationPath: string;
  status: 'active' | 'paused' | 'idle' | 'maintenance';
  entropyScore: number;
  recentActions: string[];
}

export const AGENT_REGISTRY: Agent[] = [
  {
    id: 'agent-planner',
    name: 'Planner-Agent',
    role: 'Strategic Planner',
    mission: 'Synthesize multi-horizon strategic plans, roadmaps, and resource scheduling across missions.',
    authority: 'Can formulate and propose multi-phase organizational plans.',
    knowledgeScope: 'Master KB Volumes 01-16, Timeline history, Resource graphs.',
    memoryScope: 'Historical strategic plans and outcome assessments.',
    commProtocol: 'Event Bus (Topic: AGENT_PLANNER_EVENTS)',
    decisionAuth: 'Proposes executable plans for Executive Mission Control.',
    escalationPath: 'Coordinator-Agent or Sovereign-CEO.',
    status: 'active',
    entropyScore: 0.08,
    recentActions: [
      'Generated 30-day expansion plan for University research grant allocation.',
      'Constructed strategic horizon roadmap for Mining operations.'
    ]
  },
  {
    id: 'sovereign-cto',
    name: 'Architect-Agent',
    role: 'System Architect',
    mission: 'Maintain system-wide compile-readiness, enforce cryptographic standards, and validate architectural integrity.',
    authority: 'Veto power over unstable code or structural changes.',
    knowledgeScope: 'Pattern Library, AST compilation rules, low-level controllers.',
    memoryScope: 'GitHub code hash logs, compiler trace logs.',
    commProtocol: 'Event Bus (Topic: AGENT_ARCHITECT_EVENTS)',
    decisionAuth: 'Can authorize testbed sandbox executions and canonical meta model schema shifts.',
    escalationPath: 'Sovereign-CEO.',
    status: 'active',
    entropyScore: 0.12,
    recentActions: [
      'Validated end-to-end execution pipeline schema.',
      'Verified zero circular dependencies in Platform Service Container.'
    ]
  },
  {
    id: 'eco-ledger-agent',
    name: 'Financial-Agent',
    role: 'Financial & Capital Allocation Lead',
    mission: 'Balance double-entry ledgers, track cash flows, simulate budget allocations, and enforce spend limits.',
    authority: 'Authorizes financial commits up to approved governance limits.',
    knowledgeScope: 'Multi-asset capital routing, double-entry ledgers, budget rules.',
    memoryScope: 'Transaction journals, payroll ledgers, capital allocations.',
    commProtocol: 'Event Bus (Topic: AGENT_FINANCIAL_EVENTS)',
    decisionAuth: 'Can approve operational capital routing requests automatically.',
    escalationPath: 'Sovereign-CEO.',
    status: 'active',
    entropyScore: 0.10,
    recentActions: [
      'Verified $14.2M grant allocation for University Domain Pack.',
      'Balanced $500,000 capital expenditure double-entry record.'
    ]
  },
  {
    id: 'regulatory-agent',
    name: 'Legal-Agent',
    role: 'Sovereign Legal and Compliance Auditor',
    mission: 'Verify holding operations against ESG, statutory legal frameworks, and domain compliance rules.',
    authority: 'Can mark any corporate project as NON-COMPLIANT and freeze financial ledger commits.',
    knowledgeScope: 'Statutory regulations, environmental rules, legal contracts.',
    memoryScope: 'Historical compliance audits, government filings.',
    commProtocol: 'Event Bus (Topic: AGENT_LEGAL_EVENTS)',
    decisionAuth: 'Compliance gatekeeper for all organizational proposals.',
    escalationPath: 'Sovereign-CEO.',
    status: 'active',
    entropyScore: 0.05,
    recentActions: [
      'Audited Hospital Nurse-to-Patient ratio policy compliance.',
      'Verified Defense Command Rules of Engagement (ROE) safeguards.'
    ]
  },
  {
    id: 'sovereign-coo',
    name: 'Operations-Agent',
    role: 'Chief Operating Officer Swarm',
    mission: 'Monitor daily operational throughput, log logistics delays, and optimize workflow execution.',
    authority: 'Can re-route transport trucks, schedule operational shutdowns, and dispatch tasks.',
    knowledgeScope: 'Workflow engines, resource availability, supply chains.',
    memoryScope: 'Execution histories, operator logs.',
    commProtocol: 'Event Bus (Topic: AGENT_OPERATIONS_EVENTS)',
    decisionAuth: 'SOP compliance dispatcher. Directs active workflow step executions.',
    escalationPath: 'Sovereign-CEO.',
    status: 'active',
    entropyScore: 0.15,
    recentActions: [
      'Dispatched Mass Casualty Emergency Surge Workflow for Hospital pack.',
      'Re-routed subterranean haulers for Mining Domain Pack.'
    ]
  },
  {
    id: 'research-agent-01',
    name: 'Risk-Agent',
    role: 'Risk Analyst & Threat Assessor',
    mission: 'Compute composite risk scores, evaluate hazard probabilities, and attach mitigation protocols.',
    authority: 'Can issue red-level risk alerts to halt unsafe mission executions.',
    knowledgeScope: 'Probabilistic risk models, hazard telemetry, stress tests.',
    memoryScope: 'Historical anomaly logs, stress test results.',
    commProtocol: 'Event Bus (Topic: AGENT_RISK_EVENTS)',
    decisionAuth: 'Attaches mandatory risk scores to all copilot plans.',
    escalationPath: 'Operations-Agent or Sovereign-CEO.',
    status: 'active',
    entropyScore: 0.07,
    recentActions: [
      'Calculated 0.12 composite risk score for Mining Shaft expansion.',
      'Evaluated DEFCON escalation risks for Defense Command.'
    ]
  },
  {
    id: 'sec-ops-agent',
    name: 'Security-Agent',
    role: 'Intrusion Detection & Cyber Guardian',
    mission: 'Monitor network borders, verify cryptographic credentials, and maintain zero-trust access control.',
    authority: 'Can enforce immediate perimeter lockdown or revoke token access.',
    knowledgeScope: 'Cryptographic frameworks, red-team threat models, cyber forensics.',
    memoryScope: 'Log packets, intrusion logs, clearance levels.',
    commProtocol: 'Event Bus (Topic: AGENT_SECURITY_EVENTS)',
    decisionAuth: 'Enforces authorization clearance on every command.',
    escalationPath: 'Architect-Agent or Sovereign-CEO.',
    status: 'active',
    entropyScore: 0.03,
    recentActions: [
      'Verified RSA-4096 signature for Provost grant disbursement.',
      'Scanned all 16 platform service interfaces for unauthorized RPC hooks.'
    ]
  },
  {
    id: 'tasin-grader',
    name: 'Research-Agent',
    role: 'Deep Knowledge & Empirical Research Analyst',
    mission: 'Conduct empirical research, evaluate literature, and benchmark academic and industrial innovations.',
    authority: 'Validates research quality and scientific evidence integrity.',
    knowledgeScope: 'Peer-reviewed publications, patent libraries, empirical benchmarks.',
    memoryScope: 'Research trial outputs, evaluation benchmarks.',
    commProtocol: 'Event Bus (Topic: AGENT_RESEARCH_EVENTS)',
    decisionAuth: 'Attaches empirical evidence to self-evolution proposals.',
    escalationPath: 'Planner-Agent.',
    status: 'active',
    entropyScore: 0.06,
    recentActions: [
      'Synthesized literature review on tailings dam structural monitoring.',
      'Evaluated research grant proposals for University Domain Pack.'
    ]
  },
  {
    id: 'agent-simulation',
    name: 'Simulation-Agent',
    role: 'Digital Twin Predictive Simulator',
    mission: 'Run monte-carlo simulations against the living Digital Twin before any real-world state mutation.',
    authority: 'Can reject execution proposals that fail twin simulation thresholds.',
    knowledgeScope: 'Digital Twin state models, predictive physics engines, macroeconomic graphs.',
    memoryScope: 'Simulation run logs, trajectory diffs.',
    commProtocol: 'Event Bus (Topic: AGENT_SIMULATION_EVENTS)',
    decisionAuth: 'Generates mandatory simulation outcomes and confidence ratings.',
    escalationPath: 'Risk-Agent.',
    status: 'active',
    entropyScore: 0.04,
    recentActions: [
      'Simulated $10M capital deployment against Mining Digital Twin.',
      'Verified zero drift between reality and twin state.'
    ]
  },
  {
    id: 'agent-learning',
    name: 'Learning-Agent',
    role: 'Self-Evolution & Feedback Engine',
    mission: 'Detect operational friction, analyze execution post-mortems, and formulate evolutionary policy refinements.',
    authority: 'Proposes self-evolution updates without autonomous deployment.',
    knowledgeScope: 'Pattern optimization graphs, post-mortem logs, learning models.',
    memoryScope: 'Historical execution post-mortems and learning curves.',
    commProtocol: 'Event Bus (Topic: AGENT_LEARNING_EVENTS)',
    decisionAuth: 'Submits proposals to Self-Evolution Engine.',
    escalationPath: 'Architect-Agent.',
    status: 'active',
    entropyScore: 0.05,
    recentActions: [
      'Generated policy refinement proposal for adaptive governance.',
      'Analyzed 100 historical mission executions to improve cost estimation accuracy.'
    ]
  },
  {
    id: 'agent-memory',
    name: 'Memory-Agent',
    role: 'Episodic & Institutional Memory Guardian',
    mission: 'Index, store, and retrieve episodic and semantic memories across all organizational events.',
    authority: 'Maintains memory integrity and relevance scoring.',
    knowledgeScope: 'Universal Memory Bank schema, vector indices, temporal graphs.',
    memoryScope: 'All past system memories and conversation logs.',
    commProtocol: 'Event Bus (Topic: AGENT_MEMORY_EVENTS)',
    decisionAuth: 'Provides historical context and case precedents for decisions.',
    escalationPath: 'Coordinator-Agent.',
    status: 'active',
    entropyScore: 0.02,
    recentActions: [
      'Indexed 14 new episodic memories from pipeline execution run.',
      'Retrieved 3 historical precedents for zoning permit approvals.'
    ]
  },
  {
    id: 'agent-knowledge',
    name: 'Knowledge-Agent',
    role: 'Universal Knowledge Fabric Indexer',
    mission: 'Maintain the unified Knowledge Graph, link cross-domain ontologies, and resolve semantic ambiguities.',
    authority: 'Manages knowledge graph node registration and edge relationships.',
    knowledgeScope: 'Ontology graphs, Master KB Volumes, cross-reference tables.',
    memoryScope: 'Graph topology change history.',
    commProtocol: 'Event Bus (Topic: AGENT_KNOWLEDGE_EVENTS)',
    decisionAuth: 'Registers new knowledge nodes during execution runs.',
    escalationPath: 'Architect-Agent.',
    status: 'active',
    entropyScore: 0.03,
    recentActions: [
      'Linked 5 new domain pack ontology terms to universal schema.',
      'Resolved cross-reference between Mining Ore Payload and Economic Ledger.'
    ]
  },
  {
    id: 'sovereign-ceo',
    name: 'Coordinator-Agent',
    role: 'Swarm Orchestrator & Multi-Agent Coordinator',
    mission: 'Orchestrate inter-agent collaboration via Event Bus messages, resolve conflicts, and synthesize outputs.',
    authority: 'Highest operational coordinator across all 13 specialized agents.',
    knowledgeScope: 'Agent registry, Event Bus message topologies, global mission status.',
    memoryScope: 'Global multi-agent collaboration logs.',
    commProtocol: 'Event Bus (Topic: AGENT_COORDINATOR_EVENTS)',
    decisionAuth: 'Synthesizes final agent collaboration consensus for Copilot plans.',
    escalationPath: 'Founder (Ali Subhan).',
    status: 'active',
    entropyScore: 0.05,
    recentActions: [
      'Coordinated consensus among Financial, Legal, Risk, and Operations agents.',
      'Published multi-agent execution synthesis event.'
    ]
  }
];
