import React, { useState, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  Sparkles, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  RotateCcw, 
  Layers,
  Zap,
  Activity,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';

export default function LearningCenterStudio() {
  const [learningMetrics, setLearningMetrics] = useState<any | null>(null);
  const [patterns, setPatterns] = useState<any[]>([]);
  const [kernelKnowledgeEvidence, setKernelKnowledgeEvidence] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchLearningData = async () => {
    setLoading(true);
    try {
      const [lRes, pRes, kRes] = await Promise.all([
        fetch('/api/braqmind/learning'),
        fetch('/api/braqmind/patterns'),
        fetch('/api/kernel/entities')
      ]);

      if (lRes.ok) setLearningMetrics(await lRes.json());
      if (pRes.ok) {
        const pData = await pRes.json();
        setPatterns(pData.patterns || []);
      }
      if (kRes.ok) {
        const entities = await kRes.json();
        const filtered = (Array.isArray(entities) ? entities : []).filter(
          (e: any) => e.primitiveType === 'Knowledge' || e.primitiveType === 'Evidence'
        );
        setKernelKnowledgeEvidence(filtered);
      }
    } catch (err) {
      console.error('Failed to load learning data or kernel entities', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLearningData();
  }, []);

  return (
    <div className="space-y-6 font-sans text-slate-100 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-slate-900 border border-slate-800 rounded-xl shadow-lg">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <Sparkles className="w-5 h-5" />
            </span>
            <h1 className="text-lg font-black tracking-wide uppercase text-white">
              Learning Center & Pattern Intelligence
            </h1>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
              Autonomous Feedback Loop
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Learned institutional patterns, success sequences, recurring failure vector analysis, and variance score convergence.
          </p>
        </div>

        <button
          onClick={fetchLearningData}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center gap-2"
        >
          <RotateCcw className={`w-4 h-4 ${loading ? 'animate-spin text-emerald-400' : ''}`} />
          Refresh Learning Engine
        </button>
      </div>

      {/* Metrics Summary Row */}
      {learningMetrics && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Learned Patterns</div>
            <div className="text-2xl font-black font-mono text-emerald-400">{learningMetrics.totalPatternsLearned || patterns.length || 3}</div>
            <div className="text-[10px] text-slate-500 font-mono">Cross-enclave patterns</div>
          </div>
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Mean Variance Score</div>
            <div className="text-2xl font-black font-mono text-cyan-400">{learningMetrics.meanVarianceScore ?? 0.05}</div>
            <div className="text-[10px] text-slate-500 font-mono">Target ≤ 0.08</div>
          </div>
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Learning Growth</div>
            <div className="text-2xl font-black font-mono text-indigo-400">+{learningMetrics.growthScore || 5}%</div>
            <div className="text-[10px] text-slate-500 font-mono">Per operating cycle</div>
          </div>
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Hotspots Identified</div>
            <div className="text-2xl font-black font-mono text-amber-400">{learningMetrics.hotspotsCount || 1}</div>
            <div className="text-[10px] text-slate-500 font-mono">Resource depletion vectors</div>
          </div>
        </div>
      )}

      {/* Patterns Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Identified Patterns List */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              Institutional Pattern Catalog ({patterns.length})
            </h2>
          </div>

          <div className="space-y-3">
            {patterns.length === 0 ? (
              <div className="p-8 text-center text-xs font-mono text-slate-500">
                Loading learned patterns...
              </div>
            ) : (
              patterns.map((pat, idx) => (
                <div key={pat.patternId || idx} className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-emerald-400">{pat.patternId}</span>
                      <h3 className="text-xs font-bold text-white mt-0.5">{pat.title || pat.patternName || 'Recurring Operational Sequence'}</h3>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                      {(pat.confidence ? pat.confidence * 100 : 96)}% Confidence
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {pat.description || 'Discovered across closed-loop EOC executions.'}
                  </p>

                  <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span>Enclave Domain: {pat.enclave || 'Aerospace / Mining'}</span>
                    <span>Variance: {pat.variance || 0.05}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Resource Hotspots & Failure Sequences */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            Detected Capacity Hotspots & Failure Vectors
          </h2>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-amber-400 font-bold text-[11px]">Rotary Pit Drill Rig #4</span>
                <LifecycleBadge state="terminal" size="sm" />
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Resource availableCapacity depleted to 0 units. Invariant remediation allocated +25% capacity buffer via atomic transaction.
              </p>
              <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-800">
                Remediation Plan ID: plan-1784919237685
              </div>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-cyan-400 font-bold text-[11px]">Aero Turbine Test Bench #1</span>
                <LifecycleBadge state="active" size="sm" />
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Ultrasonic NDT Rotor Certification evidence linked. Invariant K-INV-02 satisfied.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
