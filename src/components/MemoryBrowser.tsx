import React, { useState, useMemo } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard, EmptyState } from './common/AsyncState';
import { 
  Database, 
  Search, 
  Terminal, 
  Activity, 
  Lock, 
  Key, 
  FileText, 
  Eye, 
  ShieldCheck, 
  RefreshCw, 
  ChevronRight, 
  Cpu, 
  CheckCircle2, 
  AlertTriangle,
  Layers,
  ArrowRightLeft
} from 'lucide-react';
import { motion } from 'motion/react';
import { ALL_51_VOLUMES } from '../data/extendedVolumes';

// Dynamic mock initial data for episodic entries
interface EpisodicEntry {
  height: number;
  txId: string;
  timestamp: string;
  actor: string;
  primitive: string;
  preHash: string;
  postHash: string;
  status: 'COMMITTED' | 'QUARANTINED' | 'PENDING';
  payload: string;
}

const INITIAL_EPISODIC: EpisodicEntry[] = [
  {
    height: 10482,
    txId: 'tx-82a931c0',
    timestamp: '2026-07-20T11:45:12Z',
    actor: 'Ali Subhan (Founder)',
    primitive: 'PRIM_LEDGER_ENTRY',
    preHash: '8f9b2c11a0de93c4',
    postHash: 'fa2093cb4a01dfd2',
    status: 'COMMITTED',
    payload: 'Debit: Account A001 (Mining Operations) - $2,500, Credit: Account B002 (Security Operations) - $2,500. Balanced Sum = $0.'
  },
  {
    height: 10481,
    txId: 'tx-2b1cd89f',
    timestamp: '2026-07-20T11:30:45Z',
    actor: 'BraqMind Executive Swarm',
    primitive: 'PRIM_TASK',
    preHash: '9a8d7c6b5a4f3e2d',
    postHash: '8f9b2c11a0de93c4',
    status: 'COMMITTED',
    payload: 'Task ID: t-504. Priority: HIGH. Assigned Actor: Swarm Unit C. Status changed from ACTIVE to COMPLETE. Verify sub-surface mesh transceiver airgap bounds.'
  },
  {
    height: 10480,
    txId: 'tx-f0e9d8c7',
    timestamp: '2026-07-20T10:15:00Z',
    actor: 'Hazard Monitoring Subsystem',
    primitive: 'PRIM_SIGNAL',
    preHash: '1a2b3c4d5e6f7a8b',
    postHash: '9a8d7c6b5a4f3e2d',
    status: 'COMMITTED',
    payload: 'Signal: Sensor-S202. Band: 868.1 MHz. Strength: -68 dBm. Payload: Sub-surface structural load telemetry packet. Handshake verified.'
  },
  {
    height: 10479,
    txId: 'tx-a1b2c3d4',
    timestamp: '2026-07-20T09:40:22Z',
    actor: 'Autonomic Healing daemon',
    primitive: 'PRIM_SANDBOX_ENV',
    preHash: 'c7d8e9fa0b1c2d3e',
    postHash: '1a2b3c4d5e6f7a8b',
    status: 'QUARANTINED',
    payload: 'Sandbox container sb-90. Thread hit timing deadline of 50ms (exhausted quota). Thread terminated forcefully. All mutations rolled back.'
  }
];

