export type NodeType = 
  | 'People' 
  | 'Orgs' 
  | 'Knowledge' 
  | 'Projects' 
  | 'Assets' 
  | 'Capabilities' 
  | 'Processes' 
  | 'Laws' 
  | 'Resources' 
  | 'Infrastructure' 
  | 'Markets' 
  | 'Research' 
  | 'Technologies';

export type EdgeType = 
  | 'owns' 
  | 'creates' 
  | 'depends_on' 
  | 'requires' 
  | 'improves' 
  | 'conflicts_with' 
  | 'governs' 
  | 'delegates' 
  | 'learns_from';

export interface GraphNode {
  id: string;
  label: string;
  type: NodeType;
  val: number; // weight
  x: number;
  y: number;
  description: string;
  owner: string;
  confidence: number;
  lastUpdated: string;
  status: 'ACTIVE' | 'WARNING' | 'FAILED' | 'GHOST';
  evidenceRefs: string[];
}

export interface GraphEdge {
  source: string;
  target: string;
  label: EdgeType;
  strength: number; // 1-10
  evidence: string;
  timestamp: string;
}

export const GRAPH_NODES: GraphNode[] = [
  { id: 'as_group', label: 'AS Group', type: 'Orgs', val: 22, x: 450, y: 250, description: 'Deep Tech holding structure managing strategic assets across geology, autonomous systems, software, and defense.', owner: 'Founder Ali Subhan', confidence: 100, lastUpdated: 'Karachi, 1 hr ago', status: 'ACTIVE', evidenceRefs: ['V0', 'V1', 'V2'] },
  { id: 'braqmind', label: 'BraqMind Inc', type: 'Orgs', val: 18, x: 250, y: 180, description: 'Cognitive R&D unit compiling CivilizationOS, sovereign reasoning kernels, and context engines.', owner: 'AS Group Intelligence', confidence: 99, lastUpdated: 'Karachi, 10 mins ago', status: 'ACTIVE', evidenceRefs: ['V0', 'V3'] },
  { id: 'as_miner', label: 'AS Industrial & Mining', type: 'Orgs', val: 16, x: 650, y: 380, description: 'Rugged copper exploration, drilling automation, and subsurface sensor deployments in Chagai, Baluchistan.', owner: 'AS Group Heavy Industries', confidence: 95, lastUpdated: 'Karachi, 15 mins ago', status: 'ACTIVE', evidenceRefs: ['V0', 'V8', 'V9'] },
  { id: 'as_defense', label: 'AS Defense & Aerospace', type: 'Orgs', val: 15, x: 450, y: 120, description: 'Tactical communications, secure transceiver networks, and localized aerospace software architectures.', owner: 'AS Group Strategic Division', confidence: 98, lastUpdated: 'Karachi, 1 hr ago', status: 'ACTIVE', evidenceRefs: ['V0', 'V10'] },
  { id: 'tasin', label: 'TASIN Academy', type: 'Orgs', val: 14, x: 650, y: 120, description: 'Regional CS & Systems Software Training Institute running automated AST compilation sandbox testers.', owner: 'AS Group Education', confidence: 99, lastUpdated: 'Karachi, 5 mins ago', status: 'ACTIVE', evidenceRefs: ['V0', 'V11'] },
  
  // People Nodes
  { id: 'founder', label: 'Ali Subhan', type: 'People', val: 20, x: 450, y: 380, description: 'Founder, primary system architect, and sovereign governor of CivilizationOS.', owner: 'Self', confidence: 100, lastUpdated: 'Active Session', status: 'ACTIVE', evidenceRefs: ['V1'] },
  { id: 'ceo', label: 'Sovereign-CEO', type: 'People', val: 14, x: 150, y: 250, description: 'Holding-level autonomous executive orchestrator managing resource allocation vectors.', owner: 'AS Group Executive Board', confidence: 98, lastUpdated: 'Synced, 5 mins ago', status: 'ACTIVE', evidenceRefs: ['V3', 'V4'] },
  { id: 'cto', label: 'Sovereign-CTO', type: 'People', val: 13, x: 150, y: 120, description: 'Autonomous systems code linter, secure firmware signer, and pattern compiler.', owner: 'AS Group R&D Division', confidence: 97, lastUpdated: 'Synced, 12 mins ago', status: 'ACTIVE', evidenceRefs: ['V3', 'V5'] },
  { id: 'coo', label: 'Sovereign-COO', type: 'People', val: 12, x: 150, y: 380, description: 'Autonomous operations coordinator managing heavy excavator dispatch and sensor syncs.', owner: 'AS Group Operations', confidence: 96, lastUpdated: 'Synced, 25 mins ago', status: 'ACTIVE', evidenceRefs: ['V3', 'V8'] },
  
  // Technologies & Capabilities
  { id: 'civilization_os', label: 'CivilizationOS', type: 'Technologies', val: 19, x: 300, y: 320, description: 'Our unified local cognitive operating system coordinating the entire sovereign enterprise state.', owner: 'BraqMind R&D', confidence: 100, lastUpdated: 'Compiled, v0.6', status: 'ACTIVE', evidenceRefs: ['V4', 'V5'] },
  { id: 'swarm', label: 'Multi-Agent Swarm', type: 'Capabilities', val: 15, x: 250, y: 50, description: 'Dynamic execution pool containing 147 specialized agent micro-cores with auto-negotiation.', owner: 'BraqMind Intelligence', confidence: 97, lastUpdated: 'Active, 147 Cores', status: 'ACTIVE', evidenceRefs: ['V3', 'V4'] },
  { id: 'digital_twin', label: 'Digital Twin Sim', type: 'Capabilities', val: 14, x: 300, y: 450, description: '6-Horizon temporal simulation engine modeling geomechanical strain, project slips, and cash flows.', owner: 'BraqMind R&D', confidence: 96, lastUpdated: 'Stable, 6 Horizons', status: 'ACTIVE', evidenceRefs: ['V4', 'V10'] },
  { id: 'ast_grader', label: 'AST Sandbox Grader', type: 'Technologies', val: 12, x: 800, y: 120, description: 'Client-side WASM sandboxed test harness measuring structural complexity of student compiler files.', owner: 'TASIN Academy', confidence: 98, lastUpdated: 'Karachi, Real-Time Feed', status: 'ACTIVE', evidenceRefs: ['V4', 'V11'] },
  
  // Knowledge & Research
  { id: 'education', label: 'Systems Syllabus', type: 'Knowledge', val: 11, x: 650, y: 50, description: 'Core academic syllabus focusing on low-level compilation, zero-trust memory, and localized databases.', owner: 'TASIN Curriculum Board', confidence: 99, lastUpdated: 'Karachi, 2 days ago', status: 'ACTIVE', evidenceRefs: ['V11'] },
  { id: 'geology_model', label: '3D Orebody Mesh', type: 'Knowledge', val: 12, x: 800, y: 380, description: 'Subterranean 3D geomechanical model mapping fracture zones and dense copper mineral veins in Chagai.', owner: 'AS-MINER Exploration', confidence: 94, lastUpdated: 'Synced, 2 hrs ago', status: 'ACTIVE', evidenceRefs: ['V6', 'V9'] },
  { id: 'materials_res', label: 'Composite Lattice', type: 'Research', val: 11, x: 800, y: 480, description: 'Next-generation structural compound formulated for deep mine shafts to mitigate tectonic shifting strain.', owner: 'AS Research Institute', confidence: 92, lastUpdated: 'Static Archive', status: 'ACTIVE', evidenceRefs: ['V6'] },
  
  // Assets & Infrastructure
  { id: 'chagai_mine', label: 'Chagai Copper Asset', type: 'Assets', val: 18, x: 850, y: 250, description: 'Strategic copper-gold mining property in Baluchistan with estimated NPV of $140M.', owner: 'AS Industrial & Mining', confidence: 100, lastUpdated: 'Karachi, 1 day ago', status: 'ACTIVE', evidenceRefs: ['V7', 'V10'] },
  { id: 'tunnel_mesh', label: 'Tunnel Strain Mesh', type: 'Infrastructure', val: 13, x: 920, y: 320, description: 'Physical sensor nodes measuring seismic strain and air quality in deep tunnels under Chagai.', owner: 'AS-MINER Geotechnics', confidence: 95, lastUpdated: 'Real-Time Feed', status: 'ACTIVE', evidenceRefs: ['V8', 'V12'] },
  { id: 'rf_mesh', label: 'Airgap RF-Mesh', type: 'Infrastructure', val: 14, x: 600, y: 220, description: 'Hardened, local-only low-frequency radio transceiver mesh operating under zero internet dependency.', owner: 'AS Defense Tactical Net', confidence: 98, lastUpdated: 'Karachi, Stable Feed', status: 'ACTIVE', evidenceRefs: ['V8', 'V12'] },
  { id: 'drone_port', label: 'Tactical Drone Port', type: 'Infrastructure', val: 12, x: 600, y: 480, description: 'Unmanned aerospace drone landing facility with automatic battery rechargers and directional RF pings.', owner: 'AS Defense Aerospace', confidence: 96, lastUpdated: 'Karachi, Online', status: 'ACTIVE', evidenceRefs: ['V10', 'V12'] },
  
  // Processes, Laws & Markets
  { id: 'double_entry', label: 'Double-Entry Ledger', type: 'Processes', val: 12, x: 450, y: 480, description: 'Deterministic holding-wide bookkeeping matching capital allocation requests with hardware logs.', owner: 'Executive Finance', confidence: 99, lastUpdated: 'Locked, 30 mins ago', status: 'ACTIVE', evidenceRefs: ['V13', 'V15'] },
  { id: 'carbon_comp', label: 'Carbon Compliance', type: 'Laws', val: 11, x: 450, y: 550, description: 'Audit policies limiting carbon emission rates on heavy exploration vehicles and smelting plants.', owner: 'Regulatory Office', confidence: 99, lastUpdated: 'Karachi, Stable Audit', status: 'ACTIVE', evidenceRefs: ['V13'] },
  { id: 'sec_protocols', label: 'Security Invariants', type: 'Laws', val: 15, x: 300, y: 100, description: 'The system air-gap standards prohibiting direct external network queries in internal enclaves.', owner: 'AS Group Council', confidence: 100, lastUpdated: 'Karachi, Locked', status: 'ACTIVE', evidenceRefs: ['V1', 'V13'] },
  { id: 'copper_market', label: 'Copper Commodities', type: 'Markets', val: 13, x: 920, y: 180, description: 'International exchange markets tracking standard copper demand metrics.', owner: 'Global Finance Node', confidence: 95, lastUpdated: 'Market Feed Synced', status: 'ACTIVE', evidenceRefs: ['V7'] }
];

