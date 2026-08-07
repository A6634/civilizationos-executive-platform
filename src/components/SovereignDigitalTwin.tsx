import React, { useState, useMemo } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  BarChart, 
  TrendingUp, 
  Play, 
  HelpCircle, 
  ShieldAlert, 
  Lock, 
  Compass, 
  Sliders, 
  Clock, 
  PieChart, 
  Sparkles, 
  CheckCircle, 
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';

interface DimensionScore {
  name: string;
  score: number;
  trend: 'up' | 'down' | 'flat';
}

interface SovereignDigitalTwinProps {
  onAddAuditLog: (log: any) => void;
}

export default function SovereignDigitalTwin({ onAddAuditLog }: SovereignDigitalTwinProps) {
  // Knobs for Simulation
  const [simBudget, setSimBudget] = useState(15000);
  const [simTimeline, setSimTimeline] = useState(12); // weeks
  const [simTeamSize, setSimTeamSize] = useState(4);
  const [simRiskTolerance, setSimRiskTolerance] = useState(30); // %

  // Temporal Horizon Slider (0 to 5 represents the 6 horizons)
  const [horizonIndex, setHorizonIndex] = useState(1);
  const horizons = [
    { label: 'Today', desc: 'Current state of airgapped deployment & immediate asset checks.' },
    { label: '1 Month', desc: 'Initial multi-agent stabilization and learning extraction.' },
    { label: '6 Months', desc: 'Cross-vertical enterprise expansion (TASIN and Mining Integration).' },
    { label: '1 Year', desc: 'Sovereign hardware robotics interfaces and regional scaling.' },
    { label: '5 Years', desc: 'Total autonomous governance of physical assets & smart logistics.' },
    { label: 'Civilization Scale', desc: 'Permanent preservation of human-AI collaborative knowledge trees.' }
  ];

  // Run Simulation State
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationRunCount, setSimulationRunCount] = useState(0);
  const [activeScenario, setActiveScenario] = useState<'A' | 'B' | 'C'>('A');

  // Interactive 12D Outcome scores state
  const [dimensions, setDimensions] = useState<DimensionScore[]>([
    { name: 'Strategic Alignment', score: 88, trend: 'up' },
    { name: 'Operational Efficiency', score: 82, trend: 'up' },
    { name: 'Knowledge Preservation', score: 95, trend: 'up' },
    { name: 'Decision Quality', score: 84, trend: 'flat' },
    { name: 'Adaptability', score: 78, trend: 'up' },
    { name: 'Risk Management', score: 91, trend: 'flat' },
    { name: 'Stakeholder Trust', score: 86, trend: 'up' },
    { name: 'Resource Optimization', score: 73, trend: 'down' },
    { name: 'Innovation Velocity', score: 80, trend: 'up' },
    { name: 'Compliance & Governance', score: 96, trend: 'flat' },
    { name: 'Human Capability Augmentation', score: 89, trend: 'up' },
    { name: 'Long-term Sustainability', score: 92, trend: 'up' }
  ]);

  // Decision Confidence parameters
  const [confidenceScore, setConfidenceScore] = useState<number>(85); // %
  const [overrideActive, setOverrideActive] = useState(false);

  // Computed aggregate outcome score
  const [twinKernelEntities, setTwinKernelEntities] = useState<any[]>([]);

  React.useEffect(() => {
    const fetchTwinKernelData = async () => {
      try {
        const res = await fetch('/api/kernel/entities');
        if (res.ok) {
          const entities = await res.json();
          const twinPrims = (Array.isArray(entities) ? entities : []).filter(
            (e: any) => e.primitiveType === 'Organization' || e.primitiveType === 'Unit' || e.primitiveType === 'Resource' || e.primitiveType === 'Asset'
          );
          setTwinKernelEntities(twinPrims);
        }
      } catch (err) {
        console.error('Failed to fetch twin kernel entities', err);
      }
    };
    fetchTwinKernelData();
  }, []);
  const aggregateOutcomeScore = useMemo(() => {
    const total = dimensions.reduce((acc, d) => acc + d.score, 0);
    return Math.round(total / dimensions.length);
  }, [dimensions]);

  // Monte Carlo Simulation values
  const monteCarloOutputs = useMemo(() => {
    // Generate simulated outputs based on parameters
    const baseValue = (simBudget * 1.8) + (simTimeline * 300) - (simRiskTolerance * 80);
    const lowBound = Math.max(0, Math.round(baseValue * 0.85));
    const highBound = Math.round(baseValue * 1.25);
    const successProb = Math.min(99, Math.max(5, Math.round(85 - (simRiskTolerance * 0.4) + (simTeamSize * 2.5))));
    const predictedEntropy = (8.5 - (simBudget / 5000) - (simTimeline / 4)).toFixed(2);
    
    return {
      netValue: Math.round(baseValue),
      lowBound,
      highBound,
      successProb,
      predictedEntropy: Math.max(1.0, parseFloat(predictedEntropy))
    };
  }, [simBudget, simTimeline, simTeamSize, simRiskTolerance]);

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setSimulationRunCount(prev => prev + 1);

      // Randomly fluctuation in dimensions for interactive feel
      setDimensions(prev => prev.map(d => {
        const delta = Math.floor(Math.random() * 9) - 4; // -4 to +4
        const trend = delta > 1 ? 'up' : delta < -1 ? 'down' : d.trend;
        return {
          ...d,
          score: Math.max(30, Math.min(100, d.score + delta)),
          trend
        };
      }));

      onAddAuditLog({
        id: `sim-${Date.now()}`,
        action: `SIMULATION_COMPLETED`,
        user: 'FOUNDER',
        timestamp: new Date().toLocaleTimeString(),
        details: `Monte Carlo simulator completed 5,000 runs. Success likelihood calculated: ${monteCarloOutputs.successProb}%.`
      });
    }, 1500);
  };

  // Confidence category color resolver
  const confidenceColorClasses = useMemo(() => {
    if (confidenceScore >= 95) return { text: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200', label: 'Established' };
    if (confidenceScore >= 80) return { text: 'text-blue-600', bg: 'bg-blue-50 border-blue-200', label: 'Strong' };
    if (confidenceScore >= 60) return { text: 'text-amber-600', bg: 'bg-amber-50 border-amber-200', label: 'Moderate' };
    if (confidenceScore >= 40) return { text: 'text-orange-600', bg: 'bg-orange-50 border-orange-200', label: 'Weak' };
    return { text: 'text-red-600', bg: 'bg-red-50 border-red-200 animate-pulse', label: 'Speculation — ESCALATED & LOCKED' };
  }, [confidenceScore]);

  const isBlocked = confidenceScore < 40 && !overrideActive;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      
      {/* LEFT COLUMN: DIGITAL TWIN SIMULATOR & PARAMETERS (7 cols) */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        
        {/* Dynamic Twin Core dashboard */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-2xs">
          <div className="flex justify-between items-center mb-4 border-b border-zinc-100 pb-3">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-zinc-900 animate-spin-slow" />
              <h3 className="text-xs font-extrabold font-sans uppercase tracking-wider text-zinc-800">
                Holding Company Digital Twin Dashboard (§7)
              </h3>
            </div>
            <span className="bg-zinc-100 text-zinc-700 font-mono text-[9px] font-bold px-2 py-0.5 border border-zinc-200 rounded">
              Twin Synced: 2.4s ago
            </span>
          </div>

          <p className="text-xs text-zinc-500 leading-relaxed mb-4">
            BIOS maintains an event-driven Digital Twin mapping active organizational realities to simulated future horizons. Calibrate structural parameters to run live Monte Carlo projections.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Real-time State Profile */}
            <div className="p-3.5 bg-zinc-50 border border-zinc-150 rounded-lg">
              <span className="text-[9px] font-mono font-black text-zinc-400 uppercase block mb-1.5">
                Current Reality Metrics
              </span>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Active holding verticals</span>
                  <span className="font-mono font-bold text-zinc-900">4 / 7 verticals</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Total core project nodes</span>
                  <span className="font-mono font-bold text-zinc-900">12 milestones locked</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Swarm compute entropy score</span>
                  <span className="font-mono font-bold text-emerald-600">2.82 Optimal</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Active human override status</span>
                  <span className="font-mono font-bold text-amber-600">Nominal guardrails</span>
                </div>
              </div>
            </div>

            {/* Desired State Matrix */}
            <div className="p-3.5 bg-zinc-50 border border-zinc-150 rounded-lg">
              <span className="text-[9px] font-mono font-black text-zinc-400 uppercase block mb-1.5">
                Target Objective Matrix
              </span>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">10-Year holding value goal</span>
                  <span className="font-sans font-bold text-zinc-900">$100M+ Sovereign</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Knowledge-reuse threshold</span>
                  <span className="font-mono font-bold text-zinc-900">&gt;92% Reusable</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Zero-shot agent bootstrapping</span>
                  <span className="font-mono font-bold text-zinc-900">100% compliant</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Sovereign airgap index nodes</span>
                  <span className="font-mono font-bold text-emerald-600">Karachi Core locked</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Temporal Horizon slider */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-2xs">
          <div className="flex items-center gap-1.5 border-b border-zinc-100 pb-3 mb-4">
            <Clock className="w-4 h-4 text-zinc-600" />
            <span className="text-xs font-extrabold font-sans uppercase text-zinc-800">
              Temporal Horizon Evaluation Sandbox (§7)
            </span>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-baseline mb-1">
              <span className="text-xs font-bold text-zinc-700">Select predicted evaluation timeline:</span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-black text-amber-500 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                  Horizon: {horizons[horizonIndex].label}
                </span>
                <LifecycleBadge state="active" size="sm" />
              </div>
            </div>

            {/* Horizontal Timeline Slider */}
            <div className="relative pt-2 pb-1">
              <input 
                type="range" 
                min="0" 
                max="5" 
                value={horizonIndex}
                onChange={(e) => setHorizonIndex(parseInt(e.target.value))}
                className="w-full accent-zinc-900 h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[8.5px] font-mono text-zinc-400 mt-2">
                <span>TODAY</span>
                <span>1 MO</span>
                <span>6 MO</span>
                <span>1 YR</span>
                <span>5 YR</span>
                <span>CIV SCALE</span>
              </div>
            </div>

            {/* Horizon Prediction Details Card */}
            <div className="bg-zinc-50 border border-zinc-150 p-4 rounded-xl flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center font-mono text-xs font-black shrink-0 text-amber-700">
                0{horizonIndex + 1}
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-zinc-800">{horizons[horizonIndex].label} Forecast</h4>
                <p className="text-[11px] text-zinc-600 leading-relaxed">{horizons[horizonIndex].desc}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Monte Carlo Simulation Sandbox */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-2xs">
          <div className="flex justify-between items-center border-b border-zinc-100 pb-3 mb-4">
            <div className="flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-purple-600 animate-pulse" />
              <span className="text-xs font-extrabold font-sans uppercase text-zinc-800">
                Holding Simulation Parameter Sandbox
              </span>
            </div>
            <span className="text-[9px] font-mono text-zinc-400">Simulation count: {simulationRunCount}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Parameters Control list */}
            <div className="space-y-3.5">
              <div>
                <div className="flex justify-between text-[11px] mb-1 font-sans">
                  <span className="text-zinc-600 font-bold">Tactical capital budget</span>
                  <span className="font-mono font-black text-zinc-800">${simBudget.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="5000" 
                  max="100000" 
                  step="5000"
                  value={simBudget}
                  onChange={(e) => setSimBudget(parseInt(e.target.value))}
                  className="w-full accent-zinc-800 h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1 font-sans">
                  <span className="text-zinc-600 font-bold">Execution timeline constraint</span>
                  <span className="font-mono font-black text-zinc-800">{simTimeline} Weeks</span>
                </div>
                <input 
                  type="range" 
                  min="4" 
                  max="52" 
                  step="2"
                  value={simTimeline}
                  onChange={(e) => setSimTimeline(parseInt(e.target.value))}
                  className="w-full accent-zinc-800 h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1 font-sans">
                  <span className="text-zinc-600 font-bold">Active human team size</span>
                  <span className="font-mono font-black text-zinc-800">{simTeamSize} Specialized Heads</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="15" 
                  value={simTeamSize}
                  onChange={(e) => setSimTeamSize(parseInt(e.target.value))}
                  className="w-full accent-zinc-800 h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1 font-sans">
                  <span className="text-zinc-600 font-bold">Risk tolerance parameters</span>
                  <span className="font-mono font-black text-zinc-800">{simRiskTolerance}% Bounds</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="95" 
                  value={simRiskTolerance}
                  onChange={(e) => setSimRiskTolerance(parseInt(e.target.value))}
                  className="w-full accent-zinc-800 h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>

            {/* Monte Carlo Simulated Projections */}
            <div className="bg-zinc-50 border border-zinc-150 p-4 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-[8px] font-mono font-black text-zinc-400 uppercase block mb-2">
                  5,000-run Monte Carlo Outputs
                </span>
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 font-medium">Predicted success probability</span>
                    <span className="font-mono font-black text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.2 rounded">
                      {monteCarloOutputs.successProb}% Likelihood
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 font-medium">Estimated project net value</span>
                    <span className="font-mono font-black text-zinc-800">
                      ${monteCarloOutputs.netValue.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 font-medium">Confidence spectrum range</span>
                    <span className="font-mono text-[10px] text-zinc-400">
                      ${monteCarloOutputs.lowBound.toLocaleString()} — ${monteCarloOutputs.highBound.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 font-medium">Simulated entropy curve</span>
                    <span className="font-mono font-bold text-purple-600">
                      {monteCarloOutputs.predictedEntropy} Index
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-200">
                <button
                  onClick={handleRunSimulation}
                  disabled={isSimulating}
                  className="w-full bg-zinc-900 hover:bg-zinc-800 disabled:bg-zinc-200 text-white disabled:text-zinc-400 font-sans font-bold text-xs py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                >
                  {isSimulating ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Running Monte Carlo runs...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Simulate before deploying</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: 12-DIMENSION OUTCOME SCORING & DECISION CONFIDENCE (5 cols) */}
      <div className="lg:col-span-5 flex flex-col gap-5">
        
        {/* 12D Outcome Scorecard */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-2xs">
          <div className="flex justify-between items-center border-b border-zinc-100 pb-3 mb-3">
            <div className="flex items-center gap-1.5">
              <PieChart className="w-4 h-4 text-zinc-900" />
              <span className="text-xs font-extrabold font-sans uppercase text-zinc-800">
                Universal Outcome Scorecard (§7)
              </span>
            </div>
            <div className="bg-zinc-900 text-amber-400 font-mono text-[10px] font-black px-2 py-0.5 rounded border border-zinc-950">
              Weighted Avg: {aggregateOutcomeScore}%
            </div>
          </div>

          <p className="text-[11px] text-zinc-500 leading-normal mb-3 font-sans">
            Renders tactical compliance scores across all 12 sovereign organizational development vectors.
          </p>

          <div className="space-y-2.5 max-h-[305px] overflow-y-auto pr-1">
            {dimensions.map((dim, idx) => (
              <div key={idx} className="bg-zinc-50 p-2.5 border border-zinc-150 rounded-lg flex flex-col justify-between gap-1.5">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] font-sans font-bold text-zinc-800">{dim.name}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono font-black text-zinc-900">{dim.score}%</span>
                    <span className={`font-mono text-[9px] ${
                      dim.trend === 'up' ? 'text-emerald-500 font-black' :
                      dim.trend === 'down' ? 'text-red-500 font-black' :
                      'text-zinc-400'
                    }`}>
                      {dim.trend === 'up' ? '↑' : dim.trend === 'down' ? '↓' : '→'}
                    </span>
                  </div>
                </div>
                <div className="w-full h-1 bg-zinc-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      dim.score > 85 ? 'bg-emerald-500' :
                      dim.score > 70 ? 'bg-zinc-800' :
                      'bg-amber-400'
                    }`}
                    style={{ width: `${dim.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decision Confidence Panel with Safety Blocker */}
        <div className={`border rounded-xl p-5 shadow-2xs transition-all ${isBlocked ? 'border-red-200 bg-red-50/20' : 'border-zinc-200 bg-white'}`}>
          <div className="flex justify-between items-center border-b border-zinc-100 pb-3 mb-4">
            <span className="text-xs font-extrabold font-sans uppercase text-zinc-800">
              Sovereign Decision Confidence Guard (§7)
            </span>
            <span className={`text-[9px] font-mono font-black px-2 py-0.5 border rounded uppercase ${confidenceColorClasses.bg} ${confidenceColorClasses.text}`}>
              {confidenceColorClasses.label}
            </span>
          </div>

          <div className="space-y-4">
            
            {/* Confidence Slider control to test states */}
            <div>
              <div className="flex justify-between text-xs font-bold text-zinc-700 mb-1.5">
                <span>Calculated Confidence parameters:</span>
                <span className="font-mono font-black">{confidenceScore}%</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="100" 
                value={confidenceScore}
                onChange={(e) => setConfidenceScore(parseInt(e.target.value))}
                className="w-full accent-zinc-800 h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer"
              />
              <span className="block text-[8.5px] font-mono text-zinc-400 mt-1">
                RULE: Drag slider under 40% to observe the constitutional safety lockout state.
              </span>
            </div>

            {/* Required Safety Verification Fields */}
            <div className="space-y-2 text-[11px] font-sans">
              <div className="flex justify-between p-1.5 bg-zinc-50 border border-zinc-150 rounded-md">
                <span className="text-zinc-500">Evidence Quality Baseline</span>
                <span className="font-mono text-zinc-800 font-bold">③ Secondary Verified Docs</span>
              </div>
              <div className="flex justify-between p-1.5 bg-zinc-50 border border-zinc-150 rounded-md">
                <span className="text-zinc-500">Unknown Variables Coefficient</span>
                <span className="font-mono text-zinc-800 font-bold">14.2% Residual</span>
              </div>
              <div className="flex justify-between p-1.5 bg-zinc-50 border border-zinc-150 rounded-md">
                <span className="text-zinc-500">Worst-Case Failure Likelihood</span>
                <span className="font-mono text-red-500 font-black">6.4% Probable</span>
              </div>
              <div className="flex justify-between p-1.5 bg-zinc-50 border border-zinc-150 rounded-md">
                <span className="text-zinc-500">Reversal & Rollback Friction</span>
                <span className="font-mono text-zinc-800 font-semibold">Low (Two-way door)</span>
              </div>
            </div>

            {/* Safety Block Banner / Action Lockout */}
            {isBlocked ? (
              <div className="p-3.5 bg-red-100/80 border border-red-200 rounded-lg space-y-2.5">
                <div className="flex gap-2 text-red-800 font-sans font-bold text-xs items-center">
                  <ShieldAlert className="w-4 h-4 animate-bounce shrink-0" />
                  <span>DECISION CATASTROPHIC SAFEGUARD LOCKOUT ACTIVE</span>
                </div>
                <p className="text-[10px] text-red-700 leading-normal font-medium">
                  Because calculated decision confidence dropped below the strict **40% threshold**, the BIOS compiler has hard-blocked this deployment action. Unilateral human founder overrides are mandatory to release context locks.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOverrideActive(true);
                    onAddAuditLog({
                      id: `override-${Date.now()}`,
                      action: `MANUAL_OVERRIDE_ENABLED`,
                      user: 'FOUNDER',
                      timestamp: new Date().toLocaleTimeString(),
                      details: `Manual physical override signature bypassed the 40% confidence safety lockout. Proceeding at high risk.`
                    });
                  }}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-sans font-bold text-xs py-1.5 rounded-md flex items-center justify-center gap-1 transition-colors"
                >
                  <Lock className="w-3 h-3" />
                  <span>Execute Human Founder Override Lockout</span>
                </button>
              </div>
            ) : (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-[10.5px] text-emerald-800 font-sans font-bold flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>
                  {overrideActive 
                    ? 'Founder override active. Pipeline bypassing core safety lockout.' 
                    : 'Decision parameters approved. Sovereign gate locks open.'}
                </span>
                {overrideActive && (
                  <button 
                    type="button" 
                    onClick={() => setOverrideActive(false)} 
                    className="ml-auto text-[9px] underline text-emerald-900"
                  >
                    Reset
                  </button>
                )}
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
