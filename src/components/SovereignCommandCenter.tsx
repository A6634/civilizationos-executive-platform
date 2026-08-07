import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { 
  Users, 
  Sliders, 
  Network, 
  TrendingUp, 
  Database, 
  Activity, 
  Cpu, 
  ShieldAlert, 
  Sparkles, 
  Zap, 
  ArrowUpRight, 
  ShieldCheck, 
  RefreshCw,
  Coins
} from 'lucide-react';
import { motion } from 'motion/react';

export default function SovereignCommandCenter() {
  const { navigateTo, protocolMode } = useNavigation();
  const [entropy, setEntropy] = useState(34.2);
  const [entropyTrend, setEntropyTrend] = useState<'up' | 'down'>('down');
  const [activeThreads, setActiveThreads] = useState(5);
  const [cpuLoad, setCpuLoad] = useState(42);
  const [liveEventCount, setLiveEventCount] = useState(1092);

  // Dynamic state generator simulating real-time activity
  useEffect(() => {
    const timer = setInterval(() => {
      // Simulate slight variances in system metrics
      setCpuLoad(prev => Math.min(Math.max(prev + (Math.random() * 8 - 4), 28), 74));
      setEntropy(prev => {
        const delta = Math.random() * 2.4 - 1.2;
        const next = Math.min(Math.max(prev + delta, 15), 65);
        setEntropyTrend(delta > 0 ? 'up' : 'down');
        return next;
      });
      setActiveThreads(prev => Math.min(Math.max(prev + (Math.random() > 0.75 ? (Math.random() > 0.5 ? 1 : -1) : 0), 3), 12));
      setLiveEventCount(prev => prev + Math.floor(Math.random() * 3));
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // Theme accents based on global Mode Selector
  const modeTheme = React.useMemo(() => {
    switch (protocolMode) {
      case 'alpha':
        return {
          border: 'border-blue-500/30',
          accent: 'text-blue-500',
          bg: 'bg-blue-50/10',
          glow: 'shadow-[0_0_15px_rgba(59,130,246,0.1)]',
          badge: 'bg-blue-500/10 text-blue-500 border-blue-500/20'
        };
      case 'beta':
        return {
          border: 'border-emerald-500/30',
          accent: 'text-emerald-500',
          bg: 'bg-emerald-50/10',
          glow: 'shadow-[0_0_15px_rgba(16,185,129,0.1)]',
          badge: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
        };
      case 'gamma':
        return {
          border: 'border-rose-500/30',
          accent: 'text-rose-500',
          bg: 'bg-rose-50/10',
          glow: 'shadow-[0_0_15px_rgba(244,63,94,0.1)]',
          badge: 'bg-rose-500/10 text-rose-500 border-rose-500/20'
        };
    }
  }, [protocolMode]);

  // Sample real-time events that link directly to Event Bus with Focus
  const recentEvents = [
    { id: 'EV-3091', time: '14:32:01.092', type: 'COGNITIVE_PIPELINE_INIT', agent: 'Sovereign-CEO', desc: 'RF Attenuation challenge initialized', hash: 'sha256-48c90f' },
    { id: 'EV-3092', time: '14:32:02.155', type: 'VECTOR_DB_SEMANTIC_QUERY', agent: 'Sovereign-CKO', desc: 'Induction 75kHz semantic query matches', hash: 'sha256-91e0a2' },
    { id: 'EV-3093', time: '14:32:02.820', type: 'COGNITIVE_GATE_VERIFIED', agent: 'Sovereign-CTO', desc: 'Systems Thinking Gate parsed green', hash: 'sha256-fa312b' },
    { id: 'EV-3094', time: '14:32:03.411', type: 'LEDGER_AUDIT_LOG_COMMIT', agent: 'Sovereign-CFO', desc: 'Committed state transition log', hash: 'sha256-ee221a' },
    { id: 'EV-3095', time: '14:32:03.955', type: 'CONSTITUTION_DRIFT_SCAN', agent: 'Sovereign-CISO', desc: 'AST linter verification completed', hash: 'sha256-ab39d1' }
  ];

  const modules = [
    {
      title: 'Swarm Command',
      metric: `${activeThreads} Active Agents`,
      status: 'STABLE',
      desc: 'Sovereign operational swarm and automated agent orchestration panel.',
      icon: Users,
      path: '/swarm',
      color: 'border-amber-200 hover:border-amber-400 bg-amber-50/10 text-amber-600'
    },
    {
      title: 'Digital Twin',
      metric: '94.2% Similarity',
      status: 'SIMULATING',
      desc: 'Multivariate simulation, risk cascading models, and future scenario builders.',
      icon: Sliders,
      path: '/cognitive/twin',
      color: 'border-blue-200 hover:border-blue-400 bg-blue-50/10 text-blue-600'
    },
    {
      title: 'Civilization Graph',
      metric: '320 Nodes Deployed',
      status: 'ACTIVE',
      desc: 'Complex multi-level systemic relationships, organizations, and dependencies.',
      icon: Network,
      path: '/graph',
      color: 'border-emerald-200 hover:border-emerald-400 bg-emerald-50/10 text-emerald-600'
    },
    {
      title: '12D Outcome Scorecard',
      metric: '98% Compliance Avg',
      status: 'VALIDATED',
      desc: 'Canonical strategic outcome scoring across 12-dimensional benchmarks.',
      icon: TrendingUp,
      path: '/cognitive/scorecard',
      color: 'border-purple-200 hover:border-purple-400 bg-purple-50/10 text-purple-600'
    },
    {
      title: 'Memory Browser',
      metric: 'GDPR Decrypted',
      status: 'SECURE',
      desc: 'Unified epistemic archive, expert policies, and historical decision ledger.',
      icon: Database,
      path: '/memory',
      color: 'border-cyan-200 hover:border-cyan-400 bg-cyan-50/10 text-cyan-600'
    },
    {
      title: 'Event Bus Explorer',
      metric: `${liveEventCount} Logs Broadcast`,
      status: 'BROADCASTING',
      desc: 'Sovereign cryptographic feed with deterministic SHA-256 integrity checks.',
      icon: Activity,
      path: '/events',
      color: 'border-rose-200 hover:border-rose-400 bg-rose-50/10 text-rose-600'
    }
  ];

  return (
    <div id="sovereign-command-center" className="flex flex-col gap-6 w-full animate-fade-in">
      {/* Top Welcome Title Banner */}
      <div className={`p-5 rounded-2xl bg-zinc-950 text-white border ${modeTheme.border} ${modeTheme.glow} relative overflow-hidden`}>
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Cpu className="w-40 h-40 text-amber-400 animate-spin-slow" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${modeTheme.badge}`}>
                Active Protocol: {protocolMode.toUpperCase()}
              </span>
              <span className="bg-amber-400/10 text-amber-400 border border-amber-400/30 text-[9px] font-mono font-bold px-2 py-0.5 rounded">
                SECURE HARDWARE ENCLAVE
              </span>
            </div>
            <h1 className="text-lg font-sans font-black text-white mt-2 tracking-tight uppercase">
              Sovereign Command Center
            </h1>
            <p className="text-xs text-zinc-400 leading-normal max-w-xl mt-1">
              Welcome back, C-Suite Operator. The CivilizationOS autonomous network is processing. Live synchronization active for holding entity <strong>AS-GROUP Compliance Node</strong>.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 p-3 rounded-xl shrink-0">
            <Zap className="w-5 h-5 text-amber-400 animate-pulse" />
            <div className="text-left">
              <span className="block text-[8px] font-mono text-zinc-500 uppercase">Telemetry Signal</span>
              <span className="text-xs font-mono font-bold text-emerald-400">142.102 MHz LOCKED</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* LEFT COLUMN: QUICK STATS & HEALTH & DIRECTIVES */}
        <div className="flex flex-col gap-5 lg:col-span-1">
          
          {/* Quick Metrics Bar */}
          <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-2xs">
            <h3 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100 pb-2 mb-3">
              Quick Telemetry Stats
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-sans">
                <span className="text-zinc-500 font-medium">Active Orgs Deployed</span>
                <span className="font-mono font-bold text-zinc-900">7 Node Groups</span>
              </div>
              <div className="flex justify-between items-center text-xs font-sans">
                <span className="text-zinc-500 font-medium">Synthesized Agents</span>
                <span className="font-mono font-bold text-zinc-900">147 Instances</span>
              </div>
              <div className="flex justify-between items-center text-xs font-sans">
                <span className="text-zinc-500 font-medium">Signal Frequency Throughput</span>
                <span className="font-mono font-bold text-zinc-900">12 msg/min</span>
              </div>
              <div className="pt-2 border-t border-zinc-100 flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Entropy Trend</span>
                <div className="flex items-center gap-1">
                  <span className="font-mono font-bold text-xs text-zinc-900">{entropy.toFixed(1)}%</span>
                  {entropyTrend === 'down' ? (
                    <span className="text-[10px] font-mono font-bold text-emerald-500">↓ Stable</span>
                  ) : (
                    <span className="text-[10px] font-mono font-bold text-amber-500">↑ Shift</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Active Directives Widget */}
          <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-2xs">
            <h3 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100 pb-2 mb-3">
              Active Executive Directives
            </h3>
            <div className="space-y-3">
              <div className="p-2.5 bg-rose-50/50 hover:bg-rose-50 border border-rose-100 rounded-lg flex gap-2 cursor-pointer transition-colors" onClick={() => navigateTo('/constitution')}>
                <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5 animate-pulse" />
                <div className="min-w-0">
                  <span className="text-[8px] font-mono text-rose-600 font-bold uppercase block">[DIR-401] CRITICAL</span>
                  <p className="text-[10.5px] font-sans font-bold text-zinc-800 leading-tight">Verify Control Loop airgap</p>
                  <p className="text-[9.5px] text-zinc-500 leading-normal line-clamp-2 mt-0.5">CTO flag: Telemetry signal fluctuation. Enforce immediate sub-100kHz induction mesh.</p>
                </div>
              </div>

              <div className="p-2.5 bg-zinc-50 hover:bg-zinc-100/70 border border-zinc-200 rounded-lg flex gap-2 cursor-pointer transition-colors" onClick={() => navigateTo('/constitution')}>
                <Sparkles className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="text-[8px] font-mono text-zinc-500 font-bold uppercase block">[DIR-402] ROUTINE</span>
                  <p className="text-[10.5px] font-sans font-bold text-zinc-800 leading-tight">Enforce AST type verification</p>
                  <p className="text-[9.5px] text-zinc-500 leading-normal line-clamp-2 mt-0.5">Tasin core compiler: flag any student submissions with "as any" keywords.</p>
                </div>
              </div>
            </div>
          </div>

          {/* System Health Dot Monitors */}
          <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-2xs">
            <h3 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100 pb-2 mb-3">
              Sovereign Health Monitor
            </h3>
            <div className="grid grid-cols-2 gap-3.5">
              {[
                { name: 'Sovereign Kernel', status: 'OK', color: 'bg-emerald-500' },
                { name: 'Ontology Graph', status: 'OK', color: 'bg-emerald-500' },
                { name: 'Memory Decrypt', status: 'OK', color: 'bg-emerald-500' },
                { name: 'Event bus feed', status: 'OK', color: 'bg-emerald-500' },
                { name: 'Constitution AST', status: 'OK', color: 'bg-emerald-500' },
                { name: 'Economic Ledger', status: 'OK', color: 'bg-emerald-500' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between bg-zinc-50 border border-zinc-150 p-2 rounded-lg">
                  <span className="text-[10px] font-sans font-semibold text-zinc-600">{item.name}</span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className={`w-1.5 h-1.5 rounded-full ${item.color}`}></span>
                    <span className="text-[9px] font-mono font-bold text-zinc-500">{item.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN (2 cols): LIVE MODULE PREVIEWS & ACTIVITY FEED */}
        <div className="flex flex-col gap-5 lg:col-span-2">
          
          {/* Active Module Previews Grid */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xs font-sans font-bold text-zinc-800 uppercase tracking-wider">
                Integrated Sovereign Modules
              </h2>
              <span className="text-[10px] font-mono text-zinc-400 italic">Within 1-Click Access</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {modules.map((m, idx) => {
                const Icon = m.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => navigateTo(m.path)}
                    className="w-full text-left bg-white border border-zinc-200 hover:border-zinc-800 p-4 rounded-xl shadow-2xs transition-all hover:shadow-xs hover:translate-y-[-1px] flex flex-col justify-between h-[155px] group cursor-pointer"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-2.5">
                        <div className={`p-1.5 rounded-lg border ${m.color} shrink-0`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono font-bold text-zinc-700">{m.metric}</span>
                          <span className="text-[8px] font-mono font-bold bg-zinc-100 text-zinc-500 border border-zinc-250/50 px-1 py-0.2 rounded-full uppercase tracking-wider">
                            {m.status}
                          </span>
                        </div>
                      </div>
                      <h3 className="font-sans font-black text-xs uppercase tracking-tight text-zinc-950 group-hover:text-amber-600 transition-colors">
                        {m.title}
                      </h3>
                      <p className="text-[10.5px] text-zinc-500 leading-normal mt-1 line-clamp-2">
                        {m.desc}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-1.5 text-[9px] font-mono text-zinc-400 group-hover:text-zinc-900 transition-colors mt-2">
                      <span>Launch module</span>
                      <ArrowUpRight className="w-3 h-3 transform group-hover:translate-x-0.5 group-hover:translate-y-[-0.5px] transition-transform" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recent Activity Live Feed */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-2xs">
            <div className="flex justify-between items-center border-b border-zinc-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                <h3 className="text-xs font-bold font-sans uppercase tracking-wider text-zinc-900">
                  Epistemic Live Action Stream
                </h3>
              </div>
              <span className="text-[10px] font-mono text-zinc-400">Showing last 5 events</span>
            </div>

            <div className="space-y-2.5">
              {recentEvents.map((ev) => (
                <button
                  key={ev.id}
                  onClick={() => navigateTo('/events', ev.id)}
                  className="w-full flex items-center justify-between p-3 bg-zinc-50 hover:bg-zinc-100/70 rounded-xl border border-zinc-150 text-left transition-all group cursor-pointer"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="p-1 rounded bg-zinc-900 text-amber-400 font-mono text-[8px] font-black shrink-0 mt-0.5 border border-zinc-950">
                      EV
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-sans font-bold text-xs text-zinc-800">{ev.type}</span>
                        <span className="text-[8px] font-mono font-bold bg-amber-50 border border-amber-200 text-amber-800 px-1.5 rounded uppercase">
                          {ev.agent}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-500 mt-0.5 leading-relaxed truncate">
                        {ev.desc}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end shrink-0 ml-3">
                    <span className="text-[10px] font-mono text-zinc-400 group-hover:text-zinc-700 transition-colors font-semibold">
                      {ev.id}
                    </span>
                    <span className="text-[9px] font-mono text-zinc-400 mt-0.5">
                      {ev.time}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
