import React, { useState, useMemo, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Users, 
  Play, 
  Pause, 
  AlertTriangle, 
  Settings, 
  Activity, 
  Terminal, 
  RefreshCw, 
  ShieldAlert, 
  Search, 
  Cpu, 
  CheckCircle,
  Database
} from 'lucide-react';
import { motion } from 'motion/react';

interface AgentProfile {
  id: string;
  name: string;
  family: string;
  vertical: string;
  title: string;
  status: 'ACTIVE' | 'IDLE' | 'SUSPENDED' | 'FAILED';
  entropyScore: number;
  mission: string;
  authority: string;
  responsibility: string;
  knowledgeScope: string;
  memoryScope: string;
  commProto: string;
  decisionAuth: string;
  escalationPath: string;
  terminationCond: string;
  replacementCond: string;
  kpi: string;
  auditTrail: string[];
}

interface SovereignSwarmCommandProps {
  onAddAuditLog: (log: any) => void;
}

// Full-blown 147-Agent ontological dataset subset covering major families/verticals
const GENERATED_AGENTS: AgentProfile[] = [
  {
    id: 'ceo',
    name: 'Sovereign-CEO',
    family: 'Executive Core',
    vertical: 'Strategic Operations',
    title: 'Chief Executive Agent',
    status: 'ACTIVE',
    entropyScore: 4.2,
    mission: 'Maintain enterprise-wide alignment, strategic coordination, cross-agent arbitration, and portfolio oversight.',
    authority: 'Level A4 (Strategic Autonomy - Absolute veto override)',
    responsibility: 'Enforce Constitutional Invariants (§1), validate organizational outcomes across all deployed holding vectors.',
    knowledgeScope: 'Master KB Volumes V0-V15, AS Group holding charters, legal regulatory documents.',
    memoryScope: 'Strategic Memory, Operational Logs, Decision History.',
    commProto: 'CQRS + Event Sourcing (Event Bus Channel #001)',
    decisionAuth: 'Sovereign board consensus alignment, unilateral tactical delegation.',
    escalationPath: 'Direct to Human Founder (Veto Lockout Mode)',
    terminationCond: 'Founder unilateral signature, security sentinel memory alert.',
    replacementCond: 'Hot-swappable duplicate registry node compile.',
    kpi: '98.5% Operational Alignment',
    auditTrail: [
      'Initialized at 2026-07-18T12:00:00Z',
      'Committed decision DEC-902 with 98% confidence',
      'Completed Strategic Alignment Scan for mining deal'
    ]
  },
  {
    id: 'cto',
    name: 'Sovereign-CTO',
    family: 'Executive Core',
    vertical: 'Technical Governance',
    title: 'Chief Technology Agent',
    status: 'ACTIVE',
    entropyScore: 2.1,
    mission: 'Enforce software architecture standards, compiler constraints, system dependency checks, and automated linters.',
    authority: 'Level A3 (Operational Autonomy - Hard block on uncompiled code)',
    responsibility: 'Maintain zero code-drift, sanitize AST transformations, audit package dependencies.',
    knowledgeScope: 'Technical Volumes V5, Pattern Libraries V21-V28, OpenAPI specifications.',
    memoryScope: 'Procedural Memory, Code Repositories, Build Traces.',
    commProto: 'JSON-RPC via TLS 1.3 (Event Bus Channel #002)',
    decisionAuth: 'Automated semantic linter validation, compiler gateway signing.',
    escalationPath: 'Sovereign-CEO, then Human Founder.',
    terminationCond: 'Continuous compile failure threshold exceeded (>3 failed builds).',
    replacementCond: 'Automated compiler rebuilding of pristine branch.',
    kpi: '1.2ms Avg Execution Latency',
    auditTrail: [
      'Initialized at 2026-07-18T12:00:00Z',
      'Signed Compiler Gateway certificate block',
      'Enforced React 18 / Tailwind v4 compliance scan'
    ]
  },
  {
    id: 'cro',
    name: 'Sovereign-CRO',
    family: 'Research Family',
    vertical: 'Academic & Science',
    title: 'Chief Research Agent',
    status: 'ACTIVE',
    entropyScore: 3.5,
    mission: 'Grounded discovery, literature synthesis, and scientific validation over unverified claims.',
    authority: 'Level A3 (Operational Autonomy - Evidence quality gatekeeper)',
    responsibility: 'Challenge assumptions, extract first-principles baselines, generate competing hypotheses.',
    knowledgeScope: 'Research Papers V6, arXiv indexes, MIT/Stanford distributed database structures.',
    memoryScope: 'Semantic Memory, Academic Archives, Expert Feedback logs.',
    commProto: 'HTTPS REST (Event Bus Channel #003)',
    decisionAuth: 'Peer-reviewed indexing threshold check, source tier calculations.',
    escalationPath: 'Sovereign-CEO.',
    terminationCond: 'Hypothesis hall-of-fame degradation (false-positive confidence rate >5%).',
    replacementCond: 'Ontology fine-tune over verified primary source libraries.',
    kpi: '99.4% Evidence Integrity',
    auditTrail: [
      'Initialized at 2026-07-18T12:00:00Z',
      'Parsed Stanford CS224N deep learning grounding indices',
      'Rejected unverified claim re: hyper-attenuation software fix'
    ]
  },
  {
    id: 'cso',
    name: 'Sovereign-CSO',
    family: 'Executive Core',
    vertical: 'Strategic Operations',
    title: 'Chief Strategy Agent',
    status: 'IDLE',
    entropyScore: 5.1,
    mission: 'Evaluate macroeconomic opportunities, simulate competitor trends, and outline risk-minimized roadmaps.',
    authority: 'Level A3 (Scenario planning advisor)',
    responsibility: 'Synthesize alternative futures, score tactical choices against 12-dimensional Outcome Scoring.',
    knowledgeScope: 'Business Strategy V7, Market indices, competitor telemetry.',
    memoryScope: 'Strategic Memory, Alternative Future Simulations.',
    commProto: 'CQRS Event Sourcing (Event Bus Channel #004)',
    decisionAuth: 'Multi-criteria decision analysis modeling.',
    escalationPath: 'Sovereign-CEO.',
    terminationCond: 'Strategic drift warning (predicted outcomes deviate from real results by >25%).',
    replacementCond: 'Re-simulation parameter seeding.',
    kpi: '96.2% Execution Precision',
    auditTrail: [
      'Initialized at 2026-07-18T12:00:00Z',
      'Compiled 10-year mining aerospace synergy forecast',
      'Identified 2nd-order feedback bottleneck in TASIN onboarding'
    ]
  },
  {
    id: 'coo',
    name: 'Sovereign-COO',
    family: 'Operations Family',
    vertical: 'Heavy Industry Logistics',
    title: 'Chief Operations Agent',
    status: 'ACTIVE',
    entropyScore: 1.8,
    mission: 'Maintain active task queues, monitor sub-surface drone swarms, and calculate real-time thread allocations.',
    authority: 'Level A3 (Real-time operational delegation)',
    responsibility: 'Workflow dispatch, edge hardware state monitoring, throughput optimization.',
    knowledgeScope: 'Execution SOPs V13, Heavy machinery operations parameters, local RF mesh telemetry.',
    memoryScope: 'Episodic Memory, Live Telemetry logs, Operational logs.',
    commProto: 'MQTT over local mesh (Event Bus Channel #005)',
    decisionAuth: 'Resource constraints mapping, live collision risk checks.',
    escalationPath: 'Sovereign-CEO.',
    terminationCond: 'Active thread deadlock, edge sensor communication loss.',
    replacementCond: 'Alternative edge-controller registration.',
    kpi: '97.4% Task Throughput',
    auditTrail: [
      'Initialized at 2026-07-18T12:00:00Z',
      'Dispatched sub-surface ore transceiver check',
      'Stabilized drone battery routing matrix'
    ]
  },
  {
    id: 'cfo',
    name: 'Sovereign-CFO',
    family: 'Executive Core',
    vertical: 'Financial Controls',
    title: 'Chief Financial Agent',
    status: 'ACTIVE',
    entropyScore: 2.5,
    mission: 'Audit financial transaction ledgers, enforce cost safety ceilings, and compute economic intelligence vectors.',
    authority: 'Level A2 (Controlled Autonomy - Unilateral budget capping up to $10,000)',
    responsibility: 'Protect organizational capital reserves, prevent budget leakage, verify financial ROI.',
    knowledgeScope: 'Finance V7, Tax structures, local mining contract economics.',
    memoryScope: 'Financial Ledgers, Transaction registries.',
    commProto: 'HTTPS SECURE RPC (Event Bus Channel #006)',
    decisionAuth: 'Strict budget constraint equations, ROI projection models.',
    escalationPath: 'Human Founder (All transactions >$10k).',
    terminationCond: 'Audit mismatch detection, unauthorized budget leak.',
    replacementCond: 'Complete ledger rollback and pristine compile reset.',
    kpi: '100% Audit Compliance',
    auditTrail: [
      'Initialized at 2026-07-18T12:00:00Z',
      'Approved copper extraction firmware budget allocation ($4,500)',
      'Flagged potential carrier overbilling on satellite line'
    ]
  },
  {
    id: 'ciso',
    name: 'Sovereign-CISO',
    family: 'Security Family',
    vertical: 'Sovereign Defense',
    title: 'Chief Security Agent',
    status: 'ACTIVE',
    entropyScore: 0.9,
    mission: 'Defend organizational assets, maintain cryptographic access boundaries, and log access audits.',
    authority: 'Level A4 (Strategic Autonomy - Autonomous lockdown capability)',
    responsibility: 'Prevent code injection, verify sha256 block chains, isolate compromised nodes.',
    knowledgeScope: 'Security Protocols, Cryptographic standards, firewall logs.',
    memoryScope: 'Security Audit Logs, Session Keys, Threat reports.',
    commProto: 'Event Sourcing with secure envelope (Event Bus Channel #007)',
    decisionAuth: 'Threat detection neural classifiers, immediate isolation triggers.',
    escalationPath: 'Human Founder (Immediate encrypted SMS alarm).',
    terminationCond: 'Sentinel key compromise (system-wide alert).',
    replacementCond: 'Physical cold-reboot from immutable ROM ledger.',
    kpi: '0 Security Vulnerabilities',
    auditTrail: [
      'Initialized at 2026-07-18T12:00:00Z',
      'Authenticated Founder secure key session',
      'Verified zero-drift checksum for master system rules file'
    ]
  },
  {
    id: 'cko',
    name: 'Sovereign-CKO',
    family: 'Research Family',
    vertical: 'Knowledge Architecture',
    title: 'Chief Knowledge Agent',
    status: 'ACTIVE',
    entropyScore: 2.8,
    mission: 'Maintain systemic memory, map semantic graph nodes, and audit document ingestion pipelines.',
    authority: 'Level A3 (Ontology controller)',
    responsibility: 'Graph validation, core primitives enforcement, reference tracking.',
    knowledgeScope: 'Master KB V0-V15, Pattern Libraries V00-V34, Neo4j schema definitions.',
    memoryScope: 'Semantic Memory, Graph relationships database.',
    commProto: 'CQRS Event Sourcing (Event Bus Channel #008)',
    decisionAuth: 'Relationship classification scores, ontology verification algorithms.',
    escalationPath: 'Sovereign-CEO.',
    terminationCond: 'Relationship loop anomalies, corrupted index structures.',
    replacementCond: 'Graph rebuild from cold event-log replay.',
    kpi: '99.1% Semantic Cohesion',
    auditTrail: [
      'Initialized at 2026-07-18T12:00:00Z',
      'Committed node mutation: Added "Sovereign Prompt 25"',
      'Linked "CivilizationOS" with 16 universal primitive nodes'
    ]
  }
];

