import React, { useState, useMemo } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  Database, 
  Terminal, 
  Play, 
  CheckCircle, 
  AlertTriangle, 
  Layers, 
  Search, 
  Cpu, 
  Activity, 
  ShieldCheck, 
  ChevronRight,
  HelpCircle,
  RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';

interface SovereignPrimitiveInspectorProps {
  onAddAuditLog: (log: any) => void;
}

interface OntologicalPrimitive {
  id: string;
  uuid: string;
  name: string;
  instancesCount: number;
  lastUpdated: string;
  sourceOrg: string;
  confidence: number;
  hash: string;
  evidenceRefs: string[];
  mappingExample: string;
  version: string;
  description: string;
}

interface DomainAdapter {
  id: string;
  vertical: string;
  mappingRulesCount: number;
  coveragePercent: number;
  lastSync: string;
  errorsFound: number;
  status: 'ACTIVE' | 'ERROR' | 'DEGRADED';
}

const PRIMITIVES_DATA: OntologicalPrimitive[] = [
  { id: 'p1', uuid: 'prim-b0394852-df98-4c11-9a73', name: 'Asset', instancesCount: 324, lastUpdated: '2026-07-18T10:30:00Z', sourceOrg: 'AS Industrial', confidence: 98, hash: 'f69a9b2b5c7d8e9fa012', evidenceRefs: ['EVI-402', 'EVI-450'], mappingExample: 'Mining vertical calls this "Equipment" / "Excavator"', version: '1.0.4', description: 'Any tangible, durable physical resource or machinery deployed inside operational fields.' },
  { id: 'p2', uuid: 'prim-c1029485-ab74-4b53-8392', name: 'Agent', instancesCount: 147, lastUpdated: '2026-07-18T11:45:00Z', sourceOrg: 'BraqMind', confidence: 99, hash: '2a8b9c2d7e6f01a3b4c5', evidenceRefs: ['EVI-901', 'EVI-912'], mappingExample: 'Education vertical calls this "Teacher Bot" / "AI Proctor"', version: '2.0.0', description: 'Autonomous cognitive virtual systems configured with explicit mission bounds and memory scopes.' },
  { id: 'p3', uuid: 'prim-e0485920-fbc8-4392-aa22', name: 'Capability', instancesCount: 68, lastUpdated: '2026-07-17T15:20:00Z', sourceOrg: 'AS Defense', confidence: 95, hash: 'c5c6d7e8f9a0b1c2d3e4', evidenceRefs: ['EVI-110'], mappingExample: 'Defense vertical calls this "Tactical Signal Detection"', version: '1.2.0', description: 'Specific physical or computational actions that can be reliably scheduled and executed by actors.' },
  { id: 'p4', uuid: 'prim-f9384029-cc11-4029-bb33', name: 'Project', instancesCount: 12, lastUpdated: '2026-07-18T09:12:00Z', sourceOrg: 'AS Group', confidence: 92, hash: 'b1b2b3b4c5d6e7f8a9b0', evidenceRefs: ['EVI-850'], mappingExample: 'Mining vertical calls this "Shaft Excavation Initiative"', version: '1.0.0', description: 'A structured, high-priority developmental container with defined budgets, milestones, and owners.' },
  { id: 'p5', uuid: 'prim-10294850-88c9-4b44-90a1', name: 'Person', instancesCount: 82, lastUpdated: '2026-07-16T18:40:00Z', sourceOrg: 'TASIN Academics', confidence: 97, hash: '3a4b5c6d7e8f9a0b1c2d', evidenceRefs: ['EVI-301'], mappingExample: 'University vertical calls this "Student" or "Lead Researcher"', version: '1.1.1', description: 'Verifiable physical human actors holding sovereign identities inside the organizational ledger.' },
  { id: 'p6', uuid: 'prim-a2039485-dd90-4411-bd31', name: 'Organization', instancesCount: 7, lastUpdated: '2026-07-18T12:00:00Z', sourceOrg: 'AS Group', confidence: 100, hash: '28fec932fa0d11bc90a8', evidenceRefs: ['EVI-001'], mappingExample: 'A standalone operational subsidiary holding capital reserves', version: '2.0.0', description: 'Canonical holding company entities and active subsidiary vectors.' },
  { id: 'p7', uuid: 'prim-b2938401-ffea-4c91-b391', name: 'Process', instancesCount: 45, lastUpdated: '2026-07-18T04:10:00Z', sourceOrg: 'BraqMind', confidence: 89, hash: 'ac7de821bd09e3ca159f', evidenceRefs: ['EVI-045'], mappingExample: 'Defense calls this "Standard Airgap Skeptical Audit"', version: '1.0.1', description: 'Sequential workflow operations that can be automated or monitored.' },
  { id: 'p8', uuid: 'prim-cb203948-4720-411a-88fa', name: 'Infrastructure', instancesCount: 23, lastUpdated: '2026-07-15T11:00:00Z', sourceOrg: 'AS Industrial', confidence: 94, hash: '6c8f921ea029bf1b2c4d', evidenceRefs: ['EVI-332'], mappingExample: 'Mining calls this "Underground Wireless RF-Mesh Network"', version: '1.3.0', description: 'Hard physical structures and transmission utilities enabling edge communications.' },
  { id: 'p9', uuid: 'prim-d3019384-7ac1-4209-be02', name: 'Event', instancesCount: 1420, lastUpdated: '2026-07-19T14:30:00Z', sourceOrg: 'BraqMind', confidence: 99, hash: 'f5d3e2c1b0a98f7e6d5c', evidenceRefs: ['EVI-012', 'EVI-015'], mappingExample: 'Telemetry system calls this "Seismic Tremor Threshold Hit"', version: '2.1.0', description: 'A cryptographically signed state modification or discrete occurrence captured chronologically by the ledger.' },
  { id: 'p10', uuid: 'prim-e4920491-bb21-4f11-9a22', name: 'Mutation', instancesCount: 512, lastUpdated: '2026-07-19T15:00:00Z', sourceOrg: 'BraqMind', confidence: 97, hash: 'a1b2c3d4e5f60718293a', evidenceRefs: ['EVI-088'], mappingExample: 'Sovereign ledger transaction calls this "State Registry Update"', version: '1.0.0', description: 'A deterministic state alteration targeting a single primitive register inside an isolated sandbox.' },
  { id: 'p11', uuid: 'prim-f5019284-cd90-411c-bfa1', name: 'Contract', instancesCount: 41, lastUpdated: '2026-07-18T16:22:00Z', sourceOrg: 'AS Group', confidence: 96, hash: '1029384756afbecd0921', evidenceRefs: ['EVI-204'], mappingExample: 'Business ERP calls this "Procurement Authorization Lock"', version: '1.5.0', description: 'Immutably compiled bytecode constraints governing state transitions between adjacent registers.' },
  { id: 'p12', uuid: 'prim-01920394-faeb-4c12-8821', name: 'Resource', instancesCount: 89, lastUpdated: '2026-07-17T12:00:00Z', sourceOrg: 'AS Industrial', confidence: 93, hash: 'bcde0123456789abcdef0123', evidenceRefs: ['EVI-411'], mappingExample: 'Subsurface tunnel module calls this "Diesel Generator Reserves"', version: '1.1.0', description: 'Consumable physical, computational, or financial commodities allocated across tasks.' },
  { id: 'p13', uuid: 'prim-12039485-bc91-49fa-ab12', name: 'Milestone', instancesCount: 34, lastUpdated: '2026-07-18T08:00:00Z', sourceOrg: 'AS Group', confidence: 95, hash: '9876543210fedcba01234567', evidenceRefs: ['EVI-851'], mappingExample: 'Excavation team calls this "Shaft B Drilling Complete"', version: '1.0.1', description: 'Verifiable gating events within a project timeline representing structural achievements.' },
  { id: 'p14', uuid: 'prim-23948102-ef92-4211-90fa', name: 'Decision', instancesCount: 56, lastUpdated: '2026-07-19T09:45:00Z', sourceOrg: 'BraqMind', confidence: 100, hash: 'abcdef0123456789abcdef01', evidenceRefs: ['EVI-002'], mappingExample: 'Executive board calls this "Type-1 Strategic Investment approval"', version: '2.0.1', description: 'A cryptographically authorized executive selection choosing between multiple evaluated strategy branches.' },
  { id: 'p15', uuid: 'prim-34019284-fbac-411a-bd23', name: 'Signature', instancesCount: 840, lastUpdated: '2026-07-19T11:15:00Z', sourceOrg: 'AS Defense', confidence: 99, hash: '56789abcdef0123456789abc', evidenceRefs: ['EVI-112'], mappingExample: 'Hardened avionics transceiver calls this "Founder Cryptographic Seal"', version: '1.2.0', description: 'A cryptographic verification stamp certifying auth credentials of actors or virtual agents.' },
  { id: 'p16', uuid: 'prim-45102938-cd91-4fa1-88f2', name: 'Sandbox', instancesCount: 15, lastUpdated: '2026-07-19T13:10:00Z', sourceOrg: 'AS Defense', confidence: 98, hash: 'fdecba9876543210fedcba98', evidenceRefs: ['EVI-115'], mappingExample: 'Flight simulator suite calls this "Tactical Signal Sandbox Env"', version: '1.1.2', description: 'An isolated, memory-bounded, and time-restricted execution thread container evaluating transactions.' }
];

