import React, { useState, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  Sparkles, 
  ShieldAlert, 
  CheckCircle2, 
  Activity, 
  Cpu, 
  AlertTriangle, 
  TrendingUp, 
  RefreshCw, 
  Zap, 
  Database,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface InsightSummary {
  totalEntities: number;
  activeResources: number;
  criticalBottlenecks: number;
  activeProjects: number;
  activeContracts: number;
  unverifiedDecisions: number;
  totalEventsRecorded: number;
}

interface Recommendation {
  id: string;
  title: string;
  category: 'RESOURCE' | 'FINANCIAL' | 'PROJECT' | 'GOVERNANCE';
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  entityId: string;
  entityName: string;
  description: string;
  confidence: number;
  actionPayload?: {
    action: string;
    entityId: string;
    delta?: number;
    mutation?: any;
  };
  timestamp: string;
}

export default function BraqMindInsightsHub() {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<InsightSummary | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [executingId, setExecutingId] = useState<string | null>(null);
  const [executionMessage, setExecutionMessage] = useState<string | null>(null);
  const [kernelEvidenceDecisions, setKernelEvidenceDecisions] = useState<any[]>([]);

  const fetchInsights = async () => {
    setLoading(true);
    setError(null);
    try {
      const [res, kRes] = await Promise.all([
        fetch('/api/braqmind/insights'),
        fetch('/api/kernel/entities')
      ]);

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      const data = await res.json();
      setSummary(data.summary);
      setRecommendations(data.recommendations || []);

      if (kRes.ok) {
        const entities = await kRes.json();
        const filtered = (Array.isArray(entities) ? entities : []).filter(
          (e: any) => e.primitiveType === 'Evidence' || e.primitiveType === 'Decision'
        );
        setKernelEvidenceDecisions(filtered);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch BraqMind intelligence insights.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  const handleExecute = async (rec: Recommendation) => {
    if (!rec.actionPayload) return;
    setExecutingId(rec.id);
    setExecutionMessage(null);
    try {
      const res = await fetch('/api/braqmind/recommendations/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actionPayload: rec.actionPayload })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || data.error || 'Execution failed');
      }
      setExecutionMessage(`Successfully executed recommendation for ${rec.entityName}`);
      // Refresh insights
      await fetchInsights();
    } catch (err: any) {
      setError(err.message || 'Failed to execute recommendation');
    } finally {
      setExecutingId(null);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto text-slate-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-slate-800 pb-6 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded">
              BRAQMIND LAYER-3
            </span>
            <span className="text-xs font-mono text-slate-400">CivilizationOS Executive Intelligence</span>
          </div>
          <h1 className="text-3xl font-bold font-sans tracking-tight text-white flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-blue-400" />
            Executive Intelligence & Reasoning Hub
          </h1>
          <p className="text-sm text-slate-400 mt-1 font-sans">
            Continuous probabilistic reasoning over Kernel v1.0 state, invariant event ledgers, and resource capacity telemetry.
          </p>
        </div>
        <button
          onClick={fetchInsights}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 text-xs font-mono bg-blue-600 hover:bg-blue-500 text-white rounded-lg border border-blue-500 transition shadow-sm disabled:opacity-50 self-start md:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh Insights
        </button>
      </div>

      {executionMessage && (
        <div className="mb-6 p-4 bg-emerald-950/40 border border-emerald-500/30 rounded-xl flex items-center gap-3 text-emerald-300 text-sm font-mono shadow-lg">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{executionMessage}</span>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-rose-950/40 border border-rose-500/30 rounded-xl flex items-center gap-3 text-rose-300 text-sm font-mono shadow-lg">
          <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Summary Scorecard */}
      {summary && (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl shadow-md">
            <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Total Entities</div>
            <div className="text-2xl font-bold font-mono text-white">{summary.totalEntities}</div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl shadow-md">
            <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Active Resources</div>
            <div className="text-2xl font-bold font-mono text-blue-400">{summary.activeResources}</div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl shadow-md">
            <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Critical Bottlenecks</div>
            <div className={`text-2xl font-bold font-mono ${summary.criticalBottlenecks > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
              {summary.criticalBottlenecks}
            </div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl shadow-md">
            <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Active Projects</div>
            <div className="text-2xl font-bold font-mono text-indigo-400">{summary.activeProjects}</div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl shadow-md">
            <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Active Contracts</div>
            <div className="text-2xl font-bold font-mono text-emerald-400">{summary.activeContracts}</div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl shadow-md">
            <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Unverified Decisions</div>
            <div className={`text-2xl font-bold font-mono ${summary.unverifiedDecisions > 0 ? 'text-amber-400' : 'text-slate-400'}`}>
              {summary.unverifiedDecisions}
            </div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl shadow-md">
            <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Ledger Events</div>
            <div className="text-2xl font-bold font-mono text-purple-400">{summary.totalEventsRecorded}</div>
          </div>
        </div>
      )}

      {/* Recommendations Feed */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Zap className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold font-sans text-white">Prioritized Executive Interventions</h2>
          </div>
          <span className="px-2.5 py-1 text-xs font-mono bg-slate-800 text-slate-300 rounded-full border border-slate-700">
            {recommendations.length} Recommendations Active
          </span>
        </div>

        <DataGuard
          loading={loading}
          empty={recommendations.length === 0}
          emptyTitle="No Operational Anomalies Detected"
          emptyDescription="All Kernel entities operate within nominal parameters and verified invariant bounds."
          onRetry={fetchInsights}
        >
          <div className="space-y-4">
            {recommendations.map((rec) => (
              <div 
                key={rec.id}
                className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-xl p-5 transition flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
              >
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <LifecycleBadge state={rec.severity === 'CRITICAL' ? 'terminal' : rec.severity === 'WARNING' ? 'mutating' : 'declared'} size="sm" />
                    <span className="px-2 py-0.5 text-[10px] font-mono bg-slate-800 text-slate-300 rounded border border-slate-700">
                      {rec.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      Entity: <span className="text-white font-semibold">{rec.entityName}</span> ({rec.entityId})
                    </span>
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20">
                      Confidence: {(rec.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                  <h3 className="text-base font-bold font-sans text-white">{rec.title}</h3>
                  <p className="text-xs font-sans text-slate-300 leading-relaxed">{rec.description}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {rec.actionPayload && (
                    <button
                      onClick={() => handleExecute(rec)}
                      disabled={executingId === rec.id}
                      className="flex items-center gap-2 px-4 py-2 text-xs font-mono bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg border border-emerald-500 transition shadow-sm disabled:opacity-50"
                    >
                      {executingId === rec.id ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          Executing...
                        </>
                      ) : (
                        <>
                          Execute Action
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </DataGuard>
      </div>
    </div>
  );
}
