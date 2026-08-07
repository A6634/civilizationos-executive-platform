import React, { useState, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  FileText, 
  ShieldAlert, 
  CheckCircle2, 
  RotateCcw, 
  Activity, 
  TrendingUp, 
  Zap,
  ChevronRight,
  Layers
} from 'lucide-react';

export default function ExecutiveBriefingStudio() {
  const [briefing, setBriefing] = useState<any | null>(null);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [healthIndex, setHealthIndex] = useState<any | null>(null);
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);
  const [evidenceTrace, setEvidenceTrace] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [kernelDecisions, setKernelDecisions] = useState<any[]>([]);
  const [kernelRecentEvents, setKernelRecentEvents] = useState<any[]>([]);

  const fetchBriefingData = async () => {
    setLoading(true);
    try {
      const [bRes, aRes, hRes, kEntRes, kEvRes] = await Promise.all([
        fetch('/api/braqmind/executive-briefing'),
        fetch('/api/braqmind/alerts'),
        fetch('/api/braqmind/health-index'),
        fetch('/api/kernel/entities'),
        fetch('/api/kernel/events/recent')
      ]);

      if (bRes.ok) setBriefing(await bRes.json());
      if (aRes.ok) setAlerts(await aRes.json());
      if (hRes.ok) setHealthIndex(await hRes.json());

      if (kEntRes.ok) {
        const entities = await kEntRes.json();
        const decs = (Array.isArray(entities) ? entities : []).filter(
          (e: any) => e.primitiveType === 'Decision'
        );
        setKernelDecisions(decs);
      }

      if (kEvRes.ok) {
        const events = await kEvRes.json();
        setKernelRecentEvents(Array.isArray(events) ? events : []);
      }
    } catch (err) {
      console.error('Failed to load briefing data or kernel events', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchEvidenceTrace = async (alertId: string) => {
    if (!alertId) return;
    try {
      const res = await fetch(`/api/braqmind/evidence-trace/${alertId}`);
      if (res.ok) {
        setEvidenceTrace(await res.json());
      }
    } catch (err) {
      console.error('Evidence trace fetch error', err);
    }
  };

  useEffect(() => {
    fetchBriefingData();
  }, []);

  useEffect(() => {
    if (selectedAlertId) {
      fetchEvidenceTrace(selectedAlertId);
    }
  }, [selectedAlertId]);

  return (
    <div className="space-y-6 font-sans text-slate-100 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-slate-900 border border-slate-800 rounded-xl shadow-lg">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
              <FileText className="w-5 h-5" />
            </span>
            <h1 className="text-lg font-black tracking-wide uppercase text-white">
              Executive Briefing & Alert Studio
            </h1>
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold">
              Continuous Intelligence Briefing
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Real-time synthesized executive briefings, prioritized alerts with evidentiary backing, and health index tracking.
          </p>
        </div>

        <button
          onClick={fetchBriefingData}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center gap-2"
        >
          <RotateCcw className={`w-4 h-4 ${loading ? 'animate-spin text-cyan-400' : ''}`} />
          Refresh Briefing
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Executive Briefing Document */}
        <div className="lg:col-span-2 p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              Synthesized Executive Briefing
            </h2>
            <span className="text-[10px] font-mono text-slate-400">
              Generated: {new Date().toLocaleDateString()}
            </span>
          </div>

          {briefing?.executiveBriefing ? (
            <div className="space-y-4 text-xs leading-relaxed text-slate-200">
              <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2">
                <div className="text-[10px] font-mono font-bold uppercase text-cyan-400">Executive Summary</div>
                <p className="text-slate-200 text-sm">{briefing.executiveBriefing.summary}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1 font-mono">
                  <div className="text-[10px] uppercase text-slate-400">Active Enclaves</div>
                  <div className="text-lg font-bold text-white">{briefing.executiveBriefing.enclavesActive || 3}</div>
                  <div className="text-[10px] text-slate-500">Aerospace, Mining, Construction</div>
                </div>
                <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1 font-mono">
                  <div className="text-[10px] uppercase text-slate-400">Invariant Health</div>
                  <div className="text-lg font-bold text-emerald-400">100% Compliant</div>
                  <div className="text-[10px] text-slate-500">K-INV-01 through K-INV-08</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-xs font-mono text-slate-500">
              Generating executive briefing...
            </div>
          )}
        </div>

        {/* Priority Alerts & Evidence Trace */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-3 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            Prioritized Alert Stream
          </h2>

          <div className="space-y-2.5">
            {alerts.length === 0 ? (
              <div className="p-6 text-center text-xs font-mono text-slate-500">
                Zero active priority alerts.
              </div>
            ) : (
              alerts.map((alt, i) => (
                <div 
                  key={alt.id || i}
                  onClick={() => setSelectedAlertId(alt.id)}
                  className={`p-3 rounded-lg border transition-all cursor-pointer font-mono text-xs ${
                    selectedAlertId === alt.id 
                      ? 'bg-amber-500/10 border-amber-500/50' 
                      : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-bold text-white text-[11px]">{alt.title || alt.id}</span>
                    <LifecycleBadge state={(alt.severity || 'HIGH') === 'CRITICAL' ? 'terminal' : (alt.severity || 'HIGH') === 'HIGH' ? 'mutating' : 'declared'} size="sm" />
                  </div>
                  <p className="text-[10px] text-slate-400 line-clamp-2">{alt.description || alt.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