const ADAPTERS_DATA: DomainAdapter[] = [
  { id: 'ad-mining', vertical: 'Mining & Heavy Industry', mappingRulesCount: 24, coveragePercent: 96, lastSync: '12m ago', errorsFound: 0, status: 'ACTIVE' },
  { id: 'ad-university', vertical: 'TASIN Academics & University', mappingRulesCount: 18, coveragePercent: 94, lastSync: '1h ago', errorsFound: 1, status: 'DEGRADED' },
  { id: 'ad-defense', vertical: 'Sovereign Aerospace & Defense', mappingRulesCount: 32, coveragePercent: 98, lastSync: '3s ago', errorsFound: 0, status: 'ACTIVE' },
  { id: 'ad-healthcare', vertical: 'Healthcare & Biomesh', mappingRulesCount: 14, coveragePercent: 88, lastSync: '2d ago', errorsFound: 3, status: 'ERROR' },
  { id: 'ad-finance', vertical: 'Financial Ledgers', mappingRulesCount: 19, coveragePercent: 92, lastSync: '4m ago', errorsFound: 0, status: 'ACTIVE' },
  { id: 'ad-government', vertical: 'Regulatory Compliance & Permits', mappingRulesCount: 15, coveragePercent: 85, lastSync: '6h ago', errorsFound: 0, status: 'ACTIVE' }
];