export const GRAPH_EDGES: GraphEdge[] = [
  { source: 'founder', target: 'as_group', label: 'governs', strength: 10, evidence: 'Corporate Invariant 01A', timestamp: 'Active Session' },
  { source: 'as_group', target: 'braqmind', label: 'owns', strength: 10, evidence: 'Corporate Registry 001B', timestamp: '1 hr ago' },
  { source: 'as_group', target: 'as_miner', label: 'owns', strength: 10, evidence: 'Corporate Registry 002B', timestamp: '1 hr ago' },
  { source: 'as_group', target: 'as_defense', label: 'owns', strength: 9, evidence: 'Corporate Registry 003B', timestamp: '1 hr ago' },
  { source: 'as_group', target: 'tasin', label: 'delegates', strength: 8, evidence: 'Educational Endowment Charter', timestamp: '1 hr ago' },
  
  { source: 'braqmind', target: 'civilization_os', label: 'creates', strength: 10, evidence: 'V4 Product Specs', timestamp: '10 mins ago' },
  { source: 'ceo', target: 'as_group', label: 'governs', strength: 9, evidence: 'Sovereign-CEO Fine-Tuning Params', timestamp: '5 mins ago' },
  { source: 'cto', target: 'braqmind', label: 'governs', strength: 9, evidence: 'Compiler Security Signoff Guidelines', timestamp: '12 mins ago' },
  { source: 'coo', target: 'as_miner', label: 'governs', strength: 8, evidence: 'Tactical Mining Dispatch Standard', timestamp: '25 mins ago' },
  
  { source: 'ceo', target: 'swarm', label: 'governs', strength: 9, evidence: 'Swarm Orchestrator Config v2.4', timestamp: '5 mins ago' },
  { source: 'cto', target: 'civilization_os', label: 'improves', strength: 9, evidence: 'GitHub Release Tag v0.6', timestamp: '12 mins ago' },
  { source: 'coo', target: 'digital_twin', label: 'requires', strength: 8, evidence: 'Risk Forecast parameters', timestamp: '25 mins ago' },
  
  { source: 'tasin', target: 'education', label: 'improves', strength: 9, evidence: 'Syllabus Version 4.1', timestamp: '5 mins ago' },
  { source: 'tasin', target: 'ast_grader', label: 'creates', strength: 9, evidence: 'WASM Sandbox execution profile', timestamp: '5 mins ago' },
  { source: 'ast_grader', target: 'civilization_os', label: 'depends_on', strength: 8, evidence: 'Grader telemetry endpoint mapping', timestamp: 'Real-Time Feed' },
  
  { source: 'as_miner', target: 'chagai_mine', label: 'owns', strength: 10, evidence: 'Mining Lease License ML-741', timestamp: '15 mins ago' },
  { source: 'as_miner', target: 'double_entry', label: 'requires', strength: 9, evidence: 'Financial Compliance Guideline', timestamp: '15 mins ago' },
  { source: 'chagai_mine', target: 'tunnel_mesh', label: 'requires', strength: 8, evidence: 'Geomechanical Safety Standard v2', timestamp: 'Real-Time Feed' },
  { source: 'chagai_mine', target: 'rf_mesh', label: 'depends_on', strength: 9, evidence: 'Telemetry Transceiver spec', timestamp: 'Real-Time Feed' },
  
  { source: 'tunnel_mesh', target: 'geology_model', label: 'improves', strength: 7, evidence: 'Seismic sensor stream downsampler', timestamp: 'Real-Time Feed' },
  { source: 'tunnel_mesh', target: 'rf_mesh', label: 'requires', strength: 8, evidence: 'Transceiver routing mapping', timestamp: 'Real-Time Feed' },
  { source: 'geology_model', target: 'materials_res', label: 'learns_from', strength: 8, evidence: 'Composite Lattice structural strain test', timestamp: '2 hrs ago' },
  { source: 'materials_res', target: 'tunnel_mesh', label: 'improves', strength: 7, evidence: 'Drill shaft structural parameters', timestamp: 'Static Archive' },
  
  { source: 'as_defense', target: 'drone_port', label: 'owns', strength: 9, evidence: 'Aerospace Drone Port Site ML-4', timestamp: '1 hr ago' },
  { source: 'drone_port', target: 'rf_mesh', label: 'depends_on', strength: 8, evidence: 'Directional RF transceiver spec', timestamp: 'Karachi, Online' },
  
  { source: 'civilization_os', target: 'sec_protocols', label: 'requires', strength: 10, evidence: 'Sovereign Network air-gap checklist', timestamp: 'Compiled, v0.6' },
  { source: 'sec_protocols', target: 'rf_mesh', label: 'governs', strength: 9, evidence: 'Cryptographic air-gap firewall', timestamp: 'Karachi, Locked' },
  { source: 'double_entry', target: 'carbon_comp', label: 'governs', strength: 8, evidence: 'Green Ledger audit specifications', timestamp: '30 mins ago' },
  { source: 'double_entry', target: 'civilization_os', label: 'requires', strength: 9, evidence: 'Double-entry software database link', timestamp: '30 mins ago' },
  { source: 'chagai_mine', target: 'copper_market', label: 'depends_on', strength: 7, evidence: 'Refinement yield market projections', timestamp: '1 day ago' },
  { source: 'founder', target: 'sec_protocols', label: 'creates', strength: 10, evidence: 'Original Invariant Commitment', timestamp: 'Active Session' },
  { source: 'founder', target: 'civilization_os', label: 'creates', strength: 10, evidence: 'Repository Init Commitment', timestamp: 'Active Session' }
];
