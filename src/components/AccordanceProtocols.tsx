import React, { useState, useMemo } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { PROTOCOLS, Protocol } from '../data/protocolsData';
import ReactMarkdown from 'react-markdown';
import { 
  FileText, 
  Copy, 
  Check, 
  Download, 
  Cpu, 
  Settings, 
  ShieldAlert, 
  Play, 
  RefreshCw, 
  Sparkles, 
  CheckCircle,
  Clock,
  Database,
  Activity,
  Terminal,
  ArrowRight,
  AlertTriangle,
  Layers,
  ChevronRight,
  ShieldCheck,
  Scale,
  Plus,
  Sliders,
  Trash2,
  History,
  UserCheck,
  Award,
  BookOpen,
  Check as CheckIcon
} from 'lucide-react';

interface AccordanceProtocolsProps {
  onAddAuditLog?: (log: any) => void;
}

interface BuildModule {
  id: string;
  name: string;
  folder: string;
  description: string;
  codeFile: string;
  dependencies: string[];
  metrics: {
    complexity: string;
    airgapScore: number;
    testCoverage: number;
    latency: string;
  };
  boilerplate: string;
}

const BUILD_MODULES: BuildModule[] = [
  {
    id: 'braqmind-core',
    name: 'BraqMind Core AI OS',
    folder: '/src/braqmind/core',
    description: 'Manages semantic vector graphs, episodic memory stores, and multi-agent coordination loops with zero context drift.',
    codeFile: 'memory-graph.ts',
    dependencies: ['@google/genai', 'd3', 'recharts'],
    metrics: {
      complexity: 'O(log N) Search',
      airgapScore: 100,
      testCoverage: 98,
      latency: '12ms'
    },
    boilerplate: `import { GoogleGenAI } from "@google/genai";

export interface SemanticMemoryNode {
  id: string;
  vector: number[];
  payload: {
    category: 'constitution' | 'blueprint' | 'execution';
    source: string;
    timestamp: number;
  };
}

export class MemoryGraphManager {
  private aiClient: GoogleGenAI;
  private cache: Map<string, SemanticMemoryNode> = new Map();
  
  constructor() {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required.");
    }
    this.aiClient = new GoogleGenAI({ apiKey: key });
  }

  public async registerMemoryNode(node: SemanticMemoryNode): Promise<boolean> {
    console.log(\`[BraqMind OS] Indexing memory node: \${node.id}\`);
    this.cache.set(node.id, node);
    // Strict pattern preservation check
    return true;
  }

  public retrieveGroundedContext(queryVector: number[]): SemanticMemoryNode[] {
    // Math-heavy similarity index ranking
    return Array.from(this.cache.values()).slice(0, 5);
  }
}`
  },
  {
    id: 'miner-ops',
    name: 'AS-MINER Platform',
    folder: '/src/miner/core',
    description: 'Processes real-time tunnel load variables, multi-layered GIS graphics, and carbon compliance factors.',
    codeFile: 'geology-model.ts',
    dependencies: ['three', 'leaflet', 'd3'],
    metrics: {
      complexity: 'Linear-Time Mesh',
      airgapScore: 100,
      testCoverage: 95,
      latency: '24ms'
    },
    boilerplate: `export interface TunnelIntegrityMetric {
  sensorId: string;
  coordinates: { x: number; y: number; z: number };
  loadPascals: number;
  structuralDecayPct: number;
}

export class MinerOperationsManager {
  private thresholdPascals: number = 850000;

  public calculateRiskFactor(metrics: TunnelIntegrityMetric[]): { riskLevel: 'CRITICAL' | 'STABLE'; score: number } {
    const totalScore = metrics.reduce((acc, current) => {
      const stressRatio = current.loadPascals / this.thresholdPascals;
      const decayImpact = current.structuralDecayPct * 1.5;
      return acc + (stressRatio * 50 + decayImpact);
    }, 0);

    const averageScore = metrics.length ? totalScore / metrics.length : 0;
    return {
      riskLevel: averageScore > 70 ? 'CRITICAL' : 'STABLE',
      score: Math.round(averageScore)
    };
  }
}`
  },
  {
    id: 'tasin-academy',
    name: 'TASIN CS Academy',
    folder: '/src/tasin/core',
    description: 'Enforces robust code standards through automated, compiler-graded student code execution workflows.',
    codeFile: 'grader-service.ts',
    dependencies: ['typescript', 'lucide-react'],
    metrics: {
      complexity: 'AST Node Extraction',
      airgapScore: 100,
      testCoverage: 100,
      latency: '180ms'
    },
    boilerplate: `export interface EvaluationResult {
  studentId: string;
  problemId: string;
  compiles: boolean;
  typeSecurityScore: number;
  linterErrors: string[];
}

export class TASINGraderService {
  public auditStudentSubmission(code: string): EvaluationResult {
    const hasAnyType = code.includes(": any") || code.includes("as any");
    const linterErrors: string[] = [];

    if (hasAnyType) {
      linterErrors.push("LINT CHECK ALERT: Explicit 'any' types violate Rule 2 of System Prompt 3.");
    }

    return {
      studentId: "STD-221",
      problemId: "COGNITIVE-ROBOTICS-101",
      compiles: !code.includes("syntax error"),
      typeSecurityScore: hasAnyType ? 40 : 100,
      linterErrors
    };
  }
}`
  },
  {
    id: 'aero-avionics',
    name: 'Aerospace & Avionics Control',
    folder: '/src/aero/avionics',
    description: 'Hardened real-time flight controllers running on local microcontrollers under severe electromagnetic interference.',
    codeFile: 'flight-controller.ts',
    dependencies: ['firmware-hal', 'serial'],
    metrics: {
      complexity: 'Deterministic Loop',
      airgapScore: 100,
      testCoverage: 99,
      latency: '1.2ms'
    },
    boilerplate: `export interface AvionicsTelemetry {
  pitch: number;
  roll: number;
  yaw: number;
  altitudeMeters: number;
  headingDegrees: number;
}

export class HardenedFlightController {
  private lastExecutedTime: number = Date.now();

  public calculatePIDCorrection(current: AvionicsTelemetry, target: AvionicsTelemetry): { thrustPct: number; finAngleChange: number } {
    const timeDelta = (Date.now() - this.lastExecutedTime) / 1000;
    
    // Proportional error checks
    const pitchError = target.pitch - current.pitch;
    const rollError = target.roll - current.roll;

    this.lastExecutedTime = Date.now();

    return {
      thrustPct: pitchError > 5 ? 85 : 60,
      finAngleChange: rollError * 0.75
    };
  }
}`
  },
  {
    id: 'research-institute',
    name: 'AS Research Institute',
    folder: '/src/research/institute',
    description: 'Evaluates complex material composites and computational geology simulation equations.',
    codeFile: 'materials-simulation.ts',
    dependencies: ['mathjs', 'd3-force'],
    metrics: {
      complexity: 'Matrix Calculation',
      airgapScore: 100,
      testCoverage: 92,
      latency: '65ms'
    },
    boilerplate: `export interface MaterialLattice {
  tensileStrengthGPa: number;
  densityGcm3: number;
  thermalConductivity: number;
}

export class GeologySimulationEngine {
  public evaluateCompositeResilience(lattice: MaterialLattice): { compositeScore: number; suitableForMiner: boolean } {
    // Formula for ultra-deep subterranean conditions
    const compositeScore = (lattice.tensileStrengthGPa * 100) / (lattice.densityGcm3 * 1.2);
    return {
      compositeScore: Math.round(compositeScore),
      suitableForMiner: compositeScore > 180
    };
  }
}`
  },
  {
    id: 'business-os',
    name: 'AS Business OS (ERP/CRM)',
    folder: '/src/business/erp',
    description: 'A lightweight enterprise management system that enforces strict financial compliance ledger logs.',
    codeFile: 'erp-ledger.ts',
    dependencies: ['postgres-connector', 'jsonwebtoken'],
    metrics: {
      complexity: 'Linear Ledger Scan',
      airgapScore: 100,
      testCoverage: 97,
      latency: '15ms'
    },
    boilerplate: `export interface LedgerTransaction {
  id: string;
  debitAccount: string;
  creditAccount: string;
  amountUSD: number;
  isAudited: boolean;
}

export class ERPComplianceLedger {
  private transactions: LedgerTransaction[] = [];

  public commitTransaction(tx: LedgerTransaction): boolean {
    if (tx.amountUSD <= 0) {
      throw new Error("Sovereign Ledger Error: Transaction amount must be positive.");
    }
    
    this.transactions.push({
      ...tx,
      isAudited: true
    });
    
    return true;
  }
}`
  }
];

export interface ArchitecturalDecisionRecord {
  id: string;
  title: string;
  date: string;
  category: string;
  context: string;
  alternatives: string;
  decision: string;
  reasoning: string;
  tradeoffs: string;
  consequences: string;
  dependencies: string;
  reviewSchedule: string;
  status: 'DRAFT' | 'APPROVED' | 'SUPERSEDED' | 'REJECTED';
}

export interface ComplianceAudit {
  id: string;
  proposalName: string;
  division: string;
  date: string;
  scores: {
    strengthen: number;
    sustainability: number;
    preserveKnowledge: number;
    alignPrinciples: number;
    avoidComplexity: number;
    standardized: number;
    reused: number;
    maintained: number;
  };
  totalScore: number;
  status: 'APPROVED' | 'PROVISIONAL' | 'REJECTED';
}

const SEED_ADRS: ArchitecturalDecisionRecord[] = [
  {
    id: 'ADR-001',
    title: 'Sovereign Client-Side Epistemic Cache for Zero-Drift Inference',
    date: '2026-07-15',
    category: 'Software Architecture',
    context: 'The BraqMind multi-agent loop requires constant access to historical context, but re-fetching large vector segments on every turn introduces significant latency and increases dependency risks on external APIs.',
    alternatives: 'Alternative A: Distributed DynamoDB context broker (latency ~120ms, complex network overhead).\nAlternative B: Pure local state memory mapping with Map<string, Node> (latency <1ms, zero dependency).',
    decision: 'Implement a highly typed local-first cache with Map<string, SemanticMemoryNode> inside memory-graph.ts.',
    reasoning: 'Guarantees sub-millisecond local reads, ensures 100% data sovereignty as required by CivilizationOS Constitution, and operates air-gapped without API dependencies.',
    tradeoffs: 'Consumes minor browser memory (~12MB max) in exchange for massive latency savings.',
    consequences: 'Eliminates redundant network round-trips; ensures clinical stability even under intermittent connection loss.',
    dependencies: 'Typescript strict compilation, LocalStorage schema serialization.',
    reviewSchedule: 'Quarterly audit by Executive Office',
    status: 'APPROVED'
  },
  {
    id: 'ADR-002',
    title: 'Air-Gapped Grader Environment via WASM Sandboxing',
    date: '2026-07-17',
    category: 'Security & Execution',
    context: 'TASIN Computer Science Academy conducts automatic linter-checking and grading of student-submitted code. Executing un-vetted code on our server container poses severe vulnerability vectors (RCE).',
    alternatives: 'Alternative A: MicroVM allocation per submission (highly secure but slow startup ~1.5s, expensive).\nAlternative B: Client-side AST node parsing and restricted WebAssembly container execution (instant, zero server risk).',
    decision: 'Adopt client-side AST deconstruction combined with a virtual WebAssembly compiler shell.',
    reasoning: 'Enforces complete physical separation (air-gap) of student execution environments, reducing server-side risk to absolute zero while keeping grading latency <200ms.',
    tradeoffs: 'Increases local client CPU usage slightly; requires student browser to support modern WASM execution.',
    consequences: '100% protection against RCE exploits; direct linter feedback without server roundtrips.',
    dependencies: 'TypeScript AST parser, Lucide icons framework.',
    reviewSchedule: 'Bi-annual review by Security Division',
    status: 'APPROVED'
  }
];