export default function SovereignPrimitiveInspector({ onAddAuditLog }: SovereignPrimitiveInspectorProps) {
  const [primitives, setPrimitives] = useState<OntologicalPrimitive[]>(PRIMITIVES_DATA);
  const [selectedPrimId, setSelectedPrimId] = useState<string>('p1');
  const [testInput, setTestInput] = useState('');
  const [testResult, setTestResult] = useState<any | null>(null);
  const [isMapping, setIsMapping] = useState(false);
  const [kernelEntities, setKernelEntities] = useState<any[]>([]);

  React.useEffect(() => {
    const fetchRealKernelEntities = async () => {
      try {
        const res = await fetch('/api/kernel/entities');
        if (res.ok) {
          const entities = await res.json();
          setKernelEntities(Array.isArray(entities) ? entities : []);
        }
      } catch (err) {
        console.error('Failed to fetch real kernel entities in SovereignPrimitiveInspector', err);
      }
    };
    fetchRealKernelEntities();
  }, []);

  const activePrimitive = useMemo(() => {
    return primitives.find(p => p.id === selectedPrimId) || primitives[0];
  }, [primitives, selectedPrimId]);

  // Adapter testing calculator
  const handleTestMapping = () => {
    if (!testInput.trim()) return;
    setIsMapping(true);
    setTestResult(null);

    setTimeout(() => {
      setIsMapping(false);
      const query = testInput.toLowerCase();
      let matchedPrimitive = 'Asset';
      let confidence = 85;
      let matchedVertical = 'Mining & Heavy Industry';
      let ruleUsed = 'Hardware machinery detection pattern (SOP-82)';

      if (query.includes('student') || query.includes('teacher') || query.includes('curriculum') || query.includes('syllabus')) {
        matchedPrimitive = 'Person';
        confidence = 96;
        matchedVertical = 'TASIN Academics & University';
        ruleUsed = 'Verifiable human academic role identification (TASIN-11)';
      } else if (query.includes('agent') || query.includes('swarm') || query.includes('bot') || query.includes('proctor')) {
        matchedPrimitive = 'Agent';
        confidence = 99;
        matchedVertical = 'BraqMind Core Systems';
        ruleUsed = 'Autonomous cognitive process signature check (MAOS-2)';
      } else if (query.includes('radar') || query.includes('drone') || query.includes('satellite') || query.includes('sensor')) {
        matchedPrimitive = 'Capability';
        confidence = 91;
        matchedVertical = 'Sovereign Aerospace & Defense';
        ruleUsed = 'Strategic telemetry sensor capabilities (DEF-09)';
      } else if (query.includes('excavator') || query.includes('drill') || query.includes('truck') || query.includes('conveyor')) {
        matchedPrimitive = 'Asset';
        confidence = 98;
        matchedVertical = 'Mining & Heavy Industry';
        ruleUsed = 'Heavy hardware asset validation rules';
      } else if (query.includes('database') || query.includes('server') || query.includes('mesh') || query.includes('router')) {
        matchedPrimitive = 'Infrastructure';
        confidence = 94;
        matchedVertical = 'Core IT Operations';
        ruleUsed = 'Network physical mesh infrastructure classification';
      } else {
        // Fallback default
        matchedPrimitive = 'Process';
        confidence = 58;
        matchedVertical = 'Generic Holding Enterprise';
        ruleUsed = 'Unstructured entity fallback parsing rule';
      }

      setTestResult({
        query: testInput,
        matchedPrimitive,
        confidence,
        matchedVertical,
        ruleUsed,
        uuid: `uuid-calc-${Math.floor(Math.random()*100000)}`,
        status: confidence >= 80 ? 'SUCCESS' : 'WEAK_MAPPING'
      });

      onAddAuditLog({
        id: `map-${Date.now()}`,
        action: `ONTOLOGY_MAPPED`,
        user: 'ANALYST',
        timestamp: new Date().toLocaleTimeString(),
        details: `Adapter tester calculated primitive mapping. Input: "${testInput}" -> Primitive: ${matchedPrimitive} (${confidence}% confidence).`
      });

    }, 8000); // 800ms fast simulation
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      
      {/* LEFT COLUMN: 16 CORE PRIMITIVE REGISTRY (7 cols) */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        
        {/* Primitives list view */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-2xs">
          <div className="flex justify-between items-center border-b border-zinc-100 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-zinc-900" />
              <h3 className="text-xs font-extrabold font-sans uppercase tracking-wider text-zinc-800">
                Universal Primitives Registry (§2)
              </h3>
            </div>
            <span className="bg-zinc-100 text-zinc-700 font-mono text-[9px] font-bold px-2 py-0.5 border border-zinc-200 rounded">
              Active Primitives: 16 Core
            </span>
          </div>

          <p className="text-xs text-zinc-500 leading-relaxed mb-4 font-sans">
            Primitives are the absolute ontological invariants of CivilizationOS. Every dynamic entity registered across subsidiaries (Mining, Defense, University) is recursively mapped back to these 16 core structures.
          </p>

          <DataGuard loading={false} empty={primitives.length === 0} emptyTitle="No Primitives Found">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-4">
              {primitives.map((prim) => {
                const isSelected = prim.id === selectedPrimId;
                const hasLowConfidence = prim.confidence < 90;
                return (
                  <button
                    key={prim.id}
                    onClick={() => setSelectedPrimId(prim.id)}
                    className={`text-left p-3 rounded-xl border transition-all flex flex-col gap-1.5 ${
                      isSelected 
                        ? 'border-zinc-900 bg-zinc-950 text-white shadow-md' 
                        : 'border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-800'
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className={`text-[9px] font-mono font-bold border px-1.5 py-0.2 rounded ${
                        isSelected ? 'bg-zinc-800 border-zinc-750 text-amber-400' : 'bg-white border-zinc-250 text-zinc-600'
                      }`}>
                        {prim.name}
                      </span>
                      <div className="flex items-center gap-1">
                        {hasLowConfidence && (
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-500 mr-1" />
                        )}
                        <span className={`text-[8.5px] font-mono ${isSelected ? 'text-zinc-400' : 'text-zinc-500'}`}>
                          {prim.instancesCount} instances
                        </span>
                      </div>
                    </div>

                    <p className={`text-[10px] leading-normal line-clamp-2 ${isSelected ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      {prim.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </DataGuard>

          <div className="bg-zinc-50 p-2.5 border border-zinc-150 rounded-lg text-[9px] font-mono text-zinc-400 flex justify-between items-center">
            <span>Validation Status: 100% Structural integrity compliant</span>
            <LifecycleBadge state="active" size="sm" />
          </div>
        </div>

        {/* Detailed Primitive Profile Inspector */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-2xs">
          <div className="flex justify-between items-center border-b border-zinc-100 pb-3 mb-4">
            <span className="text-xs font-extrabold font-sans uppercase text-zinc-800">
              Primitive Metadata Inspector
            </span>
            <span className="bg-amber-50 text-amber-800 text-[9px] font-mono font-bold px-2 py-0.5 border border-amber-200 rounded">
              Primitive SemVer: v{activePrimitive.version}
            </span>
          </div>

          <div className="space-y-3.5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-2.5 bg-zinc-50 border border-zinc-150 rounded-lg">
                <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block mb-0.5">Immutable Class UUID</span>
                <span className="text-[10px] font-mono font-bold text-zinc-800 block truncate">{activePrimitive.uuid}</span>
              </div>
              <div className="p-2.5 bg-zinc-50 border border-zinc-150 rounded-lg">
                <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block mb-0.5">SHA-256 Ledger Hash</span>
                <span className="text-[10px] font-mono font-bold text-zinc-800 block truncate">{activePrimitive.hash}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="p-2 bg-zinc-50 border border-zinc-150 rounded-lg text-center">
                <span className="text-[7.5px] font-mono text-zinc-400 uppercase font-black block">Source Subsidiary</span>
                <span className="text-[10px] font-sans font-bold text-zinc-800">{activePrimitive.sourceOrg}</span>
              </div>
              <div className="p-2 bg-zinc-50 border border-zinc-150 rounded-lg text-center">
                <span className="text-[7.5px] font-mono text-zinc-400 uppercase font-black block">Ontology Confidence</span>
                <span className="text-[10px] font-mono font-bold text-emerald-600">{activePrimitive.confidence}% Match</span>
              </div>
              <div className="p-2 bg-zinc-50 border border-zinc-150 rounded-lg text-center">
                <span className="text-[7.5px] font-mono text-zinc-400 uppercase font-black block">Sync status</span>
                <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase">Synchronized</span>
              </div>
            </div>

            <div className="p-3 bg-zinc-50 border border-zinc-150 rounded-lg space-y-1">
              <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block">Domain Mapping Adapter Mapping Rule Example</span>
              <p className="text-[11px] text-zinc-700 font-sans font-semibold italic">"{activePrimitive.mappingExample}"</p>
            </div>

            <div className="p-3.5 bg-zinc-950 border border-zinc-850 rounded-lg text-[10px] font-mono text-zinc-300">
              <span className="text-[8px] font-black text-zinc-500 uppercase block mb-1">Evidence Records & Citations References</span>
              <div className="flex gap-2.5">
                {activePrimitive.evidenceRefs.map((ref, idx) => (
                  <span key={idx} className="bg-zinc-900 text-amber-400 border border-zinc-800 px-2 py-0.5 rounded font-black">
                    📁 {ref}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: DOMAIN ADAPTER REGISTRY & LIVE ADAPTER TEST TERMINAL (5 cols) */}
      <div className="lg:col-span-5 flex flex-col gap-5">
        
        {/* Domain adapters registry list */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-2xs">
          <div className="flex justify-between items-center border-b border-zinc-100 pb-3 mb-3.5">
            <span className="text-xs font-extrabold font-sans uppercase text-zinc-800">
              Subsidiary Domain Adapters Registry
            </span>
            <span className="bg-zinc-100 text-zinc-600 text-[9px] font-mono px-1.5 py-0.2 rounded font-bold">
              Adapters: 6 Verticals
            </span>
          </div>

          <div className="space-y-2 max-h-[195px] overflow-y-auto pr-1">
            {ADAPTERS_DATA.map((ad, idx) => (
              <div key={idx} className="p-2.5 bg-zinc-50 border border-zinc-150 rounded-lg flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold font-sans text-zinc-800">{ad.vertical}</span>
                  <span className={`text-[8.5px] font-mono px-1.5 py-0.2 border rounded font-black ${
                    ad.status === 'ACTIVE' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' :
                    ad.status === 'DEGRADED' ? 'bg-amber-50 border-amber-100 text-amber-800 animate-pulse' :
                    'bg-red-50 border-red-100 text-red-800'
                  }`}>
                    {ad.status}
                  </span>
                </div>
                <div className="flex justify-between text-[9.5px] font-mono text-zinc-500 leading-none">
                  <span>Rules: {ad.mappingRulesCount} mapped</span>
                  <span>Sync: {ad.lastSync}</span>
                  <span>Coverage: {ad.coveragePercent}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live mapping adapter test terminal */}
        <div className="bg-zinc-950 border border-zinc-850 rounded-xl p-5 shadow-md flex flex-col justify-between min-h-[300px]">
          <div>
            <div className="flex items-center gap-2 border-b border-zinc-850 pb-2.5 mb-3.5">
              <Terminal className="w-4 h-4 text-amber-400" />
              <h4 className="text-[11px] font-mono font-bold uppercase text-zinc-200">
                Interactive Domain Adapter Mapping Test Terminal
              </h4>
            </div>

            <p className="text-[10px] text-zinc-400 leading-normal mb-4 font-sans">
              Enter any operational subsidiary term (e.g. "student proctor bot", "sub-surface excavator", "tactical RF satellite radar") to calculate its canonical universal primitive mapping live.
            </p>

            <div className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="e.g. underground excavator machinery"
                value={testInput}
                onChange={(e) => setTestInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleTestMapping()}
                className="flex-1 bg-zinc-900 border border-zinc-800 focus:border-zinc-700 text-xs font-mono text-zinc-100 placeholder-zinc-600 rounded-lg px-3 py-2 outline-hidden"
              />
              <button
                type="button"
                onClick={handleTestMapping}
                disabled={isMapping || !testInput.trim()}
                className="bg-amber-400 hover:bg-amber-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-zinc-950 font-sans font-extrabold text-xs px-3 py-2 rounded-lg transition-all"
              >
                {isMapping ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Test Results */}
            {testResult ? (
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg space-y-2 font-mono text-[10px]">
                <div className="flex justify-between items-center text-zinc-400 border-b border-zinc-850 pb-1.5 mb-1.5">
                  <span>Input Term:</span>
                  <span className="text-zinc-200 font-bold truncate max-w-[170px]">"{testResult.query}"</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Primitive mapping target:</span>
                  <span className="text-amber-400 font-black bg-zinc-950 border border-zinc-800 px-2 py-0.5 rounded">
                    Primitive: {testResult.matchedPrimitive}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Match Cosine Confidence:</span>
                  <span className={`font-black ${testResult.confidence >= 80 ? 'text-emerald-500' : 'text-amber-500'}`}>
                    {testResult.confidence}% Cosine Match
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Vertical Subsidiary context:</span>
                  <span className="text-zinc-300 font-medium">{testResult.matchedVertical}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Mapping Adapter rule triggered:</span>
                  <span className="text-zinc-500 truncate max-w-[190px]">{testResult.ruleUsed}</span>
                </div>
              </div>
            ) : (
              <div className="text-center py-10 text-zinc-600 text-[10px] font-mono italic border border-zinc-900 border-dashed rounded-lg">
                {isMapping ? 'Decomposing ontological variables...' : 'Enter test parameters to query mapping rules.'}
              </div>
            )}
          </div>

          <div className="border-t border-zinc-900 pt-2 text-[8px] font-mono text-zinc-500">
            CivilizationOS v0.0 Kernel Ontological Map — Karachi
          </div>
        </div>

      </div>

    </div>
  );
}
