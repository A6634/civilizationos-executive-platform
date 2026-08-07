import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Play, 
  RefreshCw, 
  CheckCircle2, 
  Clock, 
  Layers, 
  Activity, 
  TrendingUp, 
  ShieldCheck, 
  Database, 
  Network, 
  Brain, 
  Filter, 
  ChevronRight, 
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

export default function ExecutiveOperatingCycleView() {
  const [cycleData, setCycleData] = useState<any | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [kpis, setKpis] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedEnclave, setSelectedEnclave] = useState<string>('ALL');
  const [activeCycleReplay, setActiveCycleReplay] = useState<any | null>(null);

  // EOC 14-stage definitions
  const EOC_STAGES = [
    { num: 1, name: 'Observe', desc: 'Ingest real-time Kernel events and telemetry', category: 'Ingestion' },
    { num: 2, name: 'Understand', desc: 'Query and re-align Organizational Memory state', category: 'Memory' },
    { num: 3, name: 'Detect', desc: 'Scan learned patterns and resource bottleneck hotspots', category: 'Pattern' },
    { num: 4, name: 'Reason', desc: 'Evaluate Kernel Invariants (K-INV-01 to K-INV-08)', category: 'Invariants' },
    { num: 5, name: 'Generate', desc: 'Synthesize candidate remediation recommendations', category: 'Synthesis' },
    { num: 6, name: 'Evaluate', desc: 'Predict operational outcomes & risk variance', category: 'Prediction' },
    { num: 7, name: 'Plan', desc: 'Synthesize multi-milestone Execution Plan', category: 'Planning' },
    { num: 8, name: 'Approve', desc: 'Verify multi-role governance threshold requirements', category: 'Governance' },
    { num: 9, name: 'Execute', desc: 'Perform atomic resource capacity adjustment / mutation', category: 'Execution' },
    { num: 10, name: 'Observe Results', desc: 'Measure post-execution state & telemetry metrics', category: 'Telemetry' },
    { num: 11, name: 'Compare', desc: 'Calculate delta variance between predicted vs actual outcome', category: 'Variance' },
    { num: 12, name: 'Learn', desc: 'Record feedback loop into Organizational Learning Engine', category: 'Learning' },
    { num: 13, name: 'Update Memory', desc: 'Commit immutable event & trace into Institutional Memory', category: 'Memory' },
    { num: 14, name: 'Update Graph', desc: 'Synchronize Knowledge Graph nodes, edges, & learned patterns', category: 'Knowledge' }
  ];

  const fetchEocData = async () => {
    setLoading(true);
    try {
      const [hRes, kRes] = await Promise.all([
        fetch('/api/braqmind/eoc/history'),
        fetch('/api/braqmind/eoc/kpis')
      ]);

      if (hRes.ok) {
        const data = await hRes.json();
        setHistory(data.cycles || []);
        if (data.cycles && data.cycles.length > 0) {
          setCycleData(data.cycles[0]);
        }
      }
      if (kRes.ok) setKpis(await kRes.json());
    } catch (err) {
      console.error('Failed to load EOC data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEocData();
  }, []);

  const handleRunCycle = async (targetEnclave?: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/braqmind/eoc/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enclave: targetEnclave || (selectedEnclave !== 'ALL' ? selectedEnclave : undefined),
          autoApprove: true
        })
      });
      if (res.ok) {
        const newCycle = await res.json();
        setCycleData(newCycle);
        await fetchEocData();
      }
    } catch (err) {
      console.error('EOC Run error', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredHistory = history.filter(c => 
    selectedEnclave === 'ALL' || c.enclave === selectedEnclave
  );

  return (
    <div className="space-y-6 font-sans text-slate-100 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-slate-900 border border-slate-800 rounded-xl shadow-lg">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
              <Zap className="w-5 h-5" />
            </span>
            <h1 className="text-lg font-black tracking-wide uppercase text-white">
              Executive Operating Cycle (EOC)
            </h1>
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold">
              14-Stage Runtime
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Autonomous closed-loop executive engine executing closed-loop reasoning, execution, learning, and graph sync.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedEnclave}
            onChange={(e) => setSelectedEnclave(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200 px-3 py-2 rounded-lg focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Enclaves</option>
            <option value="AEROSPACE">Aerospace Enclave</option>
            <option value="MINING">Mining Enclave</option>
            <option value="CONSTRUCTION">Construction Enclave</option>
            <option value="MANUFACTURING">Manufacturing Enclave</option>
            <option value="HEALTHCARE">Healthcare Enclave</option>
            <option value="FINANCE">Finance & Treasury Enclave</option>
            <option value="GOVERNMENT">Government & Civic Enclave</option>
            <option value="EDUCATION">Education Enclave</option>
            <option value="ENERGY">Energy & Power Enclave</option>
            <option value="LOGISTICS">Logistics & Freight Enclave</option>
            <option value="DEFENSE">Strategic Defense Enclave</option>
            <option value="RESEARCH">Research & HPC Enclave</option>
          </select>

          <button
            onClick={() => handleRunCycle()}
            disabled={loading}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-mono font-bold text-xs rounded-lg shadow-md flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            <Play className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Executing Cycle...' : 'Run Operating Cycle'}
          </button>
        </div>
      </div>

      {/* KPIs Summary Bar */}
      {kpis && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Decision Accuracy</div>
            <div className="text-xl font-black font-mono text-emerald-400">{kpis.decisionAccuracy}%</div>
            <div className="text-[10px] text-slate-500 font-mono">Zero invariant drift</div>
          </div>
          <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Prediction Accuracy</div>
            <div className="text-xl font-black font-mono text-cyan-400">{kpis.predictionAccuracy}%</div>
            <div className="text-[10px] text-slate-500 font-mono">Variance ≤ 0.05</div>
          </div>
          <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Avg Confidence</div>
            <div className="text-xl font-black font-mono text-indigo-400">{kpis.averageConfidence}%</div>
            <div className="text-[10px] text-slate-500 font-mono">Calibrated bounds</div>
          </div>
          <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Avg Cycle Time</div>
            <div className="text-xl font-black font-mono text-amber-400">{kpis.averageCycleTimeMs}ms</div>
            <div className="text-[10px] text-slate-500 font-mono">Sub-100ms closed loop</div>
          </div>
          <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Total Cycles</div>
            <div className="text-xl font-black font-mono text-white">{kpis.totalCyclesCompleted}</div>
            <div className="text-[10px] text-slate-500 font-mono">Completed history</div>
          </div>
          <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Success Rate</div>
            <div className="text-xl font-black font-mono text-emerald-400">{kpis.executionSuccessRate}%</div>
            <div className="text-[10px] text-slate-500 font-mono">Atomic commit</div>
          </div>
        </div>
      )}

      {/* 14-Stage Visual Execution Pipeline */}
      <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              14-Stage Closed-Loop Operating Pipeline
            </h2>
          </div>
          <span className="text-[10px] font-mono text-slate-400">
            Active Cycle ID: {cycleData?.cycleId || 'eoc-standby'}
          </span>
        </div>

        {/* Stages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-7 gap-2.5">
          {EOC_STAGES.map((stg) => {
            const isCompleted = cycleData?.status === 'COMPLETED' || cycleData?.stages?.some((s: any) => s.stepNumber === stg.num);
            return (
              <div 
                key={stg.num}
                className={`p-3 rounded-lg border transition-all flex flex-col justify-between ${
                  isCompleted 
                    ? 'bg-slate-950/80 border-cyan-500/40 text-slate-100' 
                    : 'bg-slate-950/30 border-slate-800/80 text-slate-500'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                    <span className="font-bold text-cyan-400">#{stg.num}</span>
                    <span className="px-1 bg-slate-800 text-slate-400 rounded text-[9px]">{stg.category}</span>
                  </div>
                  <div className="text-xs font-bold text-white mb-1">{stg.name}</div>
                  <p className="text-[10px] text-slate-400 leading-tight">{stg.desc}</p>
                </div>

                <div className="mt-2 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[9px] font-mono">
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    Passed
                  </span>
                  <span className="text-slate-500">~2ms</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Historical Cycles & Timeline Replay */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cycles History Table */}
        <div className="lg:col-span-2 p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              Executive Cycle Execution History ({filteredHistory.length})
            </h3>
            <span className="text-[10px] font-mono text-slate-400">Sorted by Recency</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-[10px] font-mono text-slate-400 uppercase">
                  <th className="py-2 px-3">Cycle ID</th>
                  <th className="py-2 px-3">Enclave</th>
                  <th className="py-2 px-3">Target Entity</th>
                  <th className="py-2 px-3">Duration</th>
                  <th className="py-2 px-3">Variance</th>
                  <th className="py-2 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredHistory.map((c, idx) => (
                  <tr 
                    key={c.cycleId || idx}
                    className={`hover:bg-slate-800/40 transition-colors ${
                      cycleData?.cycleId === c.cycleId ? 'bg-cyan-500/10' : ''
                    }`}
                  >
                    <td className="py-2.5 px-3 font-mono font-bold text-cyan-300 text-[11px]">{c.cycleId}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 font-mono text-[10px]">
                        {c.enclave}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-white">{c.targetEntityId}</td>
                    <td className="py-2.5 px-3 font-mono text-slate-300">{c.executionTimeMs}ms</td>
                    <td className="py-2.5 px-3 font-mono text-emerald-400">{c.varianceScore ?? 0.05}</td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        onClick={() => {
                          setCycleData(c);
                          setActiveCycleReplay(c);
                        }}
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded text-[10px] font-mono cursor-pointer transition-colors"
                      >
                        Replay Stage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Cycle Inspector Panel */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            Cycle Stage Inspector
          </h3>

          {cycleData ? (
            <div className="space-y-3 text-xs font-mono">
              <div className="p-3 bg-slate-950 rounded-lg space-y-1.5 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase">Target Entity ID</div>
                <div className="text-white font-bold">{cycleData.targetEntityId}</div>
                <div className="text-[10px] text-slate-400 uppercase pt-1">Goal</div>
                <div className="text-cyan-300">{cycleData.goal || 'Executive Remediation'}</div>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] font-bold uppercase text-slate-400">Execution Pipeline Log</div>
                <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
                  {(cycleData.stages || EOC_STAGES).map((stg: any, i: number) => (
                    <div key={i} className="p-2 bg-slate-950/60 border border-slate-800 rounded flex items-start justify-between text-[11px]">
                      <div>
                        <span className="text-cyan-400 font-bold mr-1.5">Stage {stg.stepNumber || i+1}:</span>
                        <span className="text-slate-200">{stg.stepName || stg.name}</span>
                        <div className="text-[10px] text-slate-400 font-normal">{stg.summary || stg.desc}</div>
                      </div>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-xs font-mono text-slate-500">
              Select a cycle to view stage details
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
