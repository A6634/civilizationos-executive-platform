import React, { useState, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  Brain, 
  Layers, 
  Compass, 
  GitBranch, 
  ShieldAlert, 
  CheckCircle2, 
  RefreshCw, 
  Activity, 
  Search, 
  Network,
  Zap,
  Lock,
  UserCheck,
  ClipboardList,
  Bell,
  Clock,
  TrendingUp,
  AlertTriangle,
  FileCheck,
  Check,
  X,
  FileText
} from 'lucide-react';

export default function BraqMindL35Hub() {
  const [activeTab, setActiveTab] = useState<'learning' | 'patterns' | 'decisions' | 'graph' | 'approvals' | 'tasks' | 'notifications' | 'timeline' | 'dashboard' | 'autonomous' | 'context' | 'crossorg' | 'replay'>('dashboard');
  const [learningData, setLearningData] = useState<any | null>(null);
  const [patterns, setPatterns] = useState<any[]>([]);
  const [decisions, setDecisions] = useState<any[]>([]);
  const [graphData, setGraphData] = useState<any | null>(null);
  const [approvals, setApprovals] = useState<any[]>([]);
  const [planTrackers, setPlanTrackers] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [timelineData, setTimelineData] = useState<any[]>([]);
  const [upgradedMetrics, setUpgradedMetrics] = useState<any | null>(null);

  // Phase 5 Continuous Executive Operating System State
  const [briefing, setBriefing] = useState<any | null>(null);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [healthIndex, setHealthIndex] = useState<any | null>(null);
  const [intelligentTimeline, setIntelligentTimeline] = useState<any[]>([]);
  const [loopLog, setLoopLog] = useState<any[]>([]);
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);
  const [evidenceTrace, setEvidenceTrace] = useState<any | null>(null);

  // Phase 6 Autonomous Executive Intelligence State
  const [executiveContext, setExecutiveContext] = useState<any | null>(null);
  const [calibratedRecs, setCalibratedRecs] = useState<any[]>([]);
  const [crossOrgReport, setCrossOrgReport] = useState<any | null>(null);
  const [replayReport, setReplayReport] = useState<any | null>(null);
  const [pipelineOutput, setPipelineOutput] = useState<any | null>(null);

  const [selectedEntityId, setSelectedEntityId] = useState<string>('');
  const [entityTraversal, setEntityTraversal] = useState<any | null>(null);
  const [kernelKnowledgeEntities, setKernelKnowledgeEntities] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Signoff dialog/form helper state
  const [signerId, setSignerId] = useState<string>('arch-01');
  const [signoffComment, setSignoffComment] = useState<string>('');

  // Task updater helper state
  const [updatingTaskId, setUpdatingTaskId] = useState<string | null>(null);
  const [updatingPlanId, setUpdatingPlanId] = useState<string | null>(null);
  const [taskProgressValue, setTaskProgressValue] = useState<number>(50);
  const [taskStatusValue, setTaskStatusValue] = useState<'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'BLOCKED'>('IN_PROGRESS');
  const [taskBlockingValue, setTaskBlockingValue] = useState<string>('');
  const [taskEvidenceValue, setTaskEvidenceValue] = useState<string>('');

  const loadAllL35Data = async () => {
    setLoading(true);
    setError(null);
    try {
      const [
        learnRes, 
        patRes, 
        decRes, 
        graphRes,
        apprRes,
        planRes,
        notifRes,
        timeRes,
        metricsRes,
        briefingRes,
        alertsRes,
        healthRes,
        intlTimeRes,
        loopRes,
        contextRes,
        calibRes,
        crossOrgRes,
        replayRes,
        kEntRes
      ] = await Promise.all([
        fetch('/api/braqmind/learning'),
        fetch('/api/braqmind/patterns'),
        fetch('/api/braqmind/decision-intelligence'),
        fetch('/api/braqmind/knowledge-graph'),
        fetch('/api/braqmind/approvals'),
        fetch('/api/braqmind/plan-trackers'),
        fetch('/api/braqmind/notifications'),
        fetch('/api/braqmind/timeline'),
        fetch('/api/braqmind/upgraded-metrics'),
        fetch('/api/braqmind/executive-briefing'),
        fetch('/api/braqmind/alerts'),
        fetch('/api/braqmind/health-index'),
        fetch('/api/braqmind/intelligent-timeline'),
        fetch('/api/braqmind/loop-status'),
        fetch('/api/braqmind/context'),
        fetch('/api/braqmind/calibrated-recommendations'),
        fetch('/api/braqmind/cross-org-comparison'),
        fetch('/api/braqmind/replay/DEC-001'),
        fetch('/api/kernel/entities')
      ]);

      if (kEntRes?.ok) {
        const entities = await kEntRes.json();
        const knowPrims = (Array.isArray(entities) ? entities : []).filter(
          (e: any) => e.primitiveType === 'Knowledge'
        );
        setKernelKnowledgeEntities(knowPrims);
      }

      if (contextRes?.ok) setExecutiveContext(await contextRes.json());
      if (calibRes?.ok) setCalibratedRecs(await calibRes.json());
      if (crossOrgRes?.ok) setCrossOrgReport(await crossOrgRes.json());
      if (replayRes?.ok) setReplayReport(await replayRes.json());

      if (learnRes.ok) setLearningData(await learnRes.json());
      if (patRes.ok) {
        const pData = await patRes.json();
        setPatterns(pData.patterns || []);
      }
      if (decRes.ok) {
        const dData = await decRes.json();
        setDecisions(dData.decisions || []);
      }
      if (graphRes.ok) {
        const gData = await graphRes.json();
        setGraphData(gData);
        if (gData.nodes && gData.nodes.length > 0 && !selectedEntityId) {
          setSelectedEntityId(gData.nodes[0].id);
        }
      }
      if (apprRes.ok) {
        setApprovals(await apprRes.json());
      }
      if (planRes.ok) {
        setPlanTrackers(await planRes.json());
      }
      if (notifRes.ok) {
        setNotifications(await notifRes.json());
      }
      if (timeRes.ok) {
        setTimelineData(await timeRes.json());
      }
      if (metricsRes.ok) {
        setUpgradedMetrics(await metricsRes.json());
      }

      // Phase 5 State Binding
      if (briefingRes.ok) setBriefing(await briefingRes.json());
      if (alertsRes.ok) {
        const alertData = await alertsRes.json();
        setAlerts(alertData);
        if (alertData.length > 0 && !selectedAlertId) {
          setSelectedAlertId(alertData[0].id);
        }
      }
      if (healthRes.ok) setHealthIndex(await healthRes.json());
      if (intlTimeRes.ok) setIntelligentTimeline(await intlTimeRes.json());
      if (loopRes.ok) {
        const loopData = await loopRes.json();
        setLoopLog(loopData.log || []);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load Executive Layer engine data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllL35Data();
  }, []);

  useEffect(() => {
    if (!selectedAlertId) return;
    const fetchTrace = async () => {
      try {
        const res = await fetch(`/api/braqmind/evidence-trace/${selectedAlertId}`);
        if (res.ok) {
          setEvidenceTrace(await res.json());
        }
      } catch (err: any) {
        console.error('Failed to load evidence trace:', err);
      }
    };
    fetchTrace();
  }, [selectedAlertId]);

  useEffect(() => {
    if (!selectedEntityId) return;
    const fetchTraversal = async () => {
      try {
        const res = await fetch(`/api/braqmind/knowledge-graph/entity/${selectedEntityId}`);
        if (res.ok) {
          const data = await res.json();
          setEntityTraversal(data);
        }
      } catch (err: any) {
        setError(err.message);
      }
    };
    fetchTraversal();
  }, [selectedEntityId]);

  // Handler for Role Signoffs (POST /api/braqmind/approvals/:id/signoff)
  const handleRoleSignoff = async (approvalId: string, role: string, status: 'APPROVED' | 'REJECTED') => {
    try {
      const response = await fetch(`/api/braqmind/approvals/${approvalId}/signoff`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role,
          status,
          actorPersonId: signerId,
          comments: signoffComment || 'Consensus validation sign-off.'
        })
      });
      if (response.ok) {
        setSignoffComment('');
        await loadAllL35Data();
      } else {
        const errData = await response.json();
        setError(errData.message || 'Failed to apply approval signoff.');
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  // Handler for Task Tracker updates (POST /api/braqmind/plan-trackers/:planId/tasks/:taskId/progress)
  const handleUpdateTask = async () => {
    if (!updatingPlanId || !updatingTaskId) return;
    try {
      const response = await fetch(`/api/braqmind/plan-trackers/${updatingPlanId}/tasks/${updatingTaskId}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          progress: taskProgressValue,
          status: taskStatusValue,
          blockingIssue: taskStatusValue === 'BLOCKED' ? taskBlockingValue : '',
          verificationEvidenceId: taskEvidenceValue || undefined
        })
      });
      if (response.ok) {
        setUpdatingTaskId(null);
        setUpdatingPlanId(null);
        setTaskBlockingValue('');
        setTaskEvidenceValue('');
        await loadAllL35Data();
      } else {
        const errData = await response.json();
        setError(errData.message || 'Failed to update task progress.');
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto text-slate-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-slate-800 pb-6 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded">
              L3.5 EXECUTIVE EXECUTION LAYER
            </span>
            <span className="text-xs font-mono text-slate-400">Phase 4 Active Enclave</span>
          </div>
          <h1 className="text-3xl font-bold font-sans tracking-tight text-white flex items-center gap-3">
            <Brain className="w-8 h-8 text-purple-400 animate-pulse" />
            Executive Command & Control Room
          </h1>
          <p className="text-sm text-slate-400 mt-1 font-sans">
            Orchestrate human-in-the-loop consensus approvals, track live advisory action plans, inspect real-time anomaly alerts, and traverse the unified organizational chronicle.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={loadAllL35Data}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 text-xs font-mono bg-purple-600 hover:bg-purple-500 text-white rounded-lg border border-purple-500 transition shadow-sm disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Sync Control Room
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-rose-950/40 border border-rose-500/30 rounded-xl text-rose-300 text-sm font-mono shadow-lg flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-rose-400 hover:text-white font-bold font-mono">×</button>
        </div>
      )}

      {/* Tabs Menu */}
      <div className="flex items-center gap-2 mb-8 border-b border-slate-800 pb-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'dashboard' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          Intelligence Dashboard
        </button>
        <button
          onClick={() => setActiveTab('approvals')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'approvals' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          Human Approval Queue ({approvals.length})
        </button>
        <button
          onClick={() => setActiveTab('tasks')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'tasks' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          Executive Task Center ({planTrackers.length})
        </button>
        <button
          onClick={() => setActiveTab('notifications')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'notifications' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <Bell className="w-4 h-4" />
          Notification Feed ({notifications.length})
        </button>
        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'timeline' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <Clock className="w-4 h-4" />
          Executive Chronicle ({timelineData.length})
        </button>
        <button
          onClick={() => setActiveTab('autonomous')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'autonomous' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <Zap className="w-4 h-4 text-emerald-400" />
          Autonomous Pipeline
        </button>
        <button
          onClick={() => setActiveTab('context')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'context' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <Brain className="w-4 h-4 text-cyan-400" />
          Executive Context Engine
        </button>
        <button
          onClick={() => setActiveTab('crossorg')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'crossorg' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <Layers className="w-4 h-4 text-purple-400" />
          Cross-Org Pattern Comparison
        </button>
        <button
          onClick={() => setActiveTab('replay')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'replay' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <Clock className="w-4 h-4 text-amber-400" />
          Institutional Memory Replay
        </button>
        <button
          onClick={() => setActiveTab('learning')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'learning' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <Activity className="w-4 h-4" />
          Episodic Learning
        </button>
        <button
          onClick={() => setActiveTab('patterns')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'patterns' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <Compass className="w-4 h-4" />
          Pattern Library
        </button>
        <button
          onClick={() => setActiveTab('decisions')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'decisions' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <Zap className="w-4 h-4" />
          Forecasting
        </button>
        <button
          onClick={() => setActiveTab('graph')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'graph' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <Network className="w-4 h-4" />
          Traversable Graph
        </button>
      </div>

      {/* TAB: INTELLIGENCE DASHBOARD UPGRADE */}
      {activeTab === 'dashboard' && briefing && healthIndex && (
        <div className="space-y-8">
          
          {/* Executive Health Index Dashboard Header & Gauge */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-xl">
            {/* Health Meter Gauges */}
            <div className="flex flex-col items-center justify-center p-4 border-r border-slate-800/60 text-center gap-2">
              <div className="text-[11px] font-mono text-purple-400 uppercase tracking-widest font-bold">Executive Health Index</div>
              <div className="relative flex items-center justify-center my-2">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="54"
                    stroke="#1e293b"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="54"
                    stroke="url(#purpleGradient)"
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray={339.292}
                    strokeDashoffset={339.292 - (339.292 * healthIndex.overallIndex) / 100}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#c084fc" />
                      <stop offset="100%" stopColor="#6366f1" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute text-3xl font-mono font-black text-white">{healthIndex.overallIndex}%</div>
              </div>
              <span className={`px-3 py-0.5 text-[9px] font-mono font-bold uppercase rounded ${
                healthIndex.overallIndex >= 80 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                healthIndex.overallIndex >= 50 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                'bg-rose-500/10 text-rose-400 border border-rose-500/20'
              }`}>
                {healthIndex.overallIndex >= 80 ? 'NOMINAL OPERATION' : healthIndex.overallIndex >= 50 ? 'ELEVATED RISK' : 'CRITICAL STANDSTILL'}
              </span>
            </div>

            {/* Health Components Grid */}
            <div className="lg:col-span-3 space-y-4">
              <div className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-2">Component Health Breakdowns</div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(healthIndex.components).map(([key, value]: [string, any]) => (
                  <div key={key} className="bg-slate-950/60 p-3.5 border border-slate-800/80 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-tight">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                      <span className={`text-[10px] font-mono font-bold ${
                        value.status === 'NOMINAL' ? 'text-emerald-400' : value.status === 'WARNING' ? 'text-amber-400' : 'text-rose-400'
                      }`}>{value.score}%</span>
                    </div>
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${value.score}%` }} 
                        className={`h-full rounded-full ${
                          value.status === 'NOMINAL' ? 'bg-emerald-500' : value.status === 'WARNING' ? 'bg-amber-500' : 'bg-rose-500'
                        }`}
                      />
                    </div>
                    <div className="text-[9px] text-slate-500 font-sans truncate">{value.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Continuous Intelligence Loop Console Indicator */}
          <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-inner">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <div>
                <div className="text-xs font-mono font-bold text-slate-300">Continuous Intelligence Sensing Loop</div>
                <div className="text-[10px] font-mono text-slate-500">Active background scanning & correlation over enclaves</div>
              </div>
            </div>
            {loopLog.length > 0 && (
              <div className="text-[10px] font-mono bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-slate-400 truncate max-w-lg">
                <span className="text-emerald-400 font-bold">✓ AUTO_REFRESHED:</span> {loopLog[0].enclavesRefreshed.join(' + ')} enclaves sync successful after action <span className="text-purple-300">[{loopLog[0].action}]</span> on entity {loopLog[0].entityId}.
              </div>
            )}
          </div>

          {/* Executive Briefing Dashboard */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Executive Summary Narrative */}
            <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 p-6 rounded-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-400" />
                  Executive Intelligence Briefing
                </h2>
                <span className="text-[10px] font-mono text-slate-500"> Karachi, Pakistan</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed font-sans bg-slate-950/40 p-4 border border-slate-800/40 rounded-xl font-medium">
                "{briefing.executiveSummary}"
              </p>
              
              {/* Today's Priorities List */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">Today's Priorities</h3>
                <div className="space-y-2">
                  {briefing.todaysPriorities.map((prio: any) => (
                    <div key={prio.id} className="p-3 bg-slate-950/60 border border-slate-800/60 rounded-xl flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 text-[8px] font-mono rounded font-bold ${
                          prio.urgency === 'IMMEDIATE' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 
                          prio.urgency === 'HIGH' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                          'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        }`}>
                          {prio.urgency}
                        </span>
                        <span className="font-sans font-semibold text-slate-200">{prio.title}</span>
                      </div>
                      <div className="text-[10px] font-mono text-purple-300">{prio.actionText}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Strategic Recommendations & Decisions */}
            <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl space-y-5 flex flex-col justify-between">
              <div>
                <h2 className="text-base font-bold text-white pb-3 border-b border-slate-800 mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  Recommended Decisions
                </h2>
                <div className="space-y-4">
                  {briefing.recommendedDecisions.length === 0 ? (
                    <div className="p-4 bg-emerald-950/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs font-mono">
                      ✓ No urgent decision enclaves requiring remediation at this moment.
                    </div>
                  ) : (
                    briefing.recommendedDecisions.map((dec: any, i: number) => (
                      <div key={i} className="p-3.5 bg-slate-950 border border-slate-800/80 rounded-xl space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-sans font-bold text-slate-200">{dec.title}</span>
                          <span className="text-[10px] font-mono text-purple-300">Conf: {dec.confidence * 100}%</span>
                        </div>
                        <div className="text-[10px] text-slate-400 leading-normal font-sans bg-slate-900/40 p-2 rounded">
                          {dec.justification}
                        </div>
                        <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Payload Action: {dec.action}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Verified Evidence Links / Affected Entities Panel */}
              <div className="pt-4 border-t border-slate-800/80 space-y-2.5">
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>Evidence Links: {briefing.evidenceLinks.length} items</span>
                  <span>Affected Entities: {briefing.affectedEntities.length} items</span>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
                  {briefing.affectedEntities.map((entId: string) => (
                    <span 
                      key={entId} 
                      onClick={() => { setSelectedEntityId(entId); setActiveTab('graph'); }}
                      className="px-2 py-0.5 bg-slate-950 hover:border-purple-500/50 cursor-pointer border border-slate-800 rounded text-[9px] font-mono text-purple-300"
                    >
                      {entId}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Executive Watch Engine & Deep-Dive Evidence Trace Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            
            {/* Prioritized Alerts list */}
            <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 p-5 rounded-2xl space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-400 animate-pulse" />
                Executive Watch Alerts ({alerts.length})
              </h2>
              <p className="text-xs text-slate-400 font-sans leading-normal">
                Continuous alerts prioritized dynamically. Choose any alert block below to examine the comprehensive evidence trace and cross-module engine agreements.
              </p>
              <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
                {alerts.map((al) => (
                  <div
                    key={al.id}
                    onClick={() => setSelectedAlertId(al.id)}
                    className={`p-3.5 rounded-xl border transition cursor-pointer flex flex-col gap-2 ${
                      selectedAlertId === al.id 
                        ? 'bg-purple-950/30 border-purple-500/60' 
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <LifecycleBadge state={al.priority === 'CRITICAL' ? 'terminal' : al.priority === 'HIGH' ? 'mutating' : 'declared'} size="sm" />
                      <span className="text-[9px] font-mono text-slate-500">Heuristic Score: {al.priorityScore.toFixed(0)}</span>
                    </div>
                    <div className="text-xs font-bold font-sans text-slate-200">{al.title}</div>
                    <p className="text-[11px] text-slate-400 leading-relaxed truncate">{al.message}</p>
                    <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 pt-1 border-t border-slate-900">
                      <span>Cat: {al.category}</span>
                      <span>ID: {al.entityId || 'N/A'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Deep-Dive Evidence Trace Inspector */}
            <div className="lg:col-span-3 bg-slate-900/40 border border-slate-800 p-5 rounded-2xl space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Network className="w-5 h-5 text-purple-400" />
                Cross-Module Evidence Trace Inspector
              </h2>
              
              {evidenceTrace ? (
                <div className="space-y-5">
                  <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2">
                    <div className="text-[10px] font-mono text-purple-300">Target Decision Node</div>
                    <div className="text-xs font-sans font-bold text-white">
                      {evidenceTrace.decisionTitle ? `"${evidenceTrace.decisionTitle}"` : 'No Associated Decision entity directly matched'}
                    </div>
                    {evidenceTrace.decisionId && (
                      <div className="text-[10px] font-mono text-slate-500">Kernel ID: {evidenceTrace.decisionId} | Consensus status: <span className="text-purple-400 font-bold">{evidenceTrace.humanApprovalStatus}</span></div>
                    )}
                  </div>

                  {/* Reasoning Path Steps */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">L3.5 Reasoning Path Steps</h3>
                    <div className="p-4 bg-slate-950/50 border border-slate-800/60 rounded-xl font-mono text-xs text-slate-300 space-y-2">
                      {evidenceTrace.reasoningPath.map((step: string, i: number) => (
                        <div key={i} className="flex gap-2.5">
                          <span className="text-purple-500 font-bold">[{i + 1}]</span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Connected Verification Evidence / Planning Tasks */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
                      <span className="text-slate-400 block pb-1 border-b border-slate-900 font-bold">Cryptographic Evidence</span>
                      {evidenceTrace.evidenceIds.length === 0 ? (
                        <div className="text-[10px] text-rose-400 italic">No evidence referenced. COMPLIANCE GAP DETECTED.</div>
                      ) : (
                        <div className="space-y-1.5 max-h-24 overflow-y-auto">
                          {evidenceTrace.evidenceIds.map((id: string, idx: number) => (
                            <div key={id} className="text-[10px] text-slate-300 truncate">
                              ✓ {evidenceTrace.evidenceNames[idx] || id}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
                      <span className="text-slate-400 block pb-1 border-b border-slate-900 font-bold">Associated Plan Milestones</span>
                      {evidenceTrace.planningSteps.length === 0 ? (
                        <div className="text-[10px] text-slate-500 italic">No tasks mapped.</div>
                      ) : (
                        <div className="space-y-1.5 max-h-24 overflow-y-auto">
                          {evidenceTrace.planningSteps.map((task: any, idx: number) => (
                            <div key={idx} className="text-[10px] text-slate-300 flex justify-between gap-2">
                              <span className="truncate">{task.description}</span>
                              <span className={`font-bold ${task.status === 'COMPLETED' ? 'text-emerald-400' : task.status === 'BLOCKED' ? 'text-rose-400' : 'text-amber-400'}`}>{task.status}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Cross-Module Engine Agreement */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-800/80">
                    <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Cross-Module Agreement Matrix</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {evidenceTrace.correlations.map((corr: any) => (
                        <div key={corr.engine} className="p-2.5 bg-slate-950 border border-slate-800/80 rounded-xl flex items-start gap-2.5 text-xs">
                          {corr.agreement ? (
                            <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                          ) : (
                            <X className="w-4 h-4 text-slate-600 mt-0.5 shrink-0" />
                          )}
                          <div>
                            <div className="font-mono font-bold text-slate-200 flex items-center gap-1.5">
                              {corr.engine} ENGINE
                              <span className={`inline-block w-1.5 h-1.5 rounded-full ${corr.agreement ? 'bg-emerald-400' : 'bg-slate-600'}`}></span>
                            </div>
                            <div className="text-[10px] text-slate-400 font-sans leading-normal mt-0.5">{corr.explanation}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              ) : (
                <div className="p-16 text-center text-slate-500 bg-slate-950 border border-slate-800 rounded-xl">
                  <Network className="w-12 h-12 text-slate-600 mx-auto mb-3 animate-pulse" />
                  <div className="text-sm font-mono">Select a watch alert to display its live evidence trace correlations.</div>
                </div>
              )}

            </div>
          </div>

        </div>
      )}

      {/* TAB: HUMAN APPROVAL WORKFLOW */}
      {activeTab === 'approvals' && (
        <div className="space-y-6">
          {/* Signer Config Toolbar */}
          <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <UserCheck className="w-5 h-5 text-purple-400" />
              <div>
                <div className="text-xs font-bold text-white">Active Human-in-the-Loop Consensus Console</div>
                <div className="text-[10px] font-mono text-slate-400">Specify actor role and identity to simulate signoff</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="text-[10px] font-mono text-slate-400 uppercase mr-2">Actor ID</label>
                <input 
                  type="text" 
                  value={signerId} 
                  onChange={(e) => setSignerId(e.target.value)}
                  className="px-3 py-1 bg-slate-950 border border-slate-800 rounded text-xs font-mono text-purple-300 focus:outline-none focus:border-purple-500 w-28"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono text-slate-400 uppercase mr-2">Comment</label>
                <input 
                  type="text" 
                  placeholder="Review comment..."
                  value={signoffComment} 
                  onChange={(e) => setSignoffComment(e.target.value)}
                  className="px-3 py-1 bg-slate-950 border border-slate-800 rounded text-xs font-mono text-slate-200 focus:outline-none focus:border-purple-500 w-48 md:w-64"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {approvals.length === 0 ? (
              <div className="text-center p-12 bg-slate-900/40 border border-slate-800 rounded-2xl">
                <UserCheck className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                <div className="text-sm font-mono text-slate-300">No pending approvals found in system queue.</div>
              </div>
            ) : (
              approvals.map((appr) => (
                <div key={appr.id} className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                  {/* Title and State */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-800 gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-purple-400 font-bold">REQ_ID: {appr.id}</span>
                        {appr.recommendationId && (
                          <span className="text-[10px] font-mono text-slate-500">Rec Link: {appr.recommendationId}</span>
                        )}
                      </div>
                      <h2 className="text-lg font-bold font-sans text-white mt-1">{appr.title}</h2>
                    </div>
                    <span className={`px-3 py-1 text-xs font-mono font-bold rounded-full ${
                      appr.state === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                      appr.state === 'REJECTED' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' :
                      appr.state === 'EXECUTED' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30' :
                      'bg-amber-500/10 text-amber-400 border border-amber-500/30 animate-pulse'
                    }`}>
                      {appr.state}
                    </span>
                  </div>

                  {/* Multi-role Signoff grid */}
                  <div>
                    <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-4">Required Consensus Sign-off Matrix</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {appr.signoffs.map((sign: any) => (
                        <div key={sign.role} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-4 flex flex-col justify-between">
                          <div className="space-y-1">
                            <div className="text-[10px] font-mono text-slate-500">EXECUTIVE ROLE</div>
                            <div className="text-xs font-bold font-sans text-white">{sign.role.replace('_', ' ')}</div>
                            <div className="pt-2">
                              <span className={`px-2 py-0.5 text-[9px] font-mono font-bold rounded ${
                                sign.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                sign.status === 'REJECTED' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                                'bg-slate-900 text-slate-400 border border-slate-800'
                              }`}>
                                {sign.status}
                              </span>
                            </div>
                            {sign.actorPersonId && (
                              <div className="text-[10px] font-mono text-slate-400 mt-2 space-y-0.5">
                                <div>Signer: {sign.actorPersonId}</div>
                                <div className="truncate">Notes: {sign.comments || 'none'}</div>
                                <div className="text-[8px] text-slate-500">{new Date(sign.timestamp).toLocaleTimeString()}</div>
                              </div>
                            )}
                          </div>

                          {appr.state === 'PENDING' && (
                            <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
                              <button
                                onClick={() => handleRoleSignoff(appr.id, sign.role, 'APPROVED')}
                                className="flex-1 flex items-center justify-center gap-1 px-2 py-1 text-[10px] font-mono bg-emerald-950/40 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-800/40 rounded transition"
                              >
                                <Check className="w-3 h-3" /> Approve
                              </button>
                              <button
                                onClick={() => handleRoleSignoff(appr.id, sign.role, 'REJECTED')}
                                className="flex-1 flex items-center justify-center gap-1 px-2 py-1 text-[10px] font-mono bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-800/40 rounded transition"
                              >
                                <X className="w-3 h-3" /> Reject
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* References & Timeline Audit Trail */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-slate-800 text-xs font-mono">
                    <div className="space-y-3">
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Evidentiary References</div>
                      <div className="space-y-1">
                        {appr.evidenceReferences.length > 0 ? (
                          appr.evidenceReferences.map((ref: string) => (
                            <div key={ref} className="text-xs text-purple-300 flex items-center gap-1">
                              <FileText className="w-3.5 h-3.5 text-purple-400" />
                              {ref} (Linked Baseline Audit Evidence)
                            </div>
                          ))
                        ) : (
                          <div className="text-xs text-slate-500">No linked evidence references declared.</div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Complete Audit Trail</div>
                      <div className="space-y-2 max-h-40 overflow-y-auto bg-slate-950 p-3 rounded-xl border border-slate-800">
                        {appr.auditTrail.map((log: any, i: number) => (
                          <div key={i} className="text-[10px] border-b border-slate-900 pb-1.5 last:border-0">
                            <div className="flex items-center justify-between text-slate-400 font-bold">
                              <span>{log.action} ({log.actor})</span>
                              <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                            </div>
                            <div className="text-slate-300 mt-0.5">{log.message}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB: EXECUTIVE TASK CENTER */}
      {activeTab === 'tasks' && (
        <div className="space-y-6">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-lg font-bold font-sans text-white mb-6 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-purple-400" />
              Organizational Execution Plan & Milestone Tracking
            </h2>

            <div className="space-y-8">
              {planTrackers.length === 0 ? (
                <div className="text-center p-12 bg-slate-900/40 border border-slate-800 rounded-2xl">
                  <ClipboardList className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <div className="text-sm font-mono text-slate-300">No active execution plans currently logged.</div>
                </div>
              ) : (
                planTrackers.map((plan) => (
                  <div key={plan.planId} className="p-6 bg-slate-950/60 border border-slate-800 rounded-xl space-y-6">
                    {/* Plan Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-900 gap-4">
                      <div>
                        <div className="text-xs font-mono text-purple-400 font-bold">PLAN_ID: {plan.planId}</div>
                        <h3 className="text-base font-bold font-sans text-white mt-1">Goal: "{plan.goal}"</h3>
                        <p className="text-xs text-slate-400 mt-1">Expected Outcome: {plan.expectedOutcome}</p>
                      </div>
                      <span className={`px-3 py-1 text-xs font-mono font-bold rounded-full ${
                        plan.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                        plan.status === 'EXECUTING' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30' :
                        'bg-purple-500/10 text-purple-400 border border-purple-500/30'
                      }`}>
                        {plan.status}
                      </span>
                    </div>

                    {/* Milestones bar */}
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Milestone Gateways</div>
                      <div className="flex items-center gap-2 flex-wrap">
                        {plan.milestones.map((m: string, i: number) => (
                          <div key={i} className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-300">
                            {m}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Task List */}
                    <div className="space-y-4">
                      <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Sub-Tasks Progression & Audit</div>
                      <div className="space-y-3">
                        {plan.tasks.map((task: any) => (
                          <div key={task.taskId} className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="space-y-1 max-w-xl">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="px-2 py-0.5 text-[9px] font-mono font-bold bg-slate-800 text-purple-300 rounded">
                                  Task: {task.taskId}
                                </span>
                                {task.dependencyTaskId && (
                                  <span className="px-2 py-0.5 text-[9px] font-mono text-slate-500">
                                    Depends on: {task.dependencyTaskId}
                                  </span>
                                )}
                                {task.assignedPerson && (
                                  <span className="text-[10px] font-mono text-slate-400">
                                    Assigned: {task.assignedPerson}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-200 font-medium">{task.description}</p>
                              {task.status === 'BLOCKED' && task.blockingIssue && (
                                <div className="text-[10px] font-mono text-rose-300 bg-rose-950/20 px-2 py-1 rounded border border-rose-900/30">
                                  Blocker: {task.blockingIssue}
                                </div>
                              )}
                              {task.verificationEvidenceId && (
                                <div className="text-[10px] font-mono text-emerald-300 flex items-center gap-1 pt-1">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                  Verification Evidence: {task.verificationEvidenceId}
                                </div>
                              )}
                            </div>

                            {/* Progress info and Actions */}
                            <div className="flex items-center gap-4 flex-shrink-0">
                              <div className="text-right space-y-1">
                                <div className="text-xs font-mono text-purple-300">{task.progress}% Complete</div>
                                <span className={`px-2 py-0.5 text-[8px] font-mono rounded ${
                                  task.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                  task.status === 'IN_PROGRESS' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                                  task.status === 'BLOCKED' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                                  'bg-slate-900 text-slate-400 border border-slate-800'
                                }`}>
                                  {task.status}
                                </span>
                              </div>

                              <button
                                onClick={() => {
                                  setUpdatingPlanId(plan.planId);
                                  setUpdatingTaskId(task.taskId);
                                  setTaskProgressValue(task.progress);
                                  setTaskStatusValue(task.status);
                                }}
                                className="px-3 py-1.5 text-xs font-mono bg-purple-950/40 hover:bg-purple-900/60 border border-purple-800/40 text-purple-300 rounded-lg transition"
                              >
                                Edit Task
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Inline Edit Task Modal-style card if active */}
          {updatingTaskId && (
            <div className="bg-slate-900 border border-purple-500/40 p-6 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-purple-300">
                Update Task Diagnostics: {updatingTaskId} (Plan {updatingPlanId})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="space-y-1">
                  <label className="text-slate-400">Progress: {taskProgressValue}%</label>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={taskProgressValue} 
                    onChange={(e) => setTaskProgressValue(parseInt(e.target.value))}
                    className="w-full accent-purple-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400">Status</label>
                  <select 
                    value={taskStatusValue} 
                    onChange={(e: any) => setTaskStatusValue(e.target.value)}
                    className="w-full px-3 py-1 bg-slate-950 border border-slate-800 rounded focus:outline-none focus:border-purple-500"
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="BLOCKED">BLOCKED</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400">Blocking Issue (Only if Blocked)</label>
                  <input 
                    type="text" 
                    placeholder="Enter blocking anomaly..." 
                    value={taskBlockingValue} 
                    onChange={(e) => setTaskBlockingValue(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400">Verification Evidence ID (Only if Completed)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. ev-baseline-audit-88" 
                    value={taskEvidenceValue} 
                    onChange={(e) => setTaskEvidenceValue(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button 
                  onClick={() => { setUpdatingTaskId(null); setUpdatingPlanId(null); }}
                  className="px-3 py-1 text-xs font-mono bg-slate-850 hover:bg-slate-800 rounded text-slate-400"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleUpdateTask}
                  className="px-3 py-1 text-xs font-mono bg-purple-600 hover:bg-purple-500 rounded text-white"
                >
                  Save Task Progress
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB: NOTIFICATION FEED */}
      {activeTab === 'notifications' && (
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-purple-400" />
              Sovereign Notification Feed & Anomaly Monitor
            </h2>
            <span className="text-xs font-mono px-2 py-1 bg-slate-800 text-slate-400 rounded">
              Real-time Event Hook Scanning
            </span>
          </div>

          <div className="space-y-4">
            {notifications.length === 0 ? (
              <div className="text-center p-12 bg-slate-900/20 border border-slate-800 rounded-2xl">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                <div className="text-sm font-mono text-slate-300">All enclaves normalized. Zero critical anomalies detected.</div>
              </div>
            ) : (
              notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  className={`p-4 rounded-xl border flex items-start gap-4 transition ${
                    notif.severity === 'CRITICAL' ? 'bg-rose-950/20 border-rose-500/30 hover:border-rose-500/50' :
                    notif.severity === 'WARNING' ? 'bg-amber-950/20 border-amber-500/30 hover:border-amber-500/50' :
                    'bg-slate-950 border-slate-800 hover:border-purple-500/50'
                  }`}
                >
                  <div className="mt-1">
                    {notif.severity === 'CRITICAL' ? (
                      <ShieldAlert className="w-5 h-5 text-rose-400" />
                    ) : notif.severity === 'WARNING' ? (
                      <AlertTriangle className="w-5 h-5 text-amber-400" />
                    ) : (
                      <Bell className="w-5 h-5 text-purple-400" />
                    )}
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-200">{notif.title}</span>
                      <span className="text-[9px] font-mono text-slate-500">{new Date(notif.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-xs text-slate-400 font-sans">{notif.message}</p>
                    <div className="flex items-center gap-2 pt-1">
                      <span className="px-2 py-0.5 text-[8px] font-mono font-bold bg-slate-900 text-purple-300 rounded">
                        Category: {notif.category}
                      </span>
                      {notif.entityId && (
                        <span className="text-[8px] font-mono text-slate-500">
                          Target Entity: {notif.entityId}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB: UNIFIED CHRONOLOGICAL TIMELINE */}
      {activeTab === 'timeline' && (
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="pb-4 border-b border-slate-800">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-purple-400" />
              Unified Chronological Executive Chronicle
            </h2>
            <p className="text-xs text-slate-400 mt-1 font-sans">
              A comprehensive ledger matching Events, Decisions, Evidence filings, Action plans, and approvals into one immutable stream.
            </p>
          </div>

          <div className="relative pl-6 border-l border-slate-800 space-y-8 py-4">
            {timelineData.length === 0 ? (
              <div className="text-slate-500 text-xs font-mono">Ledger history stream empty.</div>
            ) : (
              timelineData.map((node, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline Dot Icon */}
                  <span className="absolute -left-[31px] top-0 bg-slate-950 p-1.5 rounded-full border border-slate-800 text-purple-400">
                    {node.type === 'EVENT' ? (
                      <Activity className="w-3.5 h-3.5 text-blue-400" />
                    ) : node.type === 'DECISION' ? (
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                    ) : node.type === 'EVIDENCE' ? (
                      <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                    ) : node.type === 'PLAN_GENERATED' ? (
                      <Compass className="w-3.5 h-3.5 text-purple-400" />
                    ) : (
                      <UserCheck className="w-3.5 h-3.5 text-pink-400" />
                    )}
                  </span>

                  {/* Timeline content box */}
                  <div className="p-4 bg-slate-950/80 border border-slate-800/60 rounded-xl space-y-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-[9px] font-mono font-bold bg-slate-900 text-slate-300 border border-slate-800 rounded">
                          {node.type}
                        </span>
                        <span className="text-xs text-white font-bold font-sans">{node.title}</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">{new Date(node.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">{node.description}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB: EPISODIC LEARNING (Previously tab learning) */}
      {activeTab === 'learning' && learningData && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl">
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Learning Engine Status</div>
              <div className="text-xl font-bold font-mono text-emerald-400">{learningData.learningStatus}</div>
            </div>
            <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl">
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Total Patterns Learned</div>
              <div className="text-2xl font-bold font-mono text-purple-400">{learningData.totalPatternsLearned}</div>
            </div>
            <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl">
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Events Indexed</div>
              <div className="text-2xl font-bold font-mono text-blue-400">{learningData.eventsProcessed}</div>
            </div>
            <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl">
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Entities Indexed</div>
              <div className="text-2xl font-bold font-mono text-amber-400">{learningData.entitiesIndexed}</div>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-lg font-bold font-sans text-white mb-6">Learned Organizational Patterns</h2>
            <div className="space-y-4">
              {learningData.patterns.length === 0 ? (
                <div className="text-slate-500 text-xs font-mono">No patterns discovered in episodic logs yet.</div>
              ) : (
                learningData.patterns.map((pat: any) => (
                  <div key={pat.patternId} className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded">
                        {pat.category}
                      </span>
                      <span className="text-xs font-mono text-emerald-400">Confidence: {(pat.confidence * 100).toFixed(0)}%</span>
                    </div>
                    <h3 className="text-base font-bold font-sans text-white">{pat.title}</h3>
                    <p className="text-xs text-slate-300 font-sans">{pat.description}</p>
                    <div className="text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-800 flex justify-between">
                      <span>Frequency: {pat.frequency}</span>
                      <span>Detected: {new Date(pat.detectedAt).toLocaleTimeString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB: PATTERN EXPLORER */}
      {activeTab === 'patterns' && (
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <h2 className="text-lg font-bold font-sans text-white mb-4">Pattern Intelligence Explorer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {patterns.length === 0 ? (
              <div className="text-slate-500 text-xs font-mono col-span-2">No static patterns catalogued.</div>
            ) : (
              patterns.map((pat) => (
                <div key={pat.patternId} className="p-5 bg-slate-900/80 border border-slate-800 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded">
                      {pat.category}
                    </span>
                    <span className="text-xs font-mono text-purple-300">ID: {pat.patternId}</span>
                  </div>
                  <div className="text-md font-bold text-white">{pat.title}</div>
                  <div className="text-xs text-slate-300">{pat.description}</div>
                  <div className="text-xs font-mono text-slate-400 space-y-1">
                    <div>Evidence items: {pat.evidence.length > 0 ? pat.evidence.join(', ') : 'None'}</div>
                    <div>Related Entities: {pat.relatedEntityIds.length}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB: FORECASTING (Previously decisions) */}
      {activeTab === 'decisions' && (
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold font-sans text-white">Decision Intelligence & Advisory Forecasting</h2>
            <span className="text-xs font-mono px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded">Advisory Only — Never Executes</span>
          </div>
          <div className="space-y-4">
            {decisions.length === 0 ? (
              <div className="text-slate-500 text-xs font-mono">No forecasted decisions available.</div>
            ) : (
              decisions.map((dec) => (
                <div key={dec.decisionId} className="p-5 bg-slate-900/80 border border-slate-800 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-white">{dec.title}</span>
                    <span className={`px-2 py-0.5 text-[10px] font-mono rounded ${
                      dec.implementationRisk === 'HIGH' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                    }`}>
                      Risk: {dec.implementationRisk}
                    </span>
                  </div>
                  <div className="text-xs text-purple-300 font-sans">Predicted Outcome: {dec.predictedOutcome}</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-800 text-xs font-mono">
                    <div>
                      <span className="text-slate-400">Missing Approvals:</span>{' '}
                      <span className="text-rose-300">{dec.missingApprovals.length > 0 ? dec.missingApprovals.join(', ') : 'None'}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Expected Bottlenecks:</span>{' '}
                      <span className="text-amber-300">{dec.expectedBottlenecks.length > 0 ? dec.expectedBottlenecks.join(', ') : 'None'}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB: TRAVERSABLE GRAPH */}
      {activeTab === 'graph' && graphData && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Node Selector Column */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h2 className="text-sm font-bold font-mono text-white uppercase tracking-wider">Institutional Graph Nodes</h2>
            <div className="text-xs font-mono text-slate-400">
              Total Nodes: {graphData.graphStatistics.totalEntities} | Edges: {graphData.graphStatistics.totalEdges}
            </div>
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
              {graphData.nodes.map((node: any) => (
                <div
                  key={node.id}
                  onClick={() => setSelectedEntityId(node.id)}
                  className={`p-3 rounded-xl border transition cursor-pointer ${
                    selectedEntityId === node.id 
                      ? 'bg-purple-950/40 border-purple-500/50 text-white' 
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-800 text-purple-300 rounded">
                      {node.type}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{node.state}</span>
                  </div>
                  <div className="text-xs font-bold font-sans truncate">{node.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Traversal Detail Column */}
          <div className="lg:col-span-2 space-y-6">
            {entityTraversal ? (
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div>
                    <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded">
                      {entityTraversal.focusEntity.type}
                    </span>
                    <h2 className="text-2xl font-bold font-sans text-white mt-1">{entityTraversal.focusEntity.label}</h2>
                    <div className="text-xs font-mono text-slate-400">ID: {entityTraversal.focusEntity.id}</div>
                  </div>
                  <div className="text-xs font-mono text-emerald-400">State: {entityTraversal.focusEntity.state}</div>
                </div>

                {/* Connected Nodes */}
                <div>
                  <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Connected Institutional Nodes ({entityTraversal.connectedNodes.length})</h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {entityTraversal.connectedNodes.map((conn: any, i: number) => (
                      <div 
                        key={i}
                        onClick={() => setSelectedEntityId(conn.id)}
                        className="p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer hover:border-purple-500 transition flex items-center justify-between"
                      >
                        <div>
                          <span className="text-[10px] font-mono text-purple-400 mr-2">[{conn.type}]</span>
                          <span className="text-xs text-white font-semibold">{conn.label}</span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-500">{conn.id}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Entity Events */}
                <div>
                  <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Episodic Event Ledger History ({entityTraversal.events.length})</h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {entityTraversal.events.map((ev: any, i: number) => (
                      <div key={i} className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono flex items-center justify-between">
                        <div>
                          <span className="text-purple-400 font-bold">{ev.eventType}</span>
                          <span className="text-slate-400 ml-2">Actor: {ev.actorPersonId}</span>
                        </div>
                        <span className="text-[10px] text-slate-500">{new Date(ev.timestamp).toLocaleTimeString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-16 text-center text-slate-400 bg-slate-900/40 border border-slate-800 rounded-2xl">
                <Network className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                <div className="text-sm font-mono text-white">Select a knowledge graph node to inspect institutional traversal.</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PHASE 6: AUTONOMOUS END-TO-END PIPELINE TAB */}
      {activeTab === 'autonomous' && (
        <div className="space-y-6">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-400" />
                <h2 className="text-xl font-bold text-white font-sans">Autonomous Executive Pipeline</h2>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Automated 8-step execution chain triggered upon Kernel Event creation: Event → Memory → Graph → Pattern → Reasoning → Decision → Calibration → Advisory Plan.
              </p>
            </div>
            <button
              onClick={async () => {
                setLoading(true);
                try {
                  const res = await fetch('/api/braqmind/pipeline/trigger', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({}) });
                  if (res.ok) setPipelineOutput(await res.json());
                } catch (e: any) { setError(e.message); }
                setLoading(false);
              }}
              className="px-4 py-2 text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-xl hover:bg-emerald-500/30 transition flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-emerald-400" />
              Trigger Pipeline Execution
            </button>
          </div>

          {pipelineOutput ? (
            <div className="space-y-6">
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-xs font-mono text-slate-400">Pipeline ID: {pipelineOutput.pipelineExecutionId}</span>
                  <span className="text-xs font-mono text-emerald-400">Status: 8/8 STAGES COMPLETED</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {pipelineOutput.stepsCompleted?.map((step: any, i: number) => (
                    <div key={i} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded">Stage {step.stepNumber}</span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div className="text-xs font-bold font-mono text-white">{step.stepName}</div>
                      <div className="text-[11px] text-slate-400">{step.summary}</div>
                    </div>
                  ))}
                </div>
              </div>

              {pipelineOutput.generatedAdvisoryPlan && (
                <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <h3 className="text-sm font-bold text-white font-sans flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-purple-400" />
                    Generated Advisory Plan: {pipelineOutput.generatedAdvisoryPlan.planId}
                  </h3>
                  <div className="text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono">
                    Goal: {pipelineOutput.generatedAdvisoryPlan.goal}
                  </div>
                  <div className="space-y-2">
                    {pipelineOutput.generatedAdvisoryPlan.tasks?.map((task: any, idx: number) => (
                      <div key={idx} className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono flex items-center justify-between">
                        <span className="text-purple-300 font-bold">[{task.taskId}] {task.description}</span>
                        <span className="text-slate-500 text-[10px]">Dep: {task.dependencyTaskId || 'None'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-16 text-center text-slate-400 bg-slate-900/40 border border-slate-800 rounded-2xl">
              <Zap className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <div className="text-sm font-mono text-white">Click "Trigger Pipeline Execution" to demonstrate the complete 8-stage execution chain.</div>
            </div>
          )}
        </div>
      )}

      {/* PHASE 6: EXECUTIVE CONTEXT ENGINE TAB */}
      {activeTab === 'context' && (
        <div className="space-y-6">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-white font-sans flex items-center gap-2">
                  <Brain className="w-5 h-5 text-cyan-400" />
                  Executive Context Engine
                </h2>
                <p className="text-xs text-slate-400 mt-1">Maintains persistent organizational state without recalculating full graph sweeps on every request.</p>
              </div>
              <span className="px-3 py-1 text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 rounded-xl font-bold">
                STATE: CACHED (ZERO RECALCULATION)
              </span>
            </div>

            {executiveContext && (
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Total Entities Indexed</div>
                  <div className="text-2xl font-bold font-mono text-white mt-1">{executiveContext.summary?.totalEntities}</div>
                </div>
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Critical Bottlenecks</div>
                  <div className="text-2xl font-bold font-mono text-rose-400 mt-1">{executiveContext.summary?.criticalBottlenecks}</div>
                </div>
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Health Score</div>
                  <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">{executiveContext.healthScore}%</div>
                </div>
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Learned Patterns</div>
                  <div className="text-2xl font-bold font-mono text-purple-400 mt-1">{executiveContext.learnedPatternCount}</div>
                </div>
              </div>
            )}
          </div>

          {/* Calibrated Recommendations with Confidence & Uncertainty */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white font-sans flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Confidence Calibrated Recommendations ({calibratedRecs.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {calibratedRecs.map((rec: any, idx: number) => (
                <div key={idx} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded">{rec.category}</span>
                    <span className="text-xs font-mono font-bold text-emerald-400">{rec.confidencePercentage}% Confidence</span>
                  </div>
                  <div className="text-sm font-bold text-white">{rec.title}</div>
                  <div className="text-xs text-slate-400">{rec.description}</div>
                  <div className="text-[11px] font-mono text-amber-300 bg-amber-500/10 p-2 rounded border border-amber-500/20">
                    Uncertainty: {rec.uncertainty?.marginDescription}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PHASE 6: CROSS-ORGANIZATION PATTERN COMPARISON TAB */}
      {activeTab === 'crossorg' && (
        <div className="space-y-6">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div>
              <h2 className="text-xl font-bold text-white font-sans flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-400" />
                Cross-Organization Pattern Comparison
              </h2>
              <p className="text-xs text-slate-400 mt-1">Cross-enclave comparative metrics generated strictly from existing Kernel DB datasets (Aerospace, Mining, Construction).</p>
            </div>

            {crossOrgReport && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {crossOrgReport.enclaves?.map((enc: any, i: number) => (
                  <div key={i} className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <span className="text-sm font-bold font-mono text-purple-300">{enc.enclaveName}</span>
                      <span className="text-xs font-mono text-slate-400">{enc.totalEntities} Entities</span>
                    </div>

                    <div className="space-y-2 text-xs font-mono">
                      <div className="flex justify-between text-slate-300">
                        <span>Resource Capacity Util:</span>
                        <span className="font-bold text-white">{enc.resourceCapacityUtilization}%</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Evidentiary Compliance:</span>
                        <span className="font-bold text-emerald-400">{enc.evidentiaryComplianceRate}%</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Contract Retainage Adherence:</span>
                        <span className="font-bold text-cyan-400">{enc.contractRetainageAdherence}%</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Active Invariant Violations:</span>
                        <span className={`font-bold ${enc.activeViolationCount > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>{enc.activeViolationCount}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PHASE 6: INSTITUTIONAL MEMORY REPLAY TAB */}
      {activeTab === 'replay' && (
        <div className="space-y-6">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div>
              <h2 className="text-xl font-bold text-white font-sans flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-400" />
                Institutional Memory Replay
              </h2>
              <p className="text-xs text-slate-400 mt-1">Reconstructs complete operational chain for any Decision: Events → Evidence → Reasoning → Plan → Outcome.</p>
            </div>

            {replayReport ? (
              <div className="space-y-4 bg-slate-950 p-5 rounded-2xl border border-slate-800 font-mono text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-purple-300 font-bold">Decision: {replayReport.decisionTitle} ({replayReport.decisionId})</span>
                  <span className="text-slate-400">Target: {replayReport.targetEntityId}</span>
                </div>

                <div className="space-y-3">
                  <div className="text-slate-300 font-bold text-xs uppercase tracking-wider text-amber-400">Replay Chain Reconstructed:</div>
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="text-emerald-400 font-bold">1. Events Recorded:</span> {replayReport.replayChain?.events?.length || 0} events
                  </div>
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="text-cyan-400 font-bold">2. Evidence Backing:</span> {replayReport.replayChain?.evidence?.length || 0} items
                  </div>
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="text-purple-400 font-bold">3. Reasoning Steps:</span> {replayReport.replayChain?.reasoning?.length || 0} steps
                  </div>
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="text-amber-400 font-bold">4. Advisory Plan Tasks:</span> {replayReport.replayChain?.plan?.tasks?.length || 0} tasks
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center text-slate-400 bg-slate-950 rounded-2xl border border-slate-800 text-xs font-mono">
                Memory Replay initializing...
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