export default function MemoryBrowser() {
  const [activeTab, setActiveTab] = useState<'episodic' | 'semantic' | 'procedural'>('episodic');
  const [episodicLogs, setEpisodicLogs] = useState<EpisodicEntry[]>(INITIAL_EPISODIC);
  const [selectedTx, setSelectedTx] = useState<EpisodicEntry | null>(INITIAL_EPISODIC[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [semanticCategory, setSemanticCategory] = useState<'all' | 'core' | 'pattern'>('all');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<string | null>(null);

  React.useEffect(() => {
    const fetchKernelEventsForMemory = async () => {
      try {
        const res = await fetch('/api/kernel/events/recent');
        if (res.ok) {
          const rawEvents = await res.json();
          if (Array.isArray(rawEvents) && rawEvents.length > 0) {
            const mapped: EpisodicEntry[] = rawEvents.map((kEv: any, idx: number) => ({
              height: 10500 - idx,
              txId: kEv.id ? kEv.id.substring(0, 11) : `tx-${idx}`,
              timestamp: kEv.timestamp || new Date().toISOString(),
              actor: kEv.actorPersonId || 'Kernel Engine',
              primitive: kEv.targetEntityType ? `PRIM_${kEv.targetEntityType.toUpperCase()}` : 'PRIM_EVENT',
              preHash: '8f9b2c11a0de93c4',
              postHash: 'fa2093cb4a01dfd2',
              status: 'COMMITTED',
              payload: `[${kEv.eventType}] Target: ${kEv.targetEntityId}. Payload: ${JSON.stringify(kEv.payload || {})}`
            }));
            setEpisodicLogs(mapped);
            setSelectedTx(mapped[0]);
          }
        }
      } catch (err) {
        console.error('Failed to fetch kernel events in MemoryBrowser', err);
      }
    };
    fetchKernelEventsForMemory();
  }, []);

  // Filter semantic volumes
  const filteredSemantic = useMemo(() => {
    return ALL_51_VOLUMES.filter(v => {
      const matchCat = semanticCategory === 'all' || v.category === semanticCategory;
      const matchSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          v.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          v.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          v.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });
  }, [searchQuery, semanticCategory]);

  // Filter episodic entries
  const filteredEpisodic = useMemo(() => {
    return episodicLogs.filter(log => {
      return log.actor.toLowerCase().includes(searchQuery.toLowerCase()) ||
             log.primitive.toLowerCase().includes(searchQuery.toLowerCase()) ||
             log.txId.toLowerCase().includes(searchQuery.toLowerCase()) ||
             log.payload.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [episodicLogs, searchQuery]);

  // Generate a mock episodic log (simulates continuous state updates)
  const handleTriggerMockTransaction = () => {
    const primitives = ['PRIM_MUTATION', 'PRIM_ACTOR', 'PRIM_CONTRACT', 'PRIM_RESOURCE', 'PRIM_LEDGER_ENTRY', 'PRIM_TASK'];
    const selectedPrim = primitives[Math.floor(Math.random() * primitives.length)];
    const height = episodicLogs[0].height + 1;
    const randId = Math.floor(Math.random() * 0xffffffff).toString(16);
    const txId = `tx-${randId}`;
    
    let payload = '';
    let actor = 'System Swarm Engine';
    if (selectedPrim === 'PRIM_LEDGER_ENTRY') {
      payload = 'Debit: Account A500 (Energy Reserves) - $1,200. Credit: Account B100 (Autonomous Mining Dev) - $1,200. Balanced Sum = $0.';
      actor = 'Sovereign Treasury Coordinator';
    } else if (selectedPrim === 'PRIM_TASK') {
      payload = 'Task ID: t-809. Priority: CRITICAL. Re-assigned to Swarm Unit A. Dependency resolved successfully.';
    } else if (selectedPrim === 'PRIM_CONTRACT') {
      payload = 'WASM bytecode deployed. Contract verification limits passed. Boundary checks compiled at 12us.';
    } else {
      payload = `Universal instruction set parsed. Pre-state verified, applying discrete mutation to primitive reference ID: ${randId}.`;
    }

    const preHash = episodicLogs[0].postHash;
    const postHash = Math.floor(Math.random() * 0xffffffffffff).toString(16).padEnd(16, '0');

    const newLog: EpisodicEntry = {
      height,
      txId,
      timestamp: new Date().toISOString(),
      actor,
      primitive: selectedPrim,
      preHash,
      postHash,
      status: 'COMMITTED',
      payload
    };

    setEpisodicLogs(prev => [newLog, ...prev]);
    setSelectedTx(newLog);
  };

  // Perform continuous background checksum verify
  const handleVerifyIntegrity = () => {
    setIsVerifying(true);
    setVerificationResult(null);
    setTimeout(() => {
      setIsVerifying(false);
      // Verify hashes chain
      let intact = true;
      for (let i = 0; i < episodicLogs.length - 1; i++) {
        if (episodicLogs[i].preHash !== episodicLogs[i+1].postHash) {
          intact = false;
        }
      }
      if (intact) {
        setVerificationResult('SUCCESS: All episodic transactions form a complete, un-tampered cryptographically sealed DAG chain.');
      } else {
        setVerificationResult('ERROR: Blockchain discontinuity detected. Reverting memory registers to snapshot at height 10479.');
      }
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-xl font-sans font-black uppercase text-white tracking-wider flex items-center gap-2">
            <Database className="w-5 h-5 text-amber-500" />
            Memory Substrate (M3)
          </h1>
          <p className="text-xs text-slate-400 font-mono uppercase mt-1 tracking-widest">
            Episodic, Semantic, & Procedural Storage Enclaves
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button
            onClick={() => { setActiveTab('episodic'); setSearchQuery(''); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
              activeTab === 'episodic'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Episodic Store
          </button>
          <button
            onClick={() => { setActiveTab('semantic'); setSearchQuery(''); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
              activeTab === 'semantic'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Semantic Store
          </button>
          <button
            onClick={() => { setActiveTab('procedural'); setSearchQuery(''); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
              activeTab === 'procedural'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Procedural Store
          </button>
        </div>
      </div>

      {/* SEARCH AND SIMULATORS RAIL */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row md:items-center gap-4 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder={
              activeTab === 'episodic' 
                ? "Search transactions, actors, payloads..." 
                : activeTab === 'semantic' 
                ? "Search manuals, tags, pattern indices..."
                : "Search system invariants..."
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-400 focus:outline-hidden focus:border-amber-500 transition-colors"
          />
        </div>

        {activeTab === 'episodic' && (
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handleTriggerMockTransaction}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-bold text-white uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
            >
              <Cpu className="w-3.5 h-3.5 text-amber-500" />
              Simulate Mutation
            </button>
            <button
              onClick={handleVerifyIntegrity}
              disabled={isVerifying}
              className="px-3 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
            >
              {isVerifying ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5" />
              )}
              Verify Integrity
            </button>
          </div>
        )}

        {activeTab === 'semantic' && (
          <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
            {(['all', 'core', 'pattern'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSemanticCategory(cat)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                  semanticCategory === cat
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {activeTab === 'procedural' && (
          <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400">
            <Lock className="w-3.5 h-3.5" />
            <span>ENFORCEMENT: STRICT INVARIANT IMMUTABILITY ENABLED</span>
          </div>
        )}
      </div>

      {/* VERIFICATION FEEDBACK PANEL */}
      {verificationResult && (
        <div className={`p-4 rounded-xl text-xs font-mono border flex items-center gap-3 animate-fade-in ${
          verificationResult.includes('SUCCESS') 
            ? 'bg-emerald-950/40 border-emerald-800 text-emerald-400' 
            : 'bg-rose-950/40 border-rose-800 text-rose-400'
        }`}>
          {verificationResult.includes('SUCCESS') ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          )}
          <p>{verificationResult}</p>
          <button onClick={() => setVerificationResult(null)} className="ml-auto underline uppercase font-bold text-[10px]">
            Dismiss
          </button>
        </div>
      )}

      {/* TAB CONTENT: EPISODIC STORE */}
      {activeTab === 'episodic' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Transaction Ledger Table */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
            <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                Sequential State Ledger
              </span>
              <span className="text-[10px] font-mono text-amber-500">
                HEIGHT: {episodicLogs[0]?.height || '0'}
              </span>
            </div>

            <div className="divide-y divide-slate-800 max-h-[500px] overflow-y-auto">
              {filteredEpisodic.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-xs font-mono">
                  Zero ledger records match the query.
                </div>
              ) : (
                filteredEpisodic.map((log) => {
                  const isSel = selectedTx?.txId === log.txId;
                  return (
                    <button
                      key={log.txId}
                      onClick={() => setSelectedTx(log)}
                      className={`w-full text-left p-4 hover:bg-slate-800/40 transition-colors flex items-start gap-3 relative cursor-pointer ${
                        isSel ? 'bg-slate-800/60' : ''
                      }`}
                    >
                      {isSel && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500" />
                      )}
                      
                      <div className="p-1.5 bg-slate-950 rounded-lg border border-slate-800 text-slate-400">
                        <Terminal className="w-3.5 h-3.5 text-amber-400" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10.5px] font-bold text-slate-200">
                            H: {log.height} • {log.txId}
                          </span>
                          <LifecycleBadge state={log.status === 'COMMITTED' ? 'active' : log.status === 'QUARANTINED' ? 'terminal' : 'declared'} size="sm" />
                        </div>

                        <div className="flex items-center gap-1.5 text-[9.5px] font-mono text-amber-400 uppercase mt-1">
                          <span>{log.primitive}</span>
                          <span className="text-slate-600">•</span>
                          <span className="truncate text-slate-400">{log.actor}</span>
                        </div>

                        <p className="text-[11px] text-slate-350 line-clamp-1 mt-1.5">
                          {log.payload}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Cryptographic Proof Details */}
          <div className="lg:col-span-5 space-y-4">
            {selectedTx ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                  <Key className="w-4 h-4 text-amber-500" />
                  <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    Cryptographic Proof & State
                  </h3>
                </div>

                <div className="space-y-3 font-mono text-xs text-slate-300">
                  <div>
                    <span className="text-slate-500 block text-[9.5px] uppercase font-bold">Ledger Height:</span>
                    <span className="text-amber-400 font-bold">{selectedTx.height}</span>
                  </div>

                  <div>
                    <span className="text-slate-500 block text-[9.5px] uppercase font-bold">Transaction Reference:</span>
                    <span className="text-slate-200 select-all">{selectedTx.txId}</span>
                  </div>

                  <div>
                    <span className="text-slate-500 block text-[9.5px] uppercase font-bold">UTC Timestamp:</span>
                    <span className="text-slate-200">{selectedTx.timestamp}</span>
                  </div>

                  <div>
                    <span className="text-slate-500 block text-[9.5px] uppercase font-bold">Originating Actor:</span>
                    <span className="text-slate-200">{selectedTx.actor}</span>
                  </div>

                  <div>
                    <span className="text-slate-500 block text-[9.5px] uppercase font-bold">Core State-Alteration Primitive:</span>
                    <span className="text-amber-500 font-bold">{selectedTx.primitive}</span>
                  </div>

                  <div className="pt-2">
                    <span className="text-slate-500 block text-[9.5px] uppercase font-bold">Pre-State SHA-256 Hash:</span>
                    <span className="text-slate-400 block text-[10px] bg-slate-950 p-1.5 rounded border border-slate-800 select-all font-mono">
                      {selectedTx.preHash}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-500 block text-[9.5px] uppercase font-bold">Post-State SHA-256 Hash:</span>
                    <span className="text-slate-400 block text-[10px] bg-slate-950 p-1.5 rounded border border-slate-800 select-all font-mono">
                      {selectedTx.postHash}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-slate-800">
                    <span className="text-slate-500 block text-[9.5px] uppercase font-bold">State Mutation Payload:</span>
                    <div className="mt-1.5 p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-300 text-[11px] leading-relaxed">
                      {selectedTx.payload}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 justify-end text-[9.5px] text-emerald-400 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>L1 SIG BLOCK VERIFIED</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500 text-xs font-mono bg-slate-900 border border-slate-800 rounded-2xl">
                Select a transaction ledger item to inspect its state-change verification proof.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: SEMANTIC STORE */}
      {activeTab === 'semantic' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* List of Volumes */}
          <div className="md:col-span-1 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col h-[550px] overflow-hidden">
            <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                Semantic Index
              </span>
              <span className="text-[10px] font-mono text-slate-500 font-bold">
                VOLUMES: {filteredSemantic.length}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-slate-800">
              {filteredSemantic.map((vol) => (
                <button
                  key={vol.id}
                  onClick={() => setSearchQuery(vol.id)}
                  className="w-full text-left p-3.5 hover:bg-slate-800/40 transition-colors block group cursor-pointer"
                >
                  <div className="flex items-center gap-2 justify-between">
                    <span className="text-[10.5px] font-mono font-bold text-slate-200 uppercase tracking-tight group-hover:text-amber-400 transition-colors">
                      {vol.id.toUpperCase().replace('VOL-', 'Volume ')}
                    </span>
                    <span className="text-[8.5px] font-mono font-bold px-1.5 bg-slate-950 rounded border border-slate-800 uppercase text-slate-400">
                      {vol.category}
                    </span>
                  </div>
                  <h4 className="text-[12px] font-sans font-medium text-slate-350 truncate mt-1">
                    {vol.subtitle || vol.title}
                  </h4>
                  <p className="text-[10.5px] text-slate-500 line-clamp-1 mt-1 font-sans">
                    {vol.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Active Semantic Vector Enclave */}
          <div className="md:col-span-2 space-y-4">
            {filteredSemantic.length === 1 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-lg">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-slate-950 rounded border border-slate-800 uppercase text-amber-500">
                      {filteredSemantic[0].id.toUpperCase().replace('VOL-', 'Volume ')}
                    </span>
                    <h2 className="text-base font-sans font-black text-white uppercase tracking-tight mt-2">
                      {filteredSemantic[0].title}
                    </h2>
                    <p className="text-xs text-slate-400 font-sans mt-0.5">
                      {filteredSemantic[0].subtitle}
                    </p>
                  </div>
                  <div className="p-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-400">
                    <FileText className="w-5 h-5 text-amber-500" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono text-slate-300">
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                    <span className="text-slate-500 block text-[9px] uppercase font-bold">Semantic Metadata:</span>
                    <ul className="mt-2 space-y-1.5 text-[10.5px]">
                      <li><strong className="text-slate-400">Status:</strong> <span className="text-emerald-400 font-bold uppercase">{filteredSemantic[0].status || 'active'}</span></li>
                      <li><strong className="text-slate-400">Schema Version:</strong> {filteredSemantic[0].semver || 'v1.0.0'}</li>
                      <li><strong className="text-slate-400">Author Block:</strong> {filteredSemantic[0].author || 'Meta-Architect'}</li>
                      <li><strong className="text-slate-400">Target Layer:</strong> Foundation L{filteredSemantic[0].sourceTier || 1}</li>
                    </ul>
                  </div>

                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                    <span className="text-slate-500 block text-[9px] uppercase font-bold">Semantic Search Coordinates:</span>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-[10px] text-slate-400 pb-1 border-b border-slate-800/50">
                        <span>Embedding Key:</span>
                        <span className="text-amber-500">32-Dim Vector</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {Array.from({ length: 8 }).map((_, i) => {
                          const val = (Math.sin(i * 1.5) * 0.9).toFixed(4);
                          return (
                            <span key={i} className="text-[9.5px] font-mono px-1 py-0.2 bg-slate-900 border border-slate-800 text-slate-400 rounded">
                              {val}
                            </span>
                          );
                        })}
                        <span className="text-[9.5px] text-slate-600 font-bold">...</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-sans space-y-3">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800/80 pb-1">
                    Abstract Knowledge Content
                  </h4>
                  <div className="text-xs text-slate-300 leading-relaxed overflow-y-auto max-h-[160px] pr-2 scrollbar-thin">
                    <p className="whitespace-pre-wrap">{filteredSemantic[0].content || filteredSemantic[0].description}</p>
                  </div>
                </div>

                {/* Cross References */}
                {filteredSemantic[0].crossReferences && filteredSemantic[0].crossReferences.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-slate-500 block text-[9.5px] font-mono uppercase font-bold">Semantic Link References:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {filteredSemantic[0].crossReferences.map((ref, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSearchQuery(ref)}
                          className="px-2 py-1 bg-slate-950 border border-slate-800 rounded-lg text-[10px] font-mono text-slate-400 hover:text-amber-400 hover:border-amber-500 transition-colors cursor-pointer"
                        >
                          {ref.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center shadow-lg h-[400px] flex flex-col justify-center items-center">
                <Layers className="w-12 h-12 text-slate-600 mb-3 animate-pulse" />
                <h3 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                  Select a single Knowledge Volume
                </h3>
                <p className="text-[11px] text-slate-500 font-mono mt-1 max-w-sm">
                  Click on an index item from the left Semantic Index, or use the search bar to isolate a volume and view its complete vector space mapping coordinates.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: PROCEDURAL STORE */}
      {activeTab === 'procedural' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Immutable Invariants */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Active Systemic Invariants
              </h3>
            </div>

            <div className="space-y-3">
              {[
                { id: 'AR1', name: 'SCHEMA INVARIABILITY', check: '100% compliant', status: 'ACTIVE', desc: 'Sovereign parameters of the 16 universal primitives are locked.' },
                { id: 'AR2', name: 'ADAPTER ISOLATION', check: 'Complete isolation', status: 'ACTIVE', desc: 'Requires full intermediate mapping; direct domain memory writes block.' },
                { id: 'AR3', name: 'TRANSACTION ISOLATION', check: 'No cross-pollution', status: 'ACTIVE', desc: 'Each transaction runs strictly inside a virtual container sandbox.' },
                { id: 'AR4', name: 'SINGLE-WRITER LIMIT', check: 'Sequential serial lock', status: 'ACTIVE', desc: 'Only one serial pipeline may commit mutations to storage registers.' },
                { id: 'AR5', name: 'COMPLIANCE ENVELOPE', check: 'Policy stamps present', status: 'ACTIVE', desc: 'Transactions must bear a validated multi-sig L4 compliance signature.' },
              ].map((inv) => (
                <div key={inv.id} className="p-3 bg-slate-950 border border-slate-850 rounded-xl flex items-start gap-3">
                  <div className="p-1 bg-slate-900 rounded-md text-emerald-400 border border-slate-800 shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-slate-400">{inv.id}</span>
                      <h4 className="text-xs font-sans font-bold text-slate-200">{inv.name}</h4>
                    </div>
                    <p className="text-[10.5px] text-slate-400 mt-1 font-sans">{inv.desc}</p>
                    <div className="flex items-center gap-1.5 mt-2">
                      <span className="text-[8.5px] font-mono px-1 bg-slate-900 border border-slate-800 text-emerald-400 font-bold uppercase rounded">
                        {inv.check}
                      </span>
                      <span className="text-[8.5px] font-mono px-1 bg-emerald-950/40 text-emerald-400 font-bold uppercase rounded border border-emerald-900">
                        {inv.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sandbox Quotas and Watchdog Constraints */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
              <Cpu className="w-4 h-4 text-amber-500" />
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Sandbox Quotas & Compiler Limits
              </h3>
            </div>

            <div className="space-y-4 font-mono text-xs text-slate-300">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold text-slate-200 border-b border-slate-850 pb-1.5">
                  Sandbox Quota Profile (PRIM_SANDBOX)
                </h4>
                <ul className="space-y-2 text-[10.5px]">
                  <li className="flex justify-between">
                    <span className="text-slate-500">MAX CPU THREAD LIFE:</span>
                    <span className="text-slate-200 font-bold">50.0 milliseconds</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-slate-500">MAX MEMORY ALLOCATION:</span>
                    <span className="text-slate-200 font-bold">64.0 Megabytes</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-slate-500">ISOLATED CONTAINER PORT RAILS:</span>
                    <span className="text-slate-200 font-bold">[3001, 3002] (Read-Only)</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-slate-500">BYTECODE RUNTIME ENGINE:</span>
                    <span className="text-slate-200 font-bold">WASM V1 Core Interpreter</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold text-slate-200 border-b border-slate-850 pb-1.5">
                  Autonomic Watchdog Rules
                </h4>
                <ul className="space-y-2 text-[10.5px]">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>Watchdog continuously monitors VM loops. If thread exceeds 50ms, a hardware interrupt is triggered instantly.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>Memory allocations matching the corrupt footprint are instantly locked and routed to the quarantine store.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>Reverts localized transaction stack back to checkpoint of last valid ledger sequence height height.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