const SEED_COMPLIANCE_AUDITS: ComplianceAudit[] = [
  {
    id: 'COMP-001',
    proposalName: 'Sovereign Core Ledger Storage Protocol',
    division: 'Executive Office',
    date: '2026-07-16',
    scores: {
      strengthen: 5,
      sustainability: 4,
      preserveKnowledge: 5,
      alignPrinciples: 5,
      avoidComplexity: 4,
      standardized: 5,
      reused: 4,
      maintained: 5
    },
    totalScore: 92,
    status: 'APPROVED'
  },
  {
    id: 'COMP-002',
    proposalName: 'AS-MINER Geothermal Load Analyzer',
    division: 'AS-MINER Platform',
    date: '2026-07-17',
    scores: {
      strengthen: 4,
      sustainability: 5,
      preserveKnowledge: 4,
      alignPrinciples: 4,
      avoidComplexity: 3,
      standardized: 4,
      reused: 3,
      maintained: 4
    },
    totalScore: 78,
    status: 'PROVISIONAL'
  }
];

export default function AccordanceProtocols({ onAddAuditLog }: AccordanceProtocolsProps) {
  const ALL_COMBINED_PROTOCOLS = useMemo(() => {
    const extra: Protocol[] = [
      {
        id: 'phase-1-kernel',
        name: 'Phase 1: Sovereign Kernel Spec v1.0.0',
        subtitle: '16 Universal Primitives & Invariants',
        category: 'SPECIFICATION',
        description: 'The ratified, technology-independent core layout mapping state transitions and safety enclaves.',
        markdown: `# BRAQMIND CIVILIZATIONOS: PHASE 1 — SOVEREIGN KERNEL SPECIFICATION\n## Version 1.0.0 — Ratified & Deployed\n\n### §1 — SYSTEM ROLE & BOUNDARIES\nThis canonical specification defines the foundational Sovereign Kernel (Layer 1) from a purely technology-agnostic perspective.\n\n### §2 — THE 16 UNIVERSAL PRIMITIVES REGISTRY\nAll system state transition sequences must trace back to one of the 16 Universal Primitives:\n*   **P01 Asset:** Any ownable resource with quantifiable value.\n*   **P02 Agent:** Autonomous execution unit with bounded authority.\n*   **P03 Capability:** Declared competence or permission.\n*   **P04 Project:** Bounded initiative with defined objectives and timelines.\n*   **P05 Person:** Human stakeholder with identity and governance roles.\n*   **P06 Organization:** Deployed instance of CivilizationOS.\n*   **P07 Process:** Reproducible sequence of deterministic operations.\n*   **P08 Infrastructure:** Physical or logical substrate for execution.\n*   **P09 Event:** Immutable log of state alteration with cryptographic proof.\n*   **P10 Mutation:** Proposed transformation of primitive states.\n*   **P11 Contract:** Binding agreement with enforceable rules.\n*   **P12 Resource:** Consumable input required by processes.\n*   **P13 Signal:** Real-time sensor, status, or telemetry datum.\n*   **P14 Sandbox:** Isolated environment for secure code execution.\n*   **P15 Decision:** Formal governance record of selecting an option.\n*   **P16 Evidence:** Validated artifact backing audit logs.\n\n### §3 — THE KERNEL INTERFACES\n*Exposed Kernel API Core:* \`primitive_create\`, \`primitive_mutate\`, \`primitive_validate\`, \`primitive_query\`, \`state_reconstruct\`, \`sandbox_execute\`, \`policy_register\`, \`incident_report\`.\n\n*Required Drivers Core:* \`cryptographic_signature_verify\`, \`hasher\`, \`monotonic_clock_read\`, \`sandbox_isolate\`, \`storage_write\`.`
      },
      {
        id: 'phase-2-memory',
        name: 'Phase 2: Cognitive Memory Substrate v1.0.0',
        subtitle: 'Episodic, Semantic & Procedural Tiers',
        category: 'SPECIFICATION',
        description: 'The cognitive storage layers managing monotonic logs, Directed Graph ontologies, and WASM sandboxing limits.',
        markdown: `# BRAQMIND CIVILIZATIONOS: PHASE 2 — COGNITIVE MEMORY SUBSTRATE SPECIFICATION\n## Version 1.0.0 — Ratified & Deployed\n\n### §1 — THE THREE PERSISTENCE TIERS\n1.  **Episodic Store (Sequential Log):** Chronological, immutable, and cryptographically verified log sequence tracking "what happened."\n2.  **Semantic Store (Knowledge Graph):** Directed graph $G = \\langle V, E \\rangle$ mapping entities ("what is").\n3.  **Procedural Store (Policy Repository):** Read-only repository of rules, invariants, and WASM runtime policies ("how the system must behave").\n\n### §2 — EPISODIC SEQUENCE TRANSACTION SCHEMA\nEvery entry committed to the Episodic Store is designated as a Transaction Block ($TX$) matching the mathematical tuple:\n$$TX = \\langle H, ID_{tx}, T_{mono}, ID_{actor}, P_{type}, \\Delta, H_{pre}, H_{post}, \\Sigma \\rangle$$\n\nEnforces a strict double-entry ledger balance check:\n$$\\sum \\text{DebitRegisters}(\\Delta) = \\sum \\text{CreditRegisters}(\\Delta)$$\nIf balanced sum diverges from zero, the block is rejected.\n\n### §3 — WASM SANDBOX RUNTIME QUOTAS\n*   **Maximum Execution Duration:** 50.0 milliseconds.\n*   **Maximum Memory Allocation:** 64.0 Megabytes.\n*   **Sandbox Isolation:** Isolated container enclaves with restricted I/O ports.`
      }
    ];
    return [...extra, ...PROTOCOLS];
  }, []);

  // Navigation tabs
  const [activeMainTab, setActiveMainTab] = useState<'prompts' | 'build-hub' | 'governance'>('prompts');
  
  // Prompts tab states
  const [activePromptId, setActivePromptId] = useState<string>('phase-1-kernel');
  const [copied, setCopied] = useState<boolean>(false);
  const [kernelPolicyEntities, setKernelPolicyEntities] = useState<any[]>([]);

  React.useEffect(() => {
    const fetchKernelPolicyConfig = async () => {
      try {
        const res = await fetch('/api/kernel/entities');
        if (res.ok) {
          const entities = await res.json();
          const filtered = (Array.isArray(entities) ? entities : []).filter(
            (e: any) => e.primitiveType === 'Policy' || e.primitiveType === 'Configuration'
          );
          setKernelPolicyEntities(filtered);
        }
      } catch (err) {
        console.error('Failed to fetch kernel Policy + Configuration in AccordanceProtocols', err);
      }
    };
    fetchKernelPolicyConfig();
  }, []);
  const [copiedAll, setCopiedAll] = useState<boolean>(false);
  
  // Interactive audit simulation states
  const [selectedAuditModule, setSelectedAuditModule] = useState<string>('BraqMind Knowledge Graph');
  const [isAuditing, setIsAuditing] = useState<boolean>(false);
  const [auditLogs, setAuditLogs] = useState<string[]>([]);
  const [auditPassed, setAuditPassed] = useState<boolean | null>(null);

  // Build hub tab states
  const [selectedBuildModuleId, setSelectedBuildModuleId] = useState<string>('braqmind-core');
  const [isBuilding, setIsBuilding] = useState<boolean>(false);
  const [buildLogs, setBuildLogs] = useState<string[]>([]);
  const [buildStatus, setBuildStatus] = useState<'IDLE' | 'PRE-AUDIT' | 'GENERATING' | 'METRICS' | 'COMPILED'>('IDLE');
  const [copiedBoilerplate, setCopiedBoilerplate] = useState<boolean>(false);

  // === GOVERNANCE DASHBOARD STATES ===
  const [activeGovSubTab, setActiveGovSubTab] = useState<'compliance' | 'adr' | 'maturity'>('compliance');

  // ADR states
  const [adrs, setAdrs] = useState<ArchitecturalDecisionRecord[]>(() => {
    const saved = localStorage.getItem('as_group_adrs');
    return saved ? JSON.parse(saved) : SEED_ADRS;
  });
  const [selectedAdrId, setSelectedAdrId] = useState<string>('ADR-001');
  const [showNewAdrForm, setShowNewAdrForm] = useState<boolean>(false);

  // ADR Form fields
  const [adrTitle, setAdrTitle] = useState<string>('');
  const [adrCategory, setAdrCategory] = useState<string>('Software Architecture');
  const [adrContext, setAdrContext] = useState<string>('');
  const [adrAlternatives, setAdrAlternatives] = useState<string>('');
  const [adrDecision, setAdrDecision] = useState<string>('');
  const [adrReasoning, setAdrReasoning] = useState<string>('');
  const [adrTradeoffs, setAdrTradeoffs] = useState<string>('');
  const [adrConsequences, setAdrConsequences] = useState<string>('');
  const [adrDependencies, setAdrDependencies] = useState<string>('');
  const [adrReviewSchedule, setAdrReviewSchedule] = useState<string>('Annual review by Executive Office');

  // Compliance states
  const [complianceAudits, setComplianceAudits] = useState<ComplianceAudit[]>(() => {
    const saved = localStorage.getItem('as_group_compliance_audits');
    return saved ? JSON.parse(saved) : SEED_COMPLIANCE_AUDITS;
  });
  const [complianceProposalName, setComplianceProposalName] = useState<string>('');
  const [complianceDivision, setComplianceDivision] = useState<string>('TASIN Academy');

  // 8 Constitutional Questions rating (1 to 5)
  const [scoreStrengthen, setScoreStrengthen] = useState<number>(4);
  const [scoreSustainability, setScoreSustainability] = useState<number>(4);
  const [scorePreserveKnowledge, setScorePreserveKnowledge] = useState<number>(4);
  const [scoreAlignPrinciples, setScoreAlignPrinciples] = useState<number>(4);
  const [scoreAvoidComplexity, setScoreAvoidComplexity] = useState<number>(4);
  const [scoreStandardized, setScoreStandardized] = useState<number>(4);
  const [scoreReused, setScoreReused] = useState<number>(4);
  const [scoreMaintained, setScoreMaintained] = useState<number>(4);

  const [activeComplianceAuditId, setActiveComplianceAuditId] = useState<string | null>(null);

  // Maturity states
  const [maturityGovernance, setMaturityGovernance] = useState<number>(3); // 1 to 5
  const [maturityKnowledge, setMaturityKnowledge] = useState<number>(3); // 1 to 5
  const [maturityTechnology, setMaturityTechnology] = useState<number>(3); // 1 to 5
  const [maturityOperations, setMaturityOperations] = useState<number>(3); // 1 to 5
  const [maturityResearch, setMaturityResearch] = useState<number>(3); // 1 to 5

  // Persist states
  React.useEffect(() => {
    localStorage.setItem('as_group_adrs', JSON.stringify(adrs));
  }, [adrs]);

  React.useEffect(() => {
    localStorage.setItem('as_group_compliance_audits', JSON.stringify(complianceAudits));
  }, [complianceAudits]);

  const activeProtocol = ALL_COMBINED_PROTOCOLS.find(p => p.id === activePromptId) || ALL_COMBINED_PROTOCOLS[0];
  const activeBuildModule = useMemo(() => {
    return BUILD_MODULES.find(m => m.id === selectedBuildModuleId) || BUILD_MODULES[0];
  }, [selectedBuildModuleId]);

  const handleCopySelected = () => {
    navigator.clipboard.writeText(activeProtocol.markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);

    if (onAddAuditLog) {
      onAddAuditLog({
        id: `audit-${Date.now()}`,
        action: 'EXPORT_PROTOCOL_CONTEXT',
        user: 'FOUNDER',
        timestamp: new Date().toLocaleTimeString(),
        details: `Exported system context package: ${activeProtocol.name}`
      });
    }
  };

  const handleCopyAll = () => {
    const fullPackage = PROTOCOLS.map(p => `// === ${p.name.toUpperCase()} ===\n${p.markdown}`).join('\n\n');
    navigator.clipboard.writeText(fullPackage);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);

    if (onAddAuditLog) {
      onAddAuditLog({
        id: `audit-${Date.now()}`,
        action: 'EXPORT_FULL_ACCORDANCE',
        user: 'FOUNDER',
        timestamp: new Date().toLocaleTimeString(),
        details: 'Exported full ACCORDance 25-part System Prompt framework to clipboard'
      });
    }
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([activeProtocol.markdown], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${activeProtocol.id.toUpperCase()}_${activeProtocol.name.replace(/[^a-zA-Z0-9]/g, "_")}.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Run a simulated clinical audit as described in Protocol 3
  const triggerSelfAudit = () => {
    setIsAuditing(true);
    setAuditPassed(null);
    setAuditLogs([
      `[INIT] Bootstrapping Execution Protocol v4.0 for node: "${selectedAuditModule}"`,
      `[AUDIT-1] Verifying core TypeScript bindings and strict type signatures...`,
    ]);

    setTimeout(() => {
      setAuditLogs(prev => [
        ...prev,
        `[AUDIT-1] Success: 0 explicit "any" types found. All named imports validated.`,
        `[AUDIT-2] Checking ontological integrity & cross-module synchronization...`
      ]);
    }, 800);

    setTimeout(() => {
      setAuditLogs(prev => [
        ...prev,
        `[AUDIT-2] Alert: Detected 1 weak semantic link in standard operating manuals.`,
        `[RESOLVING] Applying automatic context preservation refactoring parameters...`
      ]);
    }, 1600);

    setTimeout(() => {
      setAuditLogs(prev => [
        ...prev,
        `[RESOLVING] Successfully compiled canonical graph representation. Local caching latency optimized to <15ms.`,
        `[AUDIT-3] Executing strict security & API proxy compliance check...`,
        `[AUDIT-3] Success: No client-side keys detected. Server routes fully authenticated.`
      ]);
      setAuditPassed(true);
      setIsAuditing(false);

      if (onAddAuditLog) {
        onAddAuditLog({
          id: `audit-${Date.now()}`,
          action: 'SELF_VERIFICATION_PASS',
          user: 'BRAQMIND_AUDITOR',
          timestamp: new Date().toLocaleTimeString(),
          details: `Self-verification check passed successfully on node: "${selectedAuditModule}"`
        });
      }
    }, 2500);
  };

  // Run simulated Segment Build under System Prompt 3 Execution rules
  const triggerSegmentBuild = () => {
    setIsBuilding(true);
    setBuildStatus('PRE-AUDIT');
    setBuildLogs([
      `[EXECUTION PROTOCOL-1] Reading folder: ${activeBuildModule.folder}`,
      `[EXECUTION PROTOCOL-1] Verifying dependencies match project: [${activeBuildModule.dependencies.join(', ')}]`,
      `[EXECUTION PROTOCOL-1] Audit OK: Checked against local filesystem tree.`
    ]);

    setTimeout(() => {
      setBuildStatus('GENERATING');
      setBuildLogs(prev => [
        ...prev,
        `[EXECUTION PROTOCOL-2] Injecting modular typing boundaries for "${activeBuildModule.codeFile}"`,
        `[EXECUTION PROTOCOL-2] Structuring API contracts... Success.`,
        `[EXECUTION PROTOCOL-2] Writing boilerplate code segments following Solo-Founder guidelines.`
      ]);
    }, 1000);

    setTimeout(() => {
      setBuildStatus('METRICS');
      setBuildLogs(prev => [
        ...prev,
        `[EXECUTION PROTOCOL-3] Initiating Skeptical Audit Loop...`,
        `[METRICS] Complexity: ${activeBuildModule.metrics.complexity}`,
        `[METRICS] Air-Gap Isolation: ${activeBuildModule.metrics.airgapScore}% Certified`,
        `[METRICS] Unit Test Coverage: ${activeBuildModule.metrics.testCoverage}% Passed`,
        `[METRICS] Estimated Execution Latency: ${activeBuildModule.metrics.latency}`
      ]);
    }, 2200);

    setTimeout(() => {
      setBuildStatus('COMPILED');
      setBuildLogs(prev => [
        ...prev,
        `[LINTER] "npm run lint" executed successfully. 0 errors, 0 warnings.`,
        `[COMPILER] Build succeeded - the applet is compiled.`,
        `[SUCCESS] Segment node registered under AS-GROUP Sovereign Network!`
      ]);
      setIsBuilding(false);

      if (onAddAuditLog) {
        onAddAuditLog({
          id: `build-${Date.now()}`,
          action: 'SEGMENT_BUILD_COMPILED',
          user: 'SYSTEM_COMPILER',
          timestamp: new Date().toLocaleTimeString(),
          details: `Successfully compiled architectural segment: ${activeBuildModule.name} (${activeBuildModule.codeFile})`
        });
      }
    }, 3500);
  };

  const handleCopyBoilerplate = () => {
    navigator.clipboard.writeText(activeBuildModule.boilerplate);
    setCopiedBoilerplate(true);
    setTimeout(() => setCopiedBoilerplate(false), 2000);
  };

  const auditModules = [
    'BraqMind Knowledge Graph',
    'AS-MINER Exploration Telemetry',
    'TASIN Automated CS Grader',
    'AS-ROBO Hardware Abstraction',
    'Sovereign Server API Gateway',
    'AS Group Financial Compliance Ledger'
  ];

  return (
    <div className="flex flex-col gap-5 h-full min-h-[600px] animate-fade-in">
      
      {/* Top Protocol Action Header bar */}
      <div className="bg-zinc-900 text-zinc-100 p-5 rounded-xl border border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-zinc-950 text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase">
              ACCORDance System Framework
            </span>
            <span className="text-[10px] text-zinc-400 font-mono">
              v5.0 Compliant
            </span>
          </div>
          <h2 className="font-sans font-extrabold text-sm text-white mt-1.5">
            Sovereign Prompts and Operating Directives
          </h2>
          <p className="text-zinc-400 text-[11px] leading-normal mt-0.5 max-w-xl font-medium">
            This framework separates Identity, Architecture, and Behavior. Inject these core directives as System Prompts inside AI Studio to achieve zero-drift long-running consistency.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopyAll}
            className="bg-zinc-850 hover:bg-zinc-800 border border-zinc-700 text-amber-400 text-xs px-3.5 py-1.5 rounded-lg font-sans font-semibold flex items-center gap-1.5 transition-all shadow-2xs"
          >
            {copiedAll ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedAll ? 'Copied Framework' : 'Copy All 25 Prompts'}</span>
          </button>
        </div>
      </div>

      {/* Main Tab selector */}
      <div className="flex border-b border-zinc-200">
        <button
          onClick={() => setActiveMainTab('prompts')}
          className={`px-5 py-2.5 text-xs font-sans font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeMainTab === 'prompts'
              ? 'border-zinc-900 text-zinc-900 bg-zinc-50/50'
              : 'border-transparent text-zinc-400 hover:text-zinc-600'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Sovereign System Prompts (The Constitution)</span>
        </button>
        <button
          onClick={() => setActiveMainTab('build-hub')}
          className={`px-5 py-2.5 text-xs font-sans font-bold border-b-2 transition-all flex items-center gap-2 relative ${
            activeMainTab === 'build-hub'
              ? 'border-zinc-900 text-zinc-900 bg-zinc-50/50'
              : 'border-transparent text-zinc-400 hover:text-zinc-600'
          }`}
        >
          <Database className="w-4 h-4 text-amber-500 animate-pulse" />
          <span>Ecosystem Build Hub (Segment Compiler)</span>
          <span className="absolute -top-1 -right-1 bg-amber-400 text-zinc-950 font-mono font-black text-[7px] px-1 py-0.2 rounded uppercase scale-90">
            Live Simulator
          </span>
        </button>
        <button
          onClick={() => setActiveMainTab('governance')}
          className={`px-5 py-2.5 text-xs font-sans font-bold border-b-2 transition-all flex items-center gap-2 relative ${
            activeMainTab === 'governance'
              ? 'border-emerald-600 text-zinc-900 bg-emerald-50/10'
              : 'border-transparent text-zinc-400 hover:text-zinc-600'
          }`}
        >
          <ShieldAlert className="w-4 h-4 text-emerald-600" />
          <span>Governance & Continuity Board</span>
          <span className="absolute -top-1 -right-1 bg-emerald-500 text-white font-mono font-black text-[7px] px-1 py-0.2 rounded uppercase scale-90">
            v5.0 COMPLIANT
          </span>
        </button>
      </div>

      {activeMainTab === 'prompts' ? (
        /* PROMPTS DIRECTIVES VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          
          {/* Left selector menu + clinical auditor tool */}
          <div className="lg:col-span-1 flex flex-col gap-5">
            
            {/* Selector list */}
            <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-2xs animate-fade-in">
              <h3 className="text-[10px] font-mono text-zinc-400 uppercase font-bold tracking-widest mb-3">
                Select Operating Prompt
              </h3>
              <div className="flex flex-col gap-2.5">
                {ALL_COMBINED_PROTOCOLS.map((p) => {
                  const isActive = p.id === activePromptId;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setActivePromptId(p.id)}
                      className={`p-3 rounded-lg border text-left transition-all flex flex-col gap-1 ${
                        isActive 
                          ? 'bg-zinc-900 border-zinc-950 text-white shadow-xs' 
                          : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100 text-zinc-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] font-mono uppercase font-bold ${isActive ? 'text-amber-400' : 'text-zinc-500'}`}>
                          {p.category}
                        </span>
                        <FileText className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-zinc-400'}`} />
                      </div>
                      <h4 className="font-sans font-bold text-xs mt-0.5">
                        {p.name.split(':')[1] || p.name}
                      </h4>
                      <p className={`text-[10px] leading-snug font-medium ${isActive ? 'text-zinc-300' : 'text-zinc-500'}`}>
                        {p.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clinical Self-Verification Engine */}
            <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-2xs">
              <div className="flex items-center gap-1.5 mb-2">
                <Cpu className="w-4 h-4 text-amber-500 animate-pulse" />
                <h3 className="text-[10px] font-mono text-zinc-900 uppercase font-black tracking-wider">
                  Protocol-3: Self-Audit Loop
                </h3>
              </div>
              
              <p className="text-[11px] text-zinc-500 leading-normal mb-3 font-medium">
                Validate and audit structural components autonomously using our clinical verification pipeline.
              </p>

              <div className="space-y-3">
                <div>
                  <label className="block text-[9px] font-mono font-bold uppercase text-zinc-400 mb-1">Target Component Node</label>
                  <select
                    value={selectedAuditModule}
                    onChange={(e) => setSelectedAuditModule(e.target.value)}
                    disabled={isAuditing}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2 text-xs text-zinc-800 font-sans font-medium focus:outline-hidden focus:border-zinc-800"
                  >
                    {auditModules.map((m, idx) => (
                      <option key={idx} value={m}>{m}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={triggerSelfAudit}
                  disabled={isAuditing}
                  className="w-full bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 text-white font-sans font-bold text-xs py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                >
                  {isAuditing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isAuditing ? 'Auditing Codebase...' : 'Execute Self-Verification Audit'}</span>
                </button>

                {auditLogs.length > 0 && (
                  <div className="mt-4 bg-zinc-950 border border-zinc-800 rounded-lg p-3 font-mono text-[9px] leading-relaxed text-zinc-300 max-h-[180px] overflow-y-auto space-y-1">
                    <div className="flex items-center justify-between text-[8px] text-zinc-500 border-b border-zinc-800 pb-1 mb-1.5 uppercase font-bold">
                      <span>Audit Pipeline Logs</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />
                        Karachi Local
                      </span>
                    </div>
                    {auditLogs.map((log, idx) => (
                      <div key={idx} className={log.includes('Success') ? 'text-emerald-400' : log.includes('Alert') ? 'text-amber-400 animate-pulse' : 'text-zinc-300'}>
                        {log}
                      </div>
                    ))}

                    {!isAuditing && auditPassed && (
                      <div className="mt-3 border-t border-zinc-800 pt-2 flex items-center gap-1.5 text-emerald-400 text-[10px] font-bold">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Node certified. Zero context drift detected.</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Right Markdown render box */}
          <div className="lg:col-span-2">
            <div className="border border-zinc-200 bg-white rounded-xl shadow-xs overflow-hidden flex flex-col h-[655px]">
              
              {/* Header toolbar */}
              <div className="bg-zinc-50 border-b border-zinc-200 px-5 py-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-semibold block">
                    {activeProtocol.category} Directive
                  </span>
                  <h1 className="font-sans font-black text-sm text-zinc-900 mt-0.5">
                    {activeProtocol.name}
                  </h1>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopySelected}
                    className="flex items-center gap-1.5 border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-600 text-xs px-3 py-1.5 rounded-lg transition-colors shadow-2xs font-sans font-semibold"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-1.5 border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-600 text-xs px-3 py-1.5 rounded-lg transition-colors shadow-2xs font-sans font-semibold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download MD</span>
                  </button>
                </div>
              </div>

              {/* Scrollable text renderer */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <div className="prose prose-zinc max-w-none text-zinc-800 font-sans leading-relaxed text-sm space-y-4 animate-fade-in">
                  <ReactMarkdown
                    components={{
                      h2: ({ children }) => <h3 className="text-xs font-bold font-sans text-zinc-800 uppercase tracking-wide mb-2 mt-4">{children}</h3>,
                      h3: ({ children }) => <h4 className="text-xs font-semibold font-sans text-zinc-700 tracking-tight mb-2 mt-3">{children}</h4>,
                      p: ({ children }) => <p className="leading-relaxed mb-4 text-zinc-650 font-medium">{children}</p>,
                      ul: ({ children }) => <ul className="list-disc pl-5 space-y-2 mb-4 text-zinc-600">{children}</ul>,
                      ol: ({ children }) => <ol className="list-decimal pl-5 space-y-2 mb-4 text-zinc-600">{children}</ol>,
                      li: ({ children }) => <li className="leading-relaxed font-medium">{children}</li>,
                      code: ({ children }) => <code className="bg-zinc-100 font-mono text-xs px-1.5 py-0.5 rounded border border-zinc-200 text-zinc-800">{children}</code>,
                      pre: ({ children }) => <pre className="bg-zinc-950 border border-zinc-850 p-4 rounded-xl overflow-x-auto text-zinc-200 font-mono text-xs leading-relaxed mb-4 shadow-md">{children}</pre>,
                      blockquote: ({ children }) => <blockquote className="border-l-4 border-amber-400 pl-4 py-1 italic bg-zinc-50 rounded-r-lg my-4 text-zinc-600 font-medium">{children}</blockquote>,
                    }}
                  >
                    {activeProtocol.markdown}
                  </ReactMarkdown>
                </div>
              </div>

              {/* Footer notice */}
              <div className="bg-zinc-50 border-t border-zinc-150 p-4 flex justify-between items-center text-[10px] text-zinc-400 font-mono">
                <span>Sovereign Identity Protection Protocol Active</span>
                <span>Grounded Context</span>
              </div>

            </div>
          </div>

        </div>
      ) : (
        /* ECOSYSTEM BUILD HUB VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          
          {/* Left panel: Build Modules list */}
          <div className="lg:col-span-1 flex flex-col gap-5">
            <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-2xs">
              <div className="flex items-center justify-between mb-3 border-b border-zinc-100 pb-2">
                <h3 className="text-[10px] font-mono text-zinc-400 uppercase font-bold tracking-widest">
                  System Blueprint Segments
                </h3>
                <span className="text-[9px] font-mono text-zinc-500 bg-zinc-100 px-1.5 py-0.5 rounded">
                  {BUILD_MODULES.length} Sections
                </span>
              </div>
              
              <div className="flex flex-col gap-2 max-h-[480px] overflow-y-auto pr-1">
                {BUILD_MODULES.map((m) => {
                  const isSelected = m.id === selectedBuildModuleId;
                  return (
                    <button
                      key={m.id}
                      onClick={() => {
                        setSelectedBuildModuleId(m.id);
                        setBuildLogs([]);
                        setBuildStatus('IDLE');
                      }}
                      className={`p-3 rounded-lg border text-left transition-all flex flex-col gap-1.5 ${
                        isSelected 
                          ? 'bg-amber-500/10 border-amber-400 text-zinc-900 shadow-3xs' 
                          : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100/70 text-zinc-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-sans font-extrabold text-xs">
                          {m.name}
                        </span>
                        <span className="text-[8px] font-mono bg-zinc-900 text-white px-1.5 py-0.2 rounded font-bold">
                          {m.metrics.latency}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-1.5 text-[9px] font-mono text-zinc-500">
                        <span className="font-bold text-zinc-600">PATH:</span>
                        <span className="bg-white/80 border border-zinc-200 px-1 rounded truncate max-w-[200px]">
                          {m.folder}
                        </span>
                      </div>

                      <p className="text-[10px] leading-snug text-zinc-500 font-medium">
                        {m.description.substring(0, 75)}...
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simulated Live Node Integration diagram */}
            <div className="bg-zinc-900 text-zinc-100 rounded-xl p-4 shadow-md border border-zinc-800">
              <h4 className="text-[9px] font-mono text-zinc-400 uppercase font-bold tracking-wider mb-2 flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-amber-400" />
                Unified Dependency Linkages
              </h4>
              <p className="text-[10px] text-zinc-400 leading-normal mb-3 font-medium">
                Each segment complies with *System Prompt 2 (Architecture Blueprint)*. Notice how AS-MINER maps variables into BraqMind\'s main Knowledge Graph:
              </p>

              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 font-mono text-[9px] space-y-2 text-zinc-300">
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-bold">AS-MINER Platform</span>
                  <span className="text-zinc-500">Telemetry Data</span>
                </div>
                <div className="flex justify-center text-zinc-600">
                  <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                </div>
                <div className="flex items-center justify-between bg-zinc-900/50 p-1.5 rounded border border-zinc-800">
                  <span className="text-cyan-400 font-bold">BraqMind OS Hub</span>
                  <span className="text-[8px] bg-emerald-500/20 text-emerald-400 px-1 rounded">VECTOR INDEX</span>
                </div>
                <div className="flex justify-center text-zinc-600">
                  <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-indigo-400 font-bold">AS Business OS</span>
                  <span className="text-zinc-500">Compliance Audit</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Progressive compiler + Code reviewer */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            
            {/* Active Module Details & Progressive Compiler */}
            <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-xs">
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-100 pb-4 mb-4 gap-3">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="bg-zinc-900 text-zinc-100 text-[8px] font-mono font-bold px-1.5 py-0.5 rounded">
                      SEGMENT RUNNER
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {activeBuildModule.folder}/{activeBuildModule.codeFile}
                    </span>
                  </div>
                  <h3 className="font-sans font-black text-sm text-zinc-900 mt-1">
                    {activeBuildModule.name} Compiler Terminal
                  </h3>
                </div>

                <button
                  onClick={triggerSegmentBuild}
                  disabled={isBuilding}
                  className="bg-zinc-950 hover:bg-zinc-800 disabled:opacity-50 text-white font-sans font-bold text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-2xs transition-all shrink-0"
                >
                  {isBuilding ? <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" /> : <Play className="w-3.5 h-3.5 text-amber-400" />}
                  <span>{isBuilding ? 'Compiling Segment...' : 'Run Build (System Prompt 3)'}</span>
                </button>
              </div>

              {/* Progress Stepper representation */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {[
                  { step: 'IDLE', label: 'Idle / Ready', num: '1' },
                  { step: 'PRE-AUDIT', label: 'Pre-Audit', num: '2' },
                  { step: 'GENERATING', label: 'Modular Gen', num: '3' },
                  { step: 'COMPILED', label: 'Linter Clean', num: '4' }
                ].map((s, idx) => {
                  const isPast = buildStatus === 'COMPILED' || 
                    (buildStatus === 'METRICS' && s.step !== 'COMPILED') ||
                    (buildStatus === 'GENERATING' && (s.step === 'IDLE' || s.step === 'PRE-AUDIT')) ||
                    (buildStatus === 'PRE-AUDIT' && s.step === 'IDLE');
                  const isCurrent = buildStatus === s.step;
                  
                  return (
                    <div 
                      key={idx} 
                      className={`p-2 rounded-lg border text-center transition-all ${
                        isCurrent 
                          ? 'bg-zinc-900 border-zinc-900 text-white' 
                          : isPast 
                            ? 'bg-zinc-50 border-zinc-200 text-zinc-800' 
                            : 'bg-zinc-50/50 border-zinc-150 text-zinc-300'
                      }`}
                    >
                      <div className="text-[9px] font-mono font-bold uppercase tracking-wider block">
                        Step {s.num}
                      </div>
                      <div className="text-[10px] font-sans font-black mt-0.5 truncate">
                        {s.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Log outputs terminal */}
              {buildLogs.length > 0 ? (
                <div className="bg-zinc-950 border border-zinc-850 rounded-xl p-4 font-mono text-[9.5px] leading-relaxed text-zinc-300 shadow-md">
                  <div className="flex items-center justify-between text-[8px] text-zinc-500 border-b border-zinc-850 pb-2 mb-2 uppercase font-extrabold">
                    <span className="flex items-center gap-1">
                      <Terminal className="w-3.5 h-3.5 text-zinc-400" />
                      Compiler Output Log
                    </span>
                    <span className="text-emerald-500 flex items-center gap-1">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      Deterministic Thread
                    </span>
                  </div>
                  <div className="space-y-1 max-h-[160px] overflow-y-auto">
                    {buildLogs.map((log, idx) => (
                      <div key={idx} className={
                        log.includes('[SUCCESS]') || log.includes('[METRICS]')
                          ? 'text-emerald-400 font-semibold' 
                          : log.includes('Audit OK') || log.includes('Success')
                            ? 'text-cyan-400' 
                            : 'text-zinc-300'
                      }>
                        {log}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="border border-dashed border-zinc-200 rounded-xl p-6 text-center text-zinc-400 font-sans font-medium text-xs">
                  Select a System Blueprint segment and trigger a "Run Build" execution.
                </div>
              )}
            </div>

            {/* Generated Code Boilerplate Segment view */}
            <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-xs flex flex-col">
              
              {/* Header toolbar */}
              <div className="bg-zinc-50 border-b border-zinc-200 px-5 py-3.5 flex items-center justify-between">
                <div>
                  <span className="text-[8px] font-mono text-zinc-400 uppercase tracking-widest font-extrabold block">
                    CODE PATTERN DECONSTRUCTOR
                  </span>
                  <h4 className="font-sans font-black text-xs text-zinc-800 mt-0.5">
                    Boilerplate Code Signature: {activeBuildModule.codeFile}
                  </h4>
                </div>

                <button
                  onClick={handleCopyBoilerplate}
                  className="flex items-center gap-1 border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 text-xs px-3 py-1.5 rounded-lg transition-colors shadow-3xs font-sans font-bold"
                >
                  {copiedBoilerplate ? <CheckIcon className="w-3.5 h-3.5 text-emerald-500 animate-bounce" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedBoilerplate ? 'Copied Boilerplate' : 'Copy Code'}</span>
                </button>
              </div>

              {/* Code viewer body */}
              <div className="bg-zinc-950 p-5 font-mono text-xs text-zinc-200 overflow-x-auto max-h-[350px]">
                <pre>{activeBuildModule.boilerplate}</pre>
              </div>

              {/* Footer details on metrics */}
              <div className="bg-zinc-50 border-t border-zinc-150 p-4 grid grid-cols-3 gap-4 text-center">
                <div className="border-r border-zinc-200">
                  <span className="block text-[8px] font-mono text-zinc-400 uppercase font-black">
                    Air-Gap Guarantee
                  </span>
                  <span className="text-xs font-sans font-extrabold text-zinc-800 mt-0.5 block">
                    {activeBuildModule.metrics.airgapScore}% Sovereign
                  </span>
                </div>
                <div className="border-r border-zinc-200">
                  <span className="block text-[8px] font-mono text-zinc-400 uppercase font-black">
                    Linter Coverage
                  </span>
                  <span className="text-xs font-sans font-extrabold text-zinc-800 mt-0.5 block">
                    {activeBuildModule.metrics.testCoverage}% Strict Types
                  </span>
                </div>
                <div>
                  <span className="block text-[8px] font-mono text-zinc-400 uppercase font-black">
                    Algorithmic Scale
                  </span>
                  <span className="text-xs font-sans font-extrabold text-zinc-800 mt-0.5 block truncate">
                    {activeBuildModule.metrics.complexity}
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* === GOVERNANCE DASHBOARD CONTENT === */}
      {activeMainTab === 'governance' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start animate-fade-in">
          
          {/* Sub-tab Navigation Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-2">
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 text-white shadow-xs">
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                Sovereign Admin
              </span>
              <h3 className="font-sans font-bold text-sm mt-1 text-zinc-100">
                Governance Console
              </h3>
              <p className="text-[10px] text-zinc-400 mt-1 font-medium leading-normal">
                Operational directives and compliance systems under AS Group doctrine.
              </p>
            </div>

            <button
              onClick={() => setActiveGovSubTab('compliance')}
              className={`w-full p-3.5 text-left text-xs font-sans font-bold rounded-xl border transition-all flex items-center justify-between ${
                activeGovSubTab === 'compliance'
                  ? 'bg-emerald-950/20 border-emerald-600 text-emerald-400 font-extrabold shadow-3xs'
                  : 'bg-white border-zinc-200 hover:border-zinc-300 text-zinc-500 hover:text-zinc-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Scale className="w-4 h-4 text-emerald-600" />
                <span>Constitutional Audit</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              onClick={() => setActiveGovSubTab('adr')}
              className={`w-full p-3.5 text-left text-xs font-sans font-bold rounded-xl border transition-all flex items-center justify-between ${
                activeGovSubTab === 'adr'
                  ? 'bg-emerald-950/20 border-emerald-600 text-emerald-400 font-extrabold shadow-3xs'
                  : 'bg-white border-zinc-200 hover:border-zinc-300 text-zinc-500 hover:text-zinc-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-emerald-600" />
                <span>Decision Records (ADR)</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              onClick={() => setActiveGovSubTab('maturity')}
              className={`w-full p-3.5 text-left text-xs font-sans font-bold rounded-xl border transition-all flex items-center justify-between ${
                activeGovSubTab === 'maturity'
                  ? 'bg-emerald-950/20 border-emerald-600 text-emerald-400 font-extrabold shadow-3xs'
                  : 'bg-white border-zinc-200 hover:border-zinc-300 text-zinc-500 hover:text-zinc-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Sliders className="w-4 h-4 text-emerald-600" />
                <span>Maturity Matrix</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>
          </div>

          {/* Main Governance Workspace */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* 1. COMPLIANCE AUDITOR */}
            {activeGovSubTab === 'compliance' && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-3xs">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                      <Scale className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-zinc-900 text-sm">Constitutional Compliance Auditor</h3>
                      <p className="text-zinc-500 text-[11px] font-medium leading-normal">
                        Evaluate and certify strategic initiatives against the 8 core principles of the AS Group Constitution.
                      </p>
                    </div>
                  </div>

                  {/* Form Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-zinc-400 font-black mb-1">
                        Proposal Name
                      </label>
                      <input
                        type="text"
                        value={complianceProposalName}
                        onChange={(e) => setComplianceProposalName(e.target.value)}
                        placeholder="e.g. TASIN Remote Grading Cluster"
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-hidden focus:border-zinc-800 focus:bg-white text-zinc-800 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-zinc-400 font-black mb-1">
                        Responsible Division
                      </label>
                      <select
                        value={complianceDivision}
                        onChange={(e) => setComplianceDivision(e.target.value)}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-hidden focus:border-zinc-800 focus:bg-white text-zinc-800 font-medium"
                      >
                        <option value="Executive Office">Executive Office (AS Group)</option>
                        <option value="BraqMind Lab">BraqMind Lab (Intelligence)</option>
                        <option value="TASIN Academy">TASIN Academy (Education)</option>
                        <option value="AS-MINER Platform">AS-MINER Platform (Resources)</option>
                        <option value="Aerospace Avionics Lab">Aerospace Avionics Lab (Engineering)</option>
                        <option value="Commercial Ventures">Commercial Ventures (Business)</option>
                      </select>
                    </div>
                  </div>

                  {/* 8 Questions Slider list */}
                  <div className="mt-6 space-y-4 pt-4 border-t border-zinc-150">
                    <h4 className="text-[10px] font-mono uppercase font-black text-zinc-400 mb-3 tracking-wider">
                      Constitutional Question Audits
                    </h4>

                    {[
                      {
                        id: 'strengthen',
                        title: '1. Does it strengthen organizational capability?',
                        desc: 'Enhances internal competence, intellectual asset size, and operational autonomy.',
                        val: scoreStrengthen,
                        set: setScoreStrengthen
                      },
                      {
                        id: 'sustainability',
                        title: '2. Does it improve long-term sustainability?',
                        desc: 'Minimizes technical debt, optimizes long-term resource efficiency, and scales efficiently.',
                        val: scoreSustainability,
                        set: setScoreSustainability
                      },
                      {
                        id: 'preserveKnowledge',
                        title: '3. Does it preserve institutional knowledge?',
                        desc: 'Enforces robust record logging, module standards documentation, and code audit logging.',
                        val: scorePreserveKnowledge,
                        set: setScorePreserveKnowledge
                      },
                      {
                        id: 'alignPrinciples',
                        title: '4. Does it align with enterprise principles?',
                        desc: 'Supports air-gapped data sovereignty, high-trust execution, and clinical objectivity.',
                        val: scoreAlignPrinciples,
                        set: setScoreAlignPrinciples
                      },
                      {
                        id: 'avoidComplexity',
                        title: '5. Does it avoid creating unnecessary complexity?',
                        desc: 'Maintains flat codebases, avoids monolithic bloat, and standardizes package modularity.',
                        val: scoreAvoidComplexity,
                        set: setScoreAvoidComplexity
                      },
                      {
                        id: 'standardized',
                        title: '6. Can it be standardized?',
                        desc: 'Integrates easily into general pattern libraries, standard templates, or protocol lists.',
                        val: scoreStandardized,
                        set: setScoreStandardized
                      },
                      {
                        id: 'reused',
                        title: '7. Can it be reused?',
                        desc: 'Provides utility methods, independent components, or stateless helper scripts.',
                        val: scoreReused,
                        set: setScoreReused
                      },
                      {
                        id: 'maintained',
                        title: '8. Can it be maintained?',
                        desc: 'Written in type-safe TypeScript, with clear dependencies, manageable file structure, and clear boundaries.',
                        val: scoreMaintained,
                        set: setScoreMaintained
                      }
                    ].map((q) => (
                      <div key={q.id} className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center border-b border-zinc-100 pb-3">
                        <div className="md:col-span-2">
                          <p className="text-xs font-sans font-bold text-zinc-800">{q.title}</p>
                          <p className="text-[10px] text-zinc-500 font-medium leading-tight mt-0.5">{q.desc}</p>
                        </div>
                        <div className="md:col-span-2 flex items-center gap-3">
                          <input
                            type="range"
                            min="1"
                            max="5"
                            value={q.val}
                            onChange={(e) => q.set(parseInt(e.target.value))}
                            className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                          />
                        </div>
                        <div className="text-right">
                          <span className={`inline-block px-2.5 py-0.5 rounded font-mono text-[10px] font-bold ${
                            q.val >= 4 ? 'bg-emerald-50 text-emerald-700' :
                            q.val >= 3 ? 'bg-amber-50 text-amber-700' :
                            'bg-red-50 text-red-700'
                          }`}>
                            {q.val === 5 ? '5/5 Excellent' :
                             q.val === 4 ? '4/5 High' :
                             q.val === 3 ? '3/5 Adequate' :
                             q.val === 2 ? '2/5 Marginal' :
                             '1/5 Violates'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={() => {
                        if (!complianceProposalName.trim()) {
                          alert('Please input a Proposal Name.');
                          return;
                        }
                        // Calculate score (average of 8 questions * 20 to get percentage)
                        const total = Math.round(((scoreStrengthen + scoreSustainability + scorePreserveKnowledge + scoreAlignPrinciples + scoreAvoidComplexity + scoreStandardized + scoreReused + scoreMaintained) / 40) * 100);
                        let status: 'APPROVED' | 'PROVISIONAL' | 'REJECTED' = 'APPROVED';
                        if (total < 55) status = 'REJECTED';
                        else if (total < 80) status = 'PROVISIONAL';

                        const newAudit: ComplianceAudit = {
                          id: `COMP-${Date.now().toString().slice(-4)}`,
                          proposalName: complianceProposalName,
                          division: complianceDivision,
                          date: new Date().toISOString().slice(0, 10),
                          scores: {
                            strengthen: scoreStrengthen,
                            sustainability: scoreSustainability,
                            preserveKnowledge: scorePreserveKnowledge,
                            alignPrinciples: scoreAlignPrinciples,
                            avoidComplexity: scoreAvoidComplexity,
                            standardized: scoreStandardized,
                            reused: scoreReused,
                            maintained: scoreMaintained
                          },
                          totalScore: total,
                          status: status
                        };

                        setComplianceAudits(prev => [newAudit, ...prev]);
                        setActiveComplianceAuditId(newAudit.id);
                        setComplianceProposalName('');

                        if (onAddAuditLog) {
                          onAddAuditLog({
                            id: `audit-${Date.now()}`,
                            action: 'CONSTITUTIONAL_AUDIT_EXECUTED',
                            user: 'GOVERNANCE_BOARD',
                            timestamp: new Date().toLocaleTimeString(),
                            details: `Executed Constitutional Compliance Audit on "${newAudit.proposalName}" (${newAudit.division}). Score: ${total}%, Status: ${status}`
                          });
                        }
                      }}
                      className="bg-emerald-700 hover:bg-emerald-850 text-white font-sans font-bold text-xs px-4 py-2 rounded-lg transition-all shadow-xs flex items-center gap-2"
                    >
                      <Award className="w-4 h-4 text-emerald-400" />
                      <span>Execute Compliance Evaluation</span>
                    </button>
                  </div>
                </div>

                {/* Evaluation Reports */}
                {complianceAudits.length > 0 && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    {/* Ledger Index */}
                    <div className="lg:col-span-1 bg-white p-5 rounded-xl border border-zinc-200 h-[400px] overflow-y-auto flex flex-col">
                      <div className="flex items-center gap-2 mb-3">
                        <History className="w-4 h-4 text-zinc-500" />
                        <h4 className="font-sans font-bold text-xs text-zinc-900">Sovereign Audit Ledger</h4>
                      </div>
                      <div className="space-y-2 flex-1">
                        {complianceAudits.map(audit => (
                          <button
                            key={audit.id}
                            onClick={() => setActiveComplianceAuditId(audit.id)}
                            className={`w-full p-3 rounded-lg border text-left transition-all ${
                              activeComplianceAuditId === audit.id
                                ? 'bg-zinc-50 border-zinc-800'
                                : 'bg-white hover:bg-zinc-50/50 border-zinc-150'
                            }`}
                          >
                            <div className="flex justify-between items-start gap-2">
                              <span className="font-mono text-[9px] font-black text-zinc-400">{audit.id}</span>
                              <span className={`px-1.5 py-0.2 rounded font-mono text-[8px] font-black uppercase ${
                                audit.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                audit.status === 'PROVISIONAL' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                                'bg-red-50 text-red-700 border border-red-200'
                              }`}>
                                {audit.status}
                              </span>
                            </div>
                            <h5 className="font-sans font-bold text-xs text-zinc-800 truncate mt-1">{audit.proposalName}</h5>
                            <div className="flex justify-between items-center text-[9px] font-mono text-zinc-400 mt-2">
                              <span>{audit.division}</span>
                              <span>{audit.totalScore}% Score</span>
                            </div>
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to flush the compliance audit ledger?')) {
                            setComplianceAudits(SEED_COMPLIANCE_AUDITS);
                            setActiveComplianceAuditId(null);
                          }
                        }}
                        className="mt-3 text-red-500 text-[10px] hover:text-red-700 font-mono font-bold flex items-center gap-1 self-start"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Reset Ledger</span>
                      </button>
                    </div>

                    {/* Selected Audit View */}
                    <div className="lg:col-span-2">
                      {(() => {
                        const activeAudit = complianceAudits.find(a => a.id === activeComplianceAuditId) || complianceAudits[0];
                        if (!activeAudit) return null;

                        return (
                          <div className={`bg-white rounded-xl border p-6 shadow-xs relative overflow-hidden ${
                            activeAudit.status === 'APPROVED' ? 'border-emerald-500' :
                            activeAudit.status === 'PROVISIONAL' ? 'border-amber-400' :
                            'border-red-400'
                          }`}>
                            
                            {/* Background Seal Watermark */}
                            <div className="absolute right-4 top-4 opacity-5 pointer-events-none">
                              <Award className="w-32 h-32" />
                            </div>

                            {/* Certificate Header */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-150 pb-4 gap-4">
                              <div>
                                <span className="font-mono text-[9px] font-bold text-zinc-400 uppercase tracking-widest block">
                                  AS Group Constitutional Evaluation Report
                                </span>
                                <h4 className="font-sans font-extrabold text-lg text-zinc-800 mt-1">
                                  {activeAudit.proposalName}
                                </h4>
                                <p className="text-zinc-500 text-[10px] font-mono mt-0.5">
                                  Registered on {activeAudit.date} • Issuer: AS Group Executive Council
                                </p>
                              </div>
                              <div className="text-right shrink-0">
                                <span className="block text-[8px] font-mono text-zinc-400 uppercase font-black">
                                  Compliance standing
                                </span>
                                <span className={`inline-block px-3 py-1 rounded-lg text-xs font-sans font-extrabold border mt-1 shadow-2xs ${
                                  activeAudit.status === 'APPROVED' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' :
                                  activeAudit.status === 'PROVISIONAL' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                                  'bg-red-50 border-red-200 text-red-700'
                                }`}>
                                  {activeAudit.status === 'APPROVED' ? '★ FULLY CERTIFIED APPROVED' :
                                   activeAudit.status === 'PROVISIONAL' ? '⚠ PROVISIONAL STANDING' :
                                   '✖ DELEGATION REJECTED'}
                                </span>
                              </div>
                            </div>

                            {/* Scores breakdowns */}
                            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-zinc-50/50 p-4 rounded-lg border border-zinc-150">
                              <div>
                                <span className="block text-[8px] font-mono text-zinc-400 uppercase font-black">Average Rating</span>
                                <span className="text-lg font-sans font-black text-zinc-800 mt-0.5 block">
                                  {(activeAudit.totalScore / 20).toFixed(2)} <span className="text-[10px] text-zinc-400 font-normal">/ 5</span>
                                </span>
                              </div>
                              <div>
                                <span className="block text-[8px] font-mono text-zinc-400 uppercase font-black">Audit Certificate</span>
                                <span className="text-xs font-mono font-bold text-zinc-700 mt-1 block uppercase">
                                  #{activeAudit.id}-SEC
                                </span>
                              </div>
                              <div>
                                <span className="block text-[8px] font-mono text-zinc-400 uppercase font-black">Division Unit</span>
                                <span className="text-xs font-sans font-bold text-zinc-800 mt-1 block truncate">
                                  {activeAudit.division}
                                </span>
                              </div>
                              <div>
                                <span className="block text-[8px] font-mono text-zinc-400 uppercase font-black">Sovereignty Score</span>
                                <span className="text-lg font-sans font-black text-emerald-600 mt-0.5 block">
                                  {activeAudit.totalScore}%
                                </span>
                              </div>
                            </div>

                            {/* Evaluation breakdown & description */}
                            <div className="mt-6 space-y-4">
                              <h5 className="text-[10px] font-mono uppercase font-black text-zinc-400 tracking-wider">
                                Strategic Standing & Directives
                              </h5>

                              <div className="p-4 rounded-lg bg-zinc-50 border border-zinc-150 text-xs text-zinc-700 leading-relaxed font-sans">
                                {activeAudit.status === 'APPROVED' ? (
                                  <p>
                                    🟢 **Executive Standing**: Highly Compliant. This initiative aligns robustly with the CivilizationOS Constitution. It contributes directly to **long-term resilience** and **reusable capability**. By adhering to modular construction and documenting organizational knowledge, it minimizes structural debt. 
                                    <br/><br/>
                                    **Mandated Action**: Proceed immediately to Stage 2 (Architecture Design) and log official Architecture Decision Records (ADR).
                                  </p>
                                ) : activeAudit.status === 'PROVISIONAL' ? (
                                  <p>
                                    🟡 **Executive Standing**: Provisional Standing. The proposal is strategically sound but carries critical vector liabilities—specifically regarding **potential codebase complexity** or **lack of standardization**. 
                                    <br/><br/>
                                    **Mandated Action**: Re-evaluate low-scoring components. Draft an architecture standard sheet detailing reusable elements before executing code.
                                  </p>
                                ) : (
                                  <p>
                                    🔴 **Executive Standing**: Delegation Rejected. This proposal violates core AS Group constitutional directives. It introduces severe risk vectors (such as redundant monolithic bloat or dependencies on non-sovereign platforms) which will degrade the long-term organizational knowledge standard.
                                    <br/><br/>
                                    **Mandated Action**: Redesign the proposal completely. Break down monolithic targets into atomic modules, enforce local-first persistence, and re-submit for audit.
                                  </p>
                                )}
                              </div>

                              <div className="grid grid-cols-2 gap-3 mt-4">
                                {[
                                  { label: 'Strength Capability', score: activeAudit.scores.strengthen },
                                  { label: 'Sustainability Vector', score: activeAudit.scores.sustainability },
                                  { label: 'Knowledge Preservation', score: activeAudit.scores.preserveKnowledge },
                                  { label: 'Principles Alignment', score: activeAudit.scores.alignPrinciples },
                                  { label: 'Avoid Complexity', score: activeAudit.scores.avoidComplexity },
                                  { label: 'Standardization', score: activeAudit.scores.standardized },
                                  { label: 'Reusability Multiplier', score: activeAudit.scores.reused },
                                  { label: 'Code Maintainability', score: activeAudit.scores.maintained }
                                ].map((s, i) => (
                                  <div key={i} className="flex justify-between items-center text-[11px] border-b border-zinc-100 pb-1">
                                    <span className="font-sans text-zinc-600">{s.label}</span>
                                    <div className="flex items-center gap-1.5 font-mono">
                                      <div className="flex h-1.5 w-12 bg-zinc-100 rounded-full overflow-hidden">
                                        <div
                                          className={`h-full ${s.score >= 4 ? 'bg-emerald-500' : s.score >= 3 ? 'bg-amber-500' : 'bg-red-500'}`}
                                          style={{ width: `${s.score * 20}%` }}
                                        />
                                      </div>
                                      <span className="font-bold text-zinc-800">{s.score}/5</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                          </div>
                        );
                      })()}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 2. ADR REGISTRY */}
            {activeGovSubTab === 'adr' && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-3xs">
                  <div className="flex items-center justify-between gap-4 border-b border-zinc-150 pb-4 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-sans font-bold text-zinc-900 text-sm">Architectural Decision Records (ADR) Registry</h3>
                        <p className="text-zinc-500 text-[11px] font-medium leading-normal">
                          The official AS Group directory of major system boundaries, architectural patterns, and strategic engineering decisions.
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setShowNewAdrForm(!showNewAdrForm);
                        // Reset fields
                        if (!showNewAdrForm) {
                          setAdrTitle('');
                          setAdrContext('');
                          setAdrAlternatives('');
                          setAdrDecision('');
                          setAdrReasoning('');
                          setAdrTradeoffs('');
                          setAdrConsequences('');
                          setAdrDependencies('');
                        }
                      }}
                      className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-950 text-white font-sans font-bold text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{showNewAdrForm ? 'Cancel ADR' : 'Draft New ADR'}</span>
                    </button>
                  </div>

                  {showNewAdrForm ? (
                    /* NEW ADR FORM */
                    <div className="space-y-4 animate-fade-in p-4 bg-zinc-50 rounded-xl border border-zinc-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-emerald-605" />
                        <h4 className="font-sans font-bold text-xs text-zinc-800">New ADR Draft Form</h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-zinc-400 font-black mb-1">
                            ADR Title
                          </label>
                          <input
                            type="text"
                            value={adrTitle}
                            onChange={(e) => setAdrTitle(e.target.value)}
                            placeholder="e.g. Subterranean Mesh Telemetry Buffering"
                            className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-hidden focus:border-zinc-800 text-zinc-800 font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-zinc-400 font-black mb-1">
                            Category
                          </label>
                          <select
                            value={adrCategory}
                            onChange={(e) => setAdrCategory(e.target.value)}
                            className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-hidden focus:border-zinc-800 text-zinc-800 font-medium"
                          >
                            <option value="Software Architecture">Software Architecture</option>
                            <option value="Hardware Isolation">Hardware Isolation</option>
                            <option value="Data Governance">Data Governance</option>
                            <option value="Security & Execution">Security & Execution</option>
                            <option value="Integration Strategy">Integration Strategy</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono uppercase text-zinc-400 font-black mb-1">
                          Context & Problem Statement
                        </label>
                        <textarea
                          value={adrContext}
                          onChange={(e) => setAdrContext(e.target.value)}
                          placeholder="Describe the context, the forces at play, and the problems we are trying to resolve."
                          rows={3}
                          className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-hidden focus:border-zinc-800 text-zinc-800 font-medium font-sans"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-zinc-400 font-black mb-1">
                            Alternatives Considered
                          </label>
                          <textarea
                            value={adrAlternatives}
                            onChange={(e) => setAdrAlternatives(e.target.value)}
                            placeholder="Detail alternative options considered and why they were not chosen."
                            rows={3}
                            className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-hidden focus:border-zinc-800 text-zinc-800 font-medium font-sans"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-zinc-400 font-black mb-1">
                            Decision / Mandated Directive
                          </label>
                          <textarea
                            value={adrDecision}
                            onChange={(e) => setAdrDecision(e.target.value)}
                            placeholder="What is our formal decision or mandate? State it clearly and clinically."
                            rows={3}
                            className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-hidden focus:border-zinc-800 text-zinc-800 font-medium font-sans"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-zinc-400 font-black mb-1">
                            Reasoning
                          </label>
                          <textarea
                            value={adrReasoning}
                            onChange={(e) => setAdrReasoning(e.target.value)}
                            placeholder="Why is this decision constitutionally optimal? Connect it to AS Group doctrine."
                            rows={3}
                            className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-hidden focus:border-zinc-800 text-zinc-800 font-medium font-sans"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-zinc-400 font-black mb-1">
                            Trade-offs & Latency Impacts
                          </label>
                          <textarea
                            value={adrTradeoffs}
                            onChange={(e) => setAdrTradeoffs(e.target.value)}
                            placeholder="What compromises are being made? Address performance, size, or cost boundaries."
                            rows={3}
                            className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-hidden focus:border-zinc-800 text-zinc-800 font-medium font-sans"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-1">
                          <label className="block text-[10px] font-mono uppercase text-zinc-400 font-black mb-1">
                            Expected Consequences
                          </label>
                          <input
                            type="text"
                            value={adrConsequences}
                            onChange={(e) => setAdrConsequences(e.target.value)}
                            placeholder="e.g. Eliminates monolithic bloat, adds 4% mem cache overhead."
                            className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-hidden focus:border-zinc-800 text-zinc-800 font-medium font-sans"
                          />
                        </div>
                        <div className="md:col-span-1">
                          <label className="block text-[10px] font-mono uppercase text-zinc-400 font-black mb-1">
                            Dependencies
                          </label>
                          <input
                            type="text"
                            value={adrDependencies}
                            onChange={(e) => setAdrDependencies(e.target.value)}
                            placeholder="e.g. Typescript compiler, LocalStorage API"
                            className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-hidden focus:border-zinc-800 text-zinc-800 font-medium font-sans"
                          />
                        </div>
                        <div className="md:col-span-1">
                          <label className="block text-[10px] font-mono uppercase text-zinc-400 font-black mb-1">
                            Review Schedule
                          </label>
                          <input
                            type="text"
                            value={adrReviewSchedule}
                            onChange={(e) => setAdrReviewSchedule(e.target.value)}
                            placeholder="e.g. Bi-annual review by Security Division"
                            className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-hidden focus:border-zinc-800 text-zinc-800 font-medium font-sans"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end gap-3 pt-2">
                        <button
                          onClick={() => setShowNewAdrForm(false)}
                          className="border border-zinc-200 hover:bg-zinc-100 text-zinc-600 font-sans font-bold text-xs px-4 py-2 rounded-lg transition-all"
                        >
                          Discard Draft
                        </button>
                        <button
                          onClick={() => {
                            if (!adrTitle.trim() || !adrContext.trim() || !adrDecision.trim()) {
                              alert('Please fill out ADR Title, Context, and Decision fields.');
                              return;
                            }

                            // Parse ADR identifier
                            const nextIdNum = adrs.length + 1;
                            const formattedId = `ADR-${nextIdNum.toString().padStart(3, '0')}`;

                            const newAdr: ArchitecturalDecisionRecord = {
                              id: formattedId,
                              title: adrTitle,
                              date: new Date().toISOString().slice(0, 10),
                              category: adrCategory,
                              context: adrContext,
                              alternatives: adrAlternatives || 'No other alternatives evaluated.',
                              decision: adrDecision,
                              reasoning: adrReasoning || 'Grounded directly in CivilizationOS architecture guidelines.',
                              tradeoffs: adrTradeoffs || 'Zero performance or complexity degradation expected.',
                              consequences: adrConsequences || 'Clean module boundaries established.',
                              dependencies: adrDependencies || 'None.',
                              reviewSchedule: adrReviewSchedule || 'Annual review',
                              status: 'APPROVED'
                            };

                            setAdrs(prev => [...prev, newAdr]);
                            setSelectedAdrId(newAdr.id);
                            setShowNewAdrForm(false);

                            if (onAddAuditLog) {
                              onAddAuditLog({
                                id: `audit-${Date.now()}`,
                                action: 'ARCHITECTURAL_DECISION_RECORD_LOGGED',
                                user: 'SYSTEM_ARCHITECT',
                                timestamp: new Date().toLocaleTimeString(),
                                details: `Logged architectural record: ${newAdr.id} — "${newAdr.title}"`
                              });
                            }
                          }}
                          className="bg-emerald-700 hover:bg-emerald-850 text-white font-sans font-bold text-xs px-4 py-2 rounded-lg transition-all shadow-xs"
                        >
                          Log Official ADR
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* REGISTRY GRID DISPLAY */
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                      {/* Left list selector */}
                      <div className="lg:col-span-1 bg-zinc-50 p-4 rounded-xl border border-zinc-200 space-y-2 h-[450px] overflow-y-auto">
                        <span className="block text-[8px] font-mono text-zinc-400 uppercase font-black mb-2 tracking-wider">
                          ADR Directory INDEX
                        </span>
                        {adrs.map(adr => (
                          <button
                            key={adr.id}
                            onClick={() => setSelectedAdrId(adr.id)}
                            className={`w-full p-3 rounded-lg border text-left transition-all flex flex-col ${
                              selectedAdrId === adr.id
                                ? 'bg-white border-zinc-800 shadow-3xs'
                                : 'bg-zinc-100 hover:bg-zinc-50 border-zinc-200/60'
                            }`}
                          >
                            <div className="flex justify-between items-center w-full">
                              <span className="font-mono text-[9px] font-black text-emerald-600 bg-emerald-50 px-1 rounded">
                                {adr.id}
                              </span>
                              <span className="text-[9px] font-mono text-zinc-400">
                                {adr.date}
                              </span>
                            </div>
                            <h4 className="font-sans font-bold text-xs text-zinc-800 mt-2 line-clamp-2">
                              {adr.title}
                            </h4>
                            <span className="text-[9px] font-mono text-zinc-400 mt-1 uppercase">
                              {adr.category}
                            </span>
                          </button>
                        ))}

                        <div className="pt-4 border-t border-zinc-200">
                          <button
                            onClick={() => {
                              if (confirm('Reset ADR directory to standard system preloads?')) {
                                setAdrs(SEED_ADRS);
                                setSelectedAdrId('ADR-001');
                              }
                            }}
                            className="text-red-500 font-mono text-[10px] hover:text-red-700 font-bold flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Reset ADR Directory</span>
                          </button>
                        </div>
                      </div>

                      {/* Right Record Document viewer */}
                      <div className="lg:col-span-2">
                        {(() => {
                          const activeAdr = adrs.find(a => a.id === selectedAdrId) || adrs[0];
                          if (!activeAdr) return null;

                          return (
                            <div className="bg-white rounded-xl border border-zinc-200 p-6 shadow-xs space-y-5">
                              {/* Document top */}
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-150 pb-4 gap-3">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-mono text-[9px] font-extrabold uppercase">
                                      {activeAdr.id}
                                    </span>
                                    <span className="text-[10px] text-zinc-400 font-mono">
                                      Status: APPROVED • {activeAdr.date}
                                    </span>
                                  </div>
                                  <h3 className="font-sans font-extrabold text-base text-zinc-850 mt-1.5">
                                    {activeAdr.title}
                                  </h3>
                                </div>
                                <button
                                  onClick={() => {
                                    const docText = `# ${activeAdr.id}: ${activeAdr.title}\n**Date**: ${activeAdr.date}\n**Category**: ${activeAdr.category}\n\n## Context\n${activeAdr.context}\n\n## Alternatives Considered\n${activeAdr.alternatives}\n\n## Decision\n${activeAdr.decision}\n\n## Reasoning\n${activeAdr.reasoning}\n\n## Trade-offs\n${activeAdr.tradeoffs}\n\n## Consequences\n${activeAdr.consequences}\n\n**Dependencies**: ${activeAdr.dependencies}\n**Review Schedule**: ${activeAdr.reviewSchedule}`;
                                    navigator.clipboard.writeText(docText);
                                    alert('ADR Markdown document copied to clipboard.');
                                  }}
                                  className="border border-zinc-200 hover:bg-zinc-50 text-zinc-700 font-mono text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shrink-0 self-start sm:self-center shadow-3xs"
                                >
                                  <Copy className="w-3.5 h-3.5 text-zinc-750" />
                                  <span>Copy Markdown</span>
                                </button>
                              </div>

                              {/* Document Sections */}
                              <div className="space-y-4 h-[350px] overflow-y-auto pr-2">
                                <div>
                                  <h5 className="text-[9px] font-mono uppercase font-black text-zinc-400 tracking-wider">
                                    1. Context & Background
                                  </h5>
                                  <p className="text-xs font-sans text-zinc-700 leading-relaxed mt-1 bg-zinc-50/50 p-2.5 rounded border border-zinc-150/50">
                                    {activeAdr.context}
                                  </p>
                                </div>

                                <div>
                                  <h5 className="text-[9px] font-mono uppercase font-black text-zinc-400 tracking-wider">
                                    2. Alternatives Evaluated
                                  </h5>
                                  <p className="text-xs font-sans text-zinc-600 leading-relaxed mt-1 whitespace-pre-line">
                                    {activeAdr.alternatives}
                                  </p>
                                </div>

                                <div>
                                  <h5 className="text-[9px] font-mono uppercase font-black text-zinc-400 tracking-wider">
                                    3. Formal System Mandate
                                  </h5>
                                  <p className="text-xs font-sans font-bold text-emerald-800 bg-emerald-50/40 p-3 rounded-lg border border-emerald-100 leading-relaxed mt-1">
                                    {activeAdr.decision}
                                  </p>
                                </div>

                                <div>
                                  <h5 className="text-[9px] font-mono uppercase font-black text-zinc-400 tracking-wider">
                                    4. Architectural Reasoning
                                  </h5>
                                  <p className="text-xs font-sans text-zinc-600 leading-relaxed mt-1">
                                    {activeAdr.reasoning}
                                  </p>
                                </div>

                                <div>
                                  <h5 className="text-[9px] font-mono uppercase font-black text-zinc-400 tracking-wider">
                                    5. System Trade-offs & Consequences
                                  </h5>
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1.5">
                                    <div className="bg-zinc-50 p-2.5 rounded border border-zinc-200">
                                      <span className="block text-[8px] font-mono uppercase font-black text-zinc-400">Trade-off bounds</span>
                                      <p className="text-[11px] font-sans text-zinc-600 mt-1 leading-normal">{activeAdr.tradeoffs}</p>
                                    </div>
                                    <div className="bg-zinc-50 p-2.5 rounded border border-zinc-200">
                                      <span className="block text-[8px] font-mono uppercase font-black text-zinc-400">Expected Consequences</span>
                                      <p className="text-[11px] font-sans text-zinc-600 mt-1 leading-normal">{activeAdr.consequences}</p>
                                    </div>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-zinc-100">
                                  <div>
                                    <span className="block text-[8px] font-mono uppercase font-black text-zinc-400">Dependencies</span>
                                    <span className="text-[11px] font-sans text-zinc-800 font-semibold">{activeAdr.dependencies}</span>
                                  </div>
                                  <div>
                                    <span className="block text-[8px] font-mono uppercase font-black text-zinc-400">Review Schedule</span>
                                    <span className="text-[11px] font-sans text-zinc-800 font-semibold">{activeAdr.reviewSchedule}</span>
                                  </div>
                                </div>
                              </div>

                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {/* 3. MATURITY MATRIX */}
            {activeGovSubTab === 'maturity' && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-3xs">
                  <div className="flex items-center gap-2.5 mb-5 border-b border-zinc-150 pb-4">
                    <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                      <Sliders className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-zinc-900 text-sm">AS Group Corporate Maturity Matrix</h3>
                      <p className="text-zinc-500 text-[11px] font-medium leading-normal">
                        Assess organizational competence across the 5 structural pillars of the holding company. Identify operational and technical steps to progress tiers.
                      </p>
                    </div>
                  </div>

                  {/* Matrix Pillars and Sliders */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    
                    {/* Sliders Box */}
                    <div className="space-y-5 bg-zinc-50 p-5 rounded-xl border border-zinc-200">
                      <h4 className="text-[10px] font-mono uppercase font-black text-zinc-400 mb-1 tracking-wider">
                        Self-Assessment Sliders
                      </h4>

                      {[
                        {
                          id: 'gov',
                          title: '1. Governance Capability',
                          val: maturityGovernance,
                          set: setMaturityGovernance,
                          levels: ['Ad-hoc (No strict hierarchy)', 'Defined (Formal chain established)', 'Managed (Decisions follow standard templates)', 'Measured (Review schedules verified)', 'Optimized (Self-healing compliance loops)']
                        },
                        {
                          id: 'know',
                          title: '2. Knowledge Preservation',
                          val: maturityKnowledge,
                          set: setMaturityKnowledge,
                          levels: ['Scattered (No documentation)', 'Documented (Written records exist)', 'Connected (Sovereign volumes compiled)', 'Searchable (AI indexers synchronized)', 'Continuously Improving (Standards update dynamically)']
                        },
                        {
                          id: 'tech',
                          title: '3. Engineering Maturity',
                          val: maturityTechnology,
                          set: setMaturityTechnology,
                          levels: ['Prototype (Monolithic experimental hacks)', 'Operational (Basic modular endpoints)', 'Reliable (Strict types & 100% test coverage)', 'Scalable (Serverless and sovereign cloud)', 'Enterprise Ready (Fully air-gapped secure pipelines)']
                        },
                        {
                          id: 'ops',
                          title: '4. Operations & Execution',
                          val: maturityOperations,
                          set: setMaturityOperations,
                          levels: ['Reactive (Crisis driven responses)', 'Repeatable (Standard milestone timelines)', 'Managed (Audit logs tracking all transactions)', 'Predictable (Automated build and deploy loops)', 'Optimized (Sub-millisecond feedback systems)']
                        },
                        {
                          id: 'res',
                          title: '5. Research Standards',
                          val: maturityResearch,
                          set: setMaturityResearch,
                          levels: ['Individual (Siloed team explorations)', 'Collaborative (Shared research directories)', 'Structured (Citations & formal evidence records)', 'Institutional (Dedicated laboratories set up)', 'Strategically Integrated (Research outputs driving technology)']
                        }
                      ].map((p) => (
                        <div key={p.id} className="space-y-1 pb-3 border-b border-zinc-200/50 last:border-0 last:pb-0">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-sans font-bold text-zinc-800">{p.title}</span>
                            <span className="font-mono text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded">
                              Lvl {p.val}
                            </span>
                          </div>
                          <input
                            type="range"
                            min="1"
                            max="5"
                            value={p.val}
                            onChange={(e) => p.set(parseInt(e.target.value))}
                            className="w-full h-1 bg-zinc-250 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                          />
                          <span className="block text-[10px] text-zinc-500 font-medium italic truncate">
                            {p.levels[p.val - 1]}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Capability Index Score & Directives */}
                    <div className="space-y-4">
                      {(() => {
                        const averageLevel = (maturityGovernance + maturityKnowledge + maturityTechnology + maturityOperations + maturityResearch) / 5;
                        const indexScore = Math.round((averageLevel / 5) * 100);

                        let tier = 'TIER I: INITIAL STRUCTURING';
                        let tierDesc = 'Ad-hoc operations with loose documentation. Focus on establishing the basic constitutional chain and compiling the first knowledge volumes.';
                        let bgStyle = 'bg-zinc-50 border-zinc-200 text-zinc-805';

                        if (indexScore >= 90) {
                          tier = 'TIER V: CIVILIZATION-GRADE';
                          tierDesc = 'Optimized self-healing pipelines across all pillars. Operating at scale under total air-gapped data sovereignty and clinical precision.';
                          bgStyle = 'bg-emerald-50 border-emerald-300 text-emerald-800';
                        } else if (indexScore >= 70) {
                          tier = 'TIER IV: SOVEREIGN STANDING';
                          tierDesc = 'Comprehensive integration of research, technology, and governance. Standardized ADR structures and persistent memory frameworks in place.';
                          bgStyle = 'bg-teal-50 border-teal-300 text-teal-800';
                        } else if (indexScore >= 50) {
                          tier = 'TIER III: INTEGRATED DECISION';
                          tierDesc = 'Structured decision-making using the Enterprise Decision Model. Core repositories compiled and active AI indexers operational.';
                          bgStyle = 'bg-amber-50 border-amber-300 text-amber-850';
                        } else if (indexScore >= 30) {
                          tier = 'TIER II: STRUCTURED PROTOCOL';
                          tierDesc = 'Standard templates established. Milestones and audit logs tracking daily transactions. Transitioning away from ad-hoc developer hacks.';
                          bgStyle = 'bg-orange-50 border-orange-300 text-orange-850';
                        }

                        return (
                          <div className="space-y-4">
                            {/* Interactive gauge / card */}
                            <div className={`p-5 rounded-xl border shadow-2xs ${bgStyle} space-y-3`}>
                              <div className="flex justify-between items-center">
                                <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest opacity-80">
                                  Maturity Capability Index
                                </span>
                                <span className="font-sans font-black text-2xl">
                                  {indexScore}%
                                </span>
                              </div>

                              <div className="w-full bg-zinc-200/50 rounded-full h-2 overflow-hidden">
                                <div className="bg-emerald-600 h-full transition-all duration-300" style={{ width: `${indexScore}%` }} />
                              </div>

                              <h4 className="font-sans font-black text-sm tracking-tight pt-1">
                                {tier}
                              </h4>
                              <p className="text-[11px] font-medium leading-relaxed opacity-90">
                                {tierDesc}
                              </p>
                            </div>

                            {/* Prescriptive AS Group Directives based on lowest scoring categories */}
                            <div className="bg-white p-5 rounded-xl border border-zinc-150 space-y-3 shadow-3xs">
                              <div className="flex items-center gap-1.5">
                                <UserCheck className="w-4 h-4 text-emerald-600" />
                                <h5 className="font-sans font-bold text-xs text-zinc-900">Mandated Growth Directives</h5>
                              </div>

                              <div className="space-y-3 text-[11px] leading-relaxed text-zinc-600 font-sans font-medium">
                                {maturityGovernance <= 3 && (
                                  <div className="border-l-2 border-amber-400 pl-3.5 space-y-0.5">
                                    <span className="font-sans font-bold text-zinc-800 block text-xs">Establish Corporate Chain</span>
                                    <p>Mandate that all Strategic Proposals proceed through the 8-Question Constitutional Compliance check and obtain formal signoff. Stop ad-hoc changes.</p>
                                  </div>
                                )}

                                {maturityKnowledge <= 3 && (
                                  <div className="border-l-2 border-amber-400 pl-3.5 space-y-0.5">
                                    <span className="font-sans font-bold text-zinc-800 block text-xs">Enforce ADR Logging Policy</span>
                                    <p>Begin logging formal Architecture Decision Records (ADR) for every single folder or independent system modules added. Back them up to local storage.</p>
                                  </div>
                                )}

                                {maturityTechnology <= 3 && (
                                  <div className="border-l-2 border-teal-400 pl-3.5 space-y-0.5">
                                    <span className="font-sans font-bold text-zinc-800 block text-xs">Standardize Strict Type Modularity</span>
                                    <p>Upgrade typescript strict checks and enforce 100% test coverage for the compilation build hub. Break monolithic code blocks into reusable utilities.</p>
                                  </div>
                                )}

                                {maturityOperations <= 3 && (
                                  <div className="border-l-2 border-teal-400 pl-3.5 space-y-0.5">
                                    <span className="font-sans font-bold text-zinc-800 block text-xs">Integrate Live Audit Loops</span>
                                    <p>Ensure every build compilation, strategic promotion, or ADR submission automatically registers a cryptographic trace in the System Audit Log.</p>
                                  </div>
                                )}

                                {maturityGovernance > 3 && maturityKnowledge > 3 && maturityTechnology > 3 && (
                                  <div className="border-l-2 border-emerald-500 pl-3.5 space-y-0.5">
                                    <span className="font-sans font-bold text-emerald-700 block text-xs">Sovereignty Loop Optimizations</span>
                                    <p>All pillars operating at managed levels. Optimize local memory caching performance. Conduct research-grounded validation cycles with direct feedback loops.</p>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}

