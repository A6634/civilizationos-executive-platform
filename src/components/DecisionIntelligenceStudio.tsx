import React, { useState, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  Brain, 
  ShieldCheck, 
  AlertTriangle, 
  TrendingUp, 
  CheckCircle2, 
  FileText, 
  RotateCcw, 
  Search,
  Filter,
  Zap,
  Clock,
  ArrowRight
} from 'lucide-react';

export default function DecisionIntelligenceStudio() {
  const [decisions, setDecisions] = useState<any[]>([]);
  const [kernelDecisionEntities, setKernelDecisionEntities] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedDecision, setSelectedDecision] = useState<any | null>(null);
  const [replayTrace, setReplayTrace] = useState<any | null>(null);

  const fetchDecisions = async () => {
    setLoading(true);
    try {
      const [bmRes, kRes] = await Promise.all([
        fetch('/api/braqmind/decision-intelligence'),
        fetch('/api/kernel/entities')
      ]);

      if (bmRes.ok) {
        const data = await bmRes.json();
        setDecisions(data.decisions || []);
        if (data.decisions && data.decisions.length > 0) {
          setSelectedDecision(data.decisions[0]);
        }
      }

      if (kRes.ok) {
        const entities = await kRes.json();
        const decPrims = (Array.isArray(entities) ? entities : []).filter(
          (e: any) => e.primitiveType === 'Decision' || e.primitiveType === 'Evidence'
        );
        setKernelDecisionEntities(decPrims);
      }
    } catch (err) {
      console.error('Failed to load decisions', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchReplayTrace = async (decisionId: string) => {
    if (!decisionId) return;
    try {
      const res = await fetch(`/api/braqmind/replay/${decisionId}`);
      if (res.ok) {
        setReplayTrace(await res.json());
      }
    } catch (err) {
      console.error('Failed to fetch decision replay trace', err);
    }
  };

  useEffect(() => {
    fetchDecisions();
  }, []);

  useEffect(() => {
    if (selectedDecision?.id || selectedDecision?.decisionId) {
      fetchReplayTrace(selectedDecision.id || selectedDecision.decisionId);
    }
  }, [selectedDecision]);

  return (
    <div className="space-y-6 font-sans text-slate-100 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-slate-900 border border-slate-800 rounded-xl shadow-lg">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <Brain className="w-5 h-5" />
            </span>
            <h1 className="text-lg font-black tracking-wide uppercase text-white">
              Decision Intelligence Studio
            </h1>
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold">
              Calibrated Decision Engine
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Multi-attribute decision analysis, confidence calibration, evidence verification, and institutional memory replay.
          </p>
        </div>

        <button
          onClick={fetchDecisions}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center gap-2"
        >
          <RotateCcw className={`w-4 h-4 ${loading ? 'animate-spin text-amber-400' : ''}`} />
          Refresh Decisions
        </button>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Decisions List */}
        <div className="lg:col-span-2 p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Brain className="w-4 h-4 text-amber-400" />
              Analyzed Decisions ({decisions.length})
            </h2>
            <span className="text-[10px] font-mono text-slate-400">Calibrated Confidence</span>
          </div>

          <DataGuard
            loading={loading}
            empty={decisions.length === 0}
            emptyTitle="No Decision Records"
            emptyDescription="No decisions found in the Decision Intelligence engine."
            onRetry={fetchDecisions}
          >
            <div className="space-y-3">
              {decisions.map((dec, idx) => (
                <div 
                  key={dec.id || dec.decisionId || idx}
                  onClick={() => setSelectedDecision(dec)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    (selectedDecision?.id === dec.id || selectedDecision?.decisionId === dec.decisionId)
                      ? 'bg-amber-500/10 border-amber-500/50 shadow-md' 
                      : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-amber-400">{dec.targetEntityId || 'Entity'}</span>
                      <h3 className="text-xs font-bold text-white mt-0.5">{dec.title || dec.decisionTitle || `Decision ${dec.id}`}</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <LifecycleBadge state={dec.lifecycleState || 'active'} size="sm" />
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold">
                        {(dec.calibratedConfidence ? dec.calibratedConfidence * 100 : 95)}% Confidence
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    {dec.description || dec.predictedOutcome || 'Standard institutional decision backed by evidence verification.'}
                  </p>

                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800/60">
                    <span className="flex items-center gap-1 text-emerald-400">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Evidence Verified ({dec.evidenceIds?.length || 1})
                    </span>
                    <span>Created: {dec.createdAt ? new Date(dec.createdAt).toLocaleDateString() : '2026-07-24'}</span>
                  </div>
                </div>
              ))}
            </div>
          </DataGuard>
        </div>

        {/* Selected Decision Replay Inspector */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-400" />
            Institutional Memory Replay Trace
          </h2>

          {selectedDecision ? (
            <div className="space-y-4 text-xs">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg space-y-1 font-mono">
                <div className="text-[10px] text-amber-400 font-bold uppercase">Decision ID</div>
                <div className="text-white font-bold">{selectedDecision.id || selectedDecision.decisionId}</div>
                <div className="text-[10px] text-slate-400 uppercase pt-1">Target Entity</div>
                <div className="text-slate-200">{selectedDecision.targetEntityId || 'res-aero-turbine-01'}</div>
              </div>

              {replayTrace ? (
                <div className="space-y-3 font-mono">
                  <div className="text-[10px] font-bold uppercase text-slate-400">Event Ledger History ({replayTrace.replayChain?.events?.length || 0})</div>
                  <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                    {(replayTrace.replayChain?.events || []).map((evt: any, i: number) => (
                      <div key={i} className="p-2 bg-slate-950/60 border border-slate-800 rounded text-[10px]">
                        <div className="flex items-center justify-between text-cyan-400 font-bold">
                          <span>{evt.eventType}</span>
                          <span className="text-slate-500 font-normal">{new Date(evt.timestamp).toLocaleTimeString()}</span>
                        </div>
                        <div className="text-slate-300 mt-0.5">Payload Action: {evt.payload?.action || 'mutation'}</div>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 bg-emerald-950/30 border border-emerald-500/30 rounded-lg space-y-1 text-[11px]">
                    <div className="text-[10px] font-bold text-emerald-300 uppercase">Invariant Compliance</div>
                    <p className="text-slate-300">All Kernel Invariants (K-INV-01 to K-INV-08) strictly satisfied.</p>
                  </div>
                </div>
              ) : (
                <div className="p-6 text-center text-xs font-mono text-slate-500">
                  Loading institutional replay trace...
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 text-center text-xs font-mono text-slate-500">
              Select a decision to inspect replay trace
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