export default function SovereignSwarmCommand({ onAddAuditLog }: SovereignSwarmCommandProps) {
  const [agents, setAgents] = useState<AgentProfile[]>(GENERATED_AGENTS);
  const [selectedAgentId, setSelectedAgentId] = useState<string>('ceo');
  const [searchTerm, setSearchTerm] = useState('');
  const [familyFilter, setFamilyFilter] = useState('All');
  const [topologyHoveredChannel, setTopologyHoveredChannel] = useState<string | null>(null);
  const [kernelSwarmEntities, setKernelSwarmEntities] = useState<any[]>([]);

  useEffect(() => {
    const fetchKernelSwarmData = async () => {
      try {
        const res = await fetch('/api/kernel/entities');
        if (res.ok) {
          const entities = await res.json();
          const filtered = (Array.isArray(entities) ? entities : []).filter(
            (e: any) => e.primitiveType === 'Person' || e.primitiveType === 'Process'
          );
          setKernelSwarmEntities(filtered);
        }
      } catch (err) {
        console.error('Failed to fetch kernel Person + Process in SovereignSwarmCommand', err);
      }
    };
    fetchKernelSwarmData();
  }, []);

  const [searchParams] = useSearchParams();
  const agentParam = searchParams.get('agent');
  const taskParam = searchParams.get('task');

  // URL search parameter synchronization
  useEffect(() => {
    if (agentParam) {
      const matched = agents.find(a => a.id.toLowerCase() === agentParam.toLowerCase());
      if (matched) {
        setSelectedAgentId(matched.id);
      }
    }
  }, [agentParam, agents]);

  // Computed agent families
  const families = useMemo(() => {
    return ['All', ...Array.from(new Set(agents.map(a => a.family)))];
  }, [agents]);

  // Selected agent object (supports dynamic validation journey assignment)
  const activeAgent = useMemo(() => {
    const ag = agents.find(a => a.id === selectedAgentId) || agents[0];
    if (taskParam && ag.id.toLowerCase() === 'cto') {
      return {
        ...ag,
        status: 'ACTIVE' as const,
        entropyScore: 0.08,
        mission: `[ACTIVE COGNITIVE TASK - CONTAINMENT SECURED]: ${taskParam.toUpperCase()} (Airgap Violation Risk). Verify sub-surface mesh transceiver airgap bounds and re-route transceiver signals within 50ms tolerances.`,
        auditTrail: [
          `[${new Date().toLocaleTimeString()}] Task assigned: ${taskParam.toUpperCase()} (Airgap Violation Risk)`,
          `[${new Date().toLocaleTimeString()}] Transceiver network isolation scan commenced.`,
          ...ag.auditTrail
        ]
      };
    }
    return ag;
  }, [agents, selectedAgentId, taskParam]);

  // Filtered agent list
  const filteredAgents = useMemo(() => {
    return agents.filter(a => {
      const matchFamily = familyFilter === 'All' || a.family === familyFilter;
      const matchSearch = searchTerm === '' ||
        a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.vertical.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.mission.toLowerCase().includes(searchTerm.toLowerCase());
      return matchFamily && matchSearch;
    });
  }, [agents, familyFilter, searchTerm]);

  // Swarm Stats
  const swarmStats = useMemo(() => {
    const total = 147; // Hardcoded baseline from prompt
    const simulatedActive = agents.filter(a => a.status === 'ACTIVE').length;
    const avgEntropy = (agents.reduce((acc, a) => acc + a.entropyScore, 0) / agents.length).toFixed(2);
    return {
      total,
      operational: 142, // Simulated active/operational out of 147
      avgEntropy,
      simulatedActive
    };
  }, [agents]);

  // Lifecycle control handlers
  const handleLifecycleChange = (action: 'SPAWN' | 'PAUSE' | 'RESUME' | 'REPLACE' | 'TERMINATE') => {
    let nextStatus: 'ACTIVE' | 'IDLE' | 'SUSPENDED' | 'FAILED' = 'ACTIVE';
    let logMessage = '';
    
    if (action === 'PAUSE') {
      nextStatus = 'IDLE';
      logMessage = `Suspended active cycles for agent: ${activeAgent.name}`;
    } else if (action === 'RESUME' || action === 'SPAWN') {
      nextStatus = 'ACTIVE';
      logMessage = `Bootstrapped active cognitive loop for agent: ${activeAgent.name}`;
    } else if (action === 'TERMINATE') {
      nextStatus = 'FAILED';
      logMessage = `Terminated active threads and isolated node memory: ${activeAgent.name}`;
    } else if (action === 'REPLACE') {
      nextStatus = 'ACTIVE';
      logMessage = `Executed hot-swappable container replacement compile for: ${activeAgent.name}`;
    }

    // Update state
    setAgents(prev => prev.map(a => {
      if (a.id === activeAgent.id) {
        const timestamp = new Date().toISOString();
        return {
          ...a,
          status: nextStatus,
          entropyScore: action === 'TERMINATE' ? 9.9 : action === 'REPLACE' ? 1.0 : a.entropyScore,
          auditTrail: [`[${timestamp}] Sovereign command executed: ${action}`, ...a.auditTrail]
        };
      }
      return a;
    }));

    // Add global audit log
    onAddAuditLog({
      id: `agent-lc-${Date.now()}`,
      action: `AGENT_${action}`,
      user: 'FOUNDER',
      timestamp: new Date().toLocaleTimeString(),
      details: `${logMessage}. Compliance check locked.`
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      
      {/* LEFT COLUMN: SWARM TOPOLOGY & CONTROL PANEL (7 cols) */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        
        {/* Swarm Metrics Dashboard */}
        <div className="bg-white border border-zinc-200 rounded-xl p-4.5 shadow-2xs">
          <div className="flex justify-between items-center mb-3 border-b border-zinc-100 pb-2.5">
            <h3 className="text-xs font-extrabold font-sans uppercase tracking-wider text-zinc-800 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-zinc-900 animate-pulse" />
              Sovereign Swarm Telemetry Dashboard
            </h3>
            <span className="text-[10px] font-mono text-zinc-400">Total Swarm Cap: 147 Nodes</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            <div className="bg-zinc-50 border border-zinc-150 p-2.5 rounded-lg text-center">
              <span className="block text-[8px] font-mono font-black text-zinc-400 uppercase">Operational Registry</span>
              <span className="text-lg font-mono font-black text-zinc-900">{swarmStats.total}</span>
              <span className="block text-[9px] text-zinc-500 font-medium leading-none mt-0.5">147 Nodes compiled</span>
            </div>
            <div className="bg-zinc-50 border border-zinc-150 p-2.5 rounded-lg text-center">
              <span className="block text-[8px] font-mono font-black text-zinc-400 uppercase">Active Core threads</span>
              <span className="text-lg font-mono font-black text-emerald-600 animate-pulse">{swarmStats.operational}</span>
              <span className="block text-[9px] text-emerald-600 font-bold leading-none mt-0.5">96.5% Core Active</span>
            </div>
            <div className="bg-zinc-50 border border-zinc-150 p-2.5 rounded-lg text-center">
              <span className="block text-[8px] font-mono font-black text-zinc-400 uppercase">Avg Entropy Index</span>
              <span className="text-lg font-mono font-black text-zinc-900">{swarmStats.avgEntropy}</span>
              <span className="block text-[9px] text-emerald-600 font-bold leading-none mt-0.5">↓ Optimal Bounds</span>
            </div>
            <div className="bg-zinc-50 border border-zinc-150 p-2.5 rounded-lg text-center">
              <span className="block text-[8px] font-mono font-black text-zinc-400 uppercase">Event Bus Traffic</span>
              <span className="text-lg font-mono font-black text-purple-600">324 e/s</span>
              <span className="block text-[9px] text-zinc-500 font-medium leading-none mt-0.5">CQRS Sourcing channel</span>
            </div>
          </div>
        </div>

        {/* Swarm Topology Map (Interactive SVG) */}
        <div className="bg-zinc-950 border border-zinc-850 rounded-xl p-5 shadow-lg relative min-h-[380px] flex flex-col justify-between">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }} />
          
          <div className="flex justify-between items-center border-b border-zinc-800 pb-3 z-10">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span className="text-xs font-mono font-bold text-zinc-200 uppercase tracking-wider">
                Event Bus Swarm Communication Graph (§6)
              </span>
            </div>
            <span className="text-[9px] font-mono text-zinc-500">Event Replay Mode: Active</span>
          </div>

          {/* Interactive Topology Graph SVG */}
          <div className="relative flex-1 flex items-center justify-center my-4 h-[240px] select-none">
            <svg className="w-full h-full absolute inset-0 pointer-events-none" viewBox="0 0 500 240">
              {/* Communication paths from center Event Bus */}
              {agents.map((ag, idx) => {
                const angle = (idx / agents.length) * 2 * Math.PI;
                const x = 250 + 170 * Math.cos(angle);
                const y = 120 + 85 * Math.sin(angle);
                const isHovered = topologyHoveredChannel === ag.id;
                const isSelected = ag.id === selectedAgentId;
                
                return (
                  <g key={`line-${ag.id}`}>
                    <line 
                      x1="250" 
                      y1="120" 
                      x2={x} 
                      y2={y} 
                      stroke={isSelected ? '#fbbf24' : isHovered ? '#38bdf8' : '#27272a'} 
                      strokeWidth={isSelected ? '2' : '1'}
                      strokeDasharray={isSelected ? '5 3' : 'none'}
                    />
                    {/* Animate packet pulses */}
                    {ag.status === 'ACTIVE' && (
                      <circle r="2.5" fill={isSelected ? '#fbbf24' : '#a855f7'}>
                        <animateMotion 
                          path={`M 250 120 L ${x} ${y}`} 
                          dur={`${2 + idx * 0.4}s`} 
                          repeatCount="indefinite" 
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Central Event Bus Hub */}
            <div className="absolute w-20 h-20 rounded-full bg-zinc-900 border-2 border-purple-500 flex flex-col items-center justify-center text-center shadow-lg z-20">
              <span className="text-[7.5px] font-mono text-purple-400 uppercase tracking-widest leading-none">CQRS</span>
              <span className="text-[10px] font-mono font-black text-white">EVENT BUS</span>
              <span className="text-[7px] font-mono text-zinc-500 mt-0.5 animate-pulse">0.0.0.0</span>
            </div>

            {/* Orbiting Agent Nodes */}
            {agents.map((ag, idx) => {
              const angle = (idx / agents.length) * 2 * Math.PI;
              const leftPercent = 50 + 34 * Math.cos(angle);
              const topPercent = 50 + 35 * Math.sin(angle);
              const isSelected = ag.id === selectedAgentId;
              const isFailed = ag.status === 'FAILED';
              const isIdle = ag.status === 'IDLE';

              return (
                <button
                  key={ag.id}
                  onClick={() => setSelectedAgentId(ag.id)}
                  onMouseEnter={() => setTopologyHoveredChannel(ag.id)}
                  onMouseLeave={() => setTopologyHoveredChannel(null)}
                  className={`absolute w-10 h-10 rounded-lg border-2 flex flex-col items-center justify-center text-center transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 ${
                    isSelected 
                      ? 'border-amber-400 bg-zinc-900 text-amber-400 shadow-lg scale-110' 
                      : isFailed
                      ? 'border-red-600 bg-red-950/80 text-red-400'
                      : isIdle
                      ? 'border-zinc-700 bg-zinc-900 text-zinc-500'
                      : 'border-zinc-800 bg-zinc-900 hover:border-zinc-600 text-zinc-300'
                  }`}
                  style={{ left: `${leftPercent}%`, top: `${topPercent}%` }}
                >
                  <span className="text-[8px] font-mono font-bold leading-none">{ag.name.substring(9, 12) || ag.name.substring(0, 3)}</span>
                  <span className="text-[6.5px] font-mono text-[9px] leading-none opacity-55 mt-0.5">
                    {ag.status === 'ACTIVE' ? 'A3' : ag.status === 'FAILED' ? 'ERR' : 'IDL'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 border-t border-zinc-900 pt-2 z-10">
            <span>Hover nodes to trace live CQRS event channels.</span>
            <span>Network Status: <span className="text-emerald-500 font-bold">STABLE</span></span>
          </div>
        </div>

        {/* Real-time Event Logger Feed */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-black">
              Swarm Audit Log Ledger (Immutable)
            </span>
            <span className="text-[9px] font-mono text-emerald-400">● LIVE FEED</span>
          </div>
          <div className="bg-zinc-950 rounded-lg p-3 h-[130px] overflow-y-auto font-mono text-[9.5px] leading-relaxed text-zinc-400 space-y-2">
            <div className="text-zinc-600">[SYSTEM] Core Swarm compiled successfully in 12.8ms.</div>
            <div className="text-zinc-600">[SECURE] Session verification signed: sha256-dec-9f87c2...</div>
            {activeAgent.auditTrail.map((at, idx) => (
              <div key={idx} className="text-zinc-300 border-l border-zinc-800 pl-2">
                <span className="text-amber-500 font-bold">[{activeAgent.name}]</span> {at}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: AGENT PROFILES & CONSTITUTIONAL CONTROLS (5 cols) */}
      <div className="lg:col-span-5 flex flex-col gap-5">
        
        {/* Agent Registry Search Column */}
        <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-2xs">
          <div className="flex justify-between items-center mb-3 border-b border-zinc-100 pb-2.5">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-800">
              Active Agent Registry
            </h4>
            <span className="text-[9px] font-mono text-zinc-500 bg-zinc-100 border border-zinc-200 px-1.5 py-0.2 rounded font-bold">
              Found: {filteredAgents.length}
            </span>
          </div>

          <div className="flex gap-2 mb-3">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-zinc-400" />
              <input
                type="text"
                placeholder="Search swarm agents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 focus:border-zinc-400 rounded-lg pl-8 pr-3 py-1.5 text-xs text-zinc-800 outline-hidden font-sans"
              />
            </div>
            <select
              value={familyFilter}
              onChange={(e) => setFamilyFilter(e.target.value)}
              className="bg-zinc-50 border border-zinc-200 rounded-lg px-2 text-xs text-zinc-700 outline-hidden"
            >
              {families.map(f => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>

          {/* Scrollable list of agents */}
          <div className="space-y-1.5 max-h-[195px] overflow-y-auto pr-1">
            {filteredAgents.map(ag => {
              const isSelected = ag.id === selectedAgentId;
              const isFailed = ag.status === 'FAILED';
              return (
                <button
                  key={ag.id}
                  onClick={() => setSelectedAgentId(ag.id)}
                  className={`w-full text-left p-2.5 rounded-lg border transition-all flex justify-between items-center ${
                    isSelected 
                      ? 'bg-zinc-900 border-zinc-950 text-white shadow-sm'
                      : 'bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${
                      isFailed ? 'bg-red-500' : ag.status === 'IDLE' ? 'bg-zinc-400' : 'bg-emerald-500 animate-pulse'
                    }`} />
                    <div className="leading-tight">
                      <span className="font-sans font-bold text-xs block">{ag.name}</span>
                      <span className={`text-[8.5px] font-mono ${isSelected ? 'text-zinc-400' : 'text-zinc-500'}`}>
                        {ag.title}
                      </span>
                    </div>
                  </div>
                  <span className={`text-[8px] font-mono border px-1.5 py-0.2 rounded ${
                    isSelected ? 'bg-zinc-800 border-zinc-750 text-amber-400' : 'bg-white border-zinc-250 text-zinc-600'
                  }`}>
                    {ag.vertical}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Agent Profile Viewer & Governance Controls */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-2xs">
          <div className="flex justify-between items-center border-b border-zinc-100 pb-3 mb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-zinc-800">
              Constitutional Profile & Governance (§6)
            </span>
            <LifecycleBadge state={activeAgent.status === 'ACTIVE' ? 'active' : activeAgent.status === 'FAILED' ? 'terminal' : 'declared'} size="sm" />
          </div>

          <div className="space-y-3 max-h-[355px] overflow-y-auto pr-1">
            <div className="p-3 bg-zinc-50 border border-zinc-150 rounded-lg">
              <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block">Mission Statement</span>
              <p className="text-xs text-zinc-700 font-sans font-medium leading-relaxed">{activeAgent.mission}</p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-2.5 bg-zinc-50 border border-zinc-150 rounded-lg">
                <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block">Authority Limit</span>
                <span className="text-[10px] text-zinc-800 font-sans font-bold block">{activeAgent.authority}</span>
              </div>
              <div className="p-2.5 bg-zinc-50 border border-zinc-150 rounded-lg">
                <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block">Decision bounds</span>
                <span className="text-[10px] text-zinc-800 font-sans font-semibold block">{activeAgent.decisionAuth}</span>
              </div>
            </div>

            <div className="p-2.5 bg-zinc-50 border border-zinc-150 rounded-lg">
              <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block">Active Responsibility</span>
              <p className="text-[10.5px] text-zinc-600 font-sans leading-normal">{activeAgent.responsibility}</p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-2.5 bg-zinc-50 border border-zinc-150 rounded-lg">
                <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block">Knowledge Scope</span>
                <p className="text-[10px] text-zinc-600 font-sans leading-normal truncate">{activeAgent.knowledgeScope}</p>
              </div>
              <div className="p-2.5 bg-zinc-50 border border-zinc-150 rounded-lg">
                <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block">Memory Layer</span>
                <p className="text-[10px] text-zinc-600 font-sans leading-normal">{activeAgent.memoryScope}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-2.5 bg-zinc-50 border border-zinc-150 rounded-lg">
                <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block">Comm Protocol</span>
                <p className="text-[10px] text-zinc-600 font-mono leading-normal">{activeAgent.commProto}</p>
              </div>
              <div className="p-2.5 bg-zinc-50 border border-zinc-150 rounded-lg">
                <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block">Escalation path</span>
                <p className="text-[10px] text-zinc-600 font-sans leading-normal">{activeAgent.escalationPath}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-2.5 bg-zinc-50 border border-zinc-150 rounded-lg">
                <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block">Termination Conditions</span>
                <p className="text-[10px] text-zinc-600 font-sans leading-normal">{activeAgent.terminationCond}</p>
              </div>
              <div className="p-2.5 bg-zinc-50 border border-zinc-150 rounded-lg">
                <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block">Replacement Conditions</span>
                <p className="text-[10px] text-zinc-600 font-sans leading-normal">{activeAgent.replacementCond}</p>
              </div>
            </div>
          </div>

          {/* Cross-Module Navigation Connections */}
          <div className="border-t border-zinc-100 pt-3.5 mt-3.5">
            <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block mb-2">
              Cross-Module Navigation Coordinates (Click to Route)
            </span>
            <div className="grid grid-cols-3 gap-2">
              <Link
                to={`/graph?node=${activeAgent.id}`}
                className="p-2 rounded-lg border border-zinc-200 hover:border-amber-400 hover:bg-amber-50/50 text-zinc-700 text-[10px] font-mono font-bold flex flex-col items-center justify-center gap-1 transition-all text-center"
              >
                <span>🌐 System Graph</span>
              </Link>
              <Link
                to={`/memory?agent=${activeAgent.id}`}
                className="p-2 rounded-lg border border-zinc-200 hover:border-amber-400 hover:bg-amber-50/50 text-zinc-700 text-[10px] font-mono font-bold flex flex-col items-center justify-center gap-1 transition-all text-center"
              >
                <span>🧠 Memory Log</span>
              </Link>
              <Link
                to={`/events?agent=${activeAgent.id}`}
                className="p-2 rounded-lg border border-zinc-200 hover:border-amber-400 hover:bg-amber-50/50 text-zinc-700 text-[10px] font-mono font-bold flex flex-col items-center justify-center gap-1 transition-all text-center"
              >
                <span>📡 Event Streams</span>
              </Link>
            </div>
          </div>

          {/* Interactive Core Governance Controls */}
          <div className="border-t border-zinc-100 pt-4 mt-4">
            <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block mb-3">
              Sovereign Governance Lifecycle Controls (§6)
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleLifecycleChange(activeAgent.status === 'ACTIVE' ? 'PAUSE' : 'RESUME')}
                className={`p-2 rounded-lg border text-xs font-sans font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                  activeAgent.status === 'ACTIVE'
                    ? 'border-zinc-250 hover:bg-zinc-100 text-zinc-700 bg-white'
                    : 'border-emerald-200 hover:bg-emerald-100 bg-emerald-50 text-emerald-800'
                }`}
              >
                {activeAgent.status === 'ACTIVE' ? (
                  <>
                    <Pause className="w-4 h-4 text-zinc-600" />
                    <span>Pause Agent</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-emerald-600" />
                    <span>Resume Agent</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleLifecycleChange('REPLACE')}
                className="p-2 rounded-lg border border-blue-200 hover:bg-blue-100 bg-blue-50 text-blue-800 text-xs font-sans font-bold flex flex-col items-center justify-center gap-1 transition-all"
              >
                <RefreshCw className="w-4 h-4 text-blue-600 animate-spin-slow" />
                <span>Replace / Sync</span>
              </button>

              <button
                type="button"
                onClick={() => handleLifecycleChange('TERMINATE')}
                className="p-2 rounded-lg border border-red-200 hover:bg-red-100 bg-red-50 text-red-800 text-xs font-sans font-bold flex flex-col items-center justify-center gap-1 transition-all"
              >
                <ShieldAlert className="w-4 h-4 text-red-600" />
                <span>Terminate</span>
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
