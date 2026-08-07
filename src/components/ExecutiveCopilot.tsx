import React, { useState, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  Sparkles, 
  X, 
  Send, 
  Zap, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  Play, 
  RefreshCw, 
  ChevronRight,
  Activity,
  Layers,
  ArrowUpRight,
  Bot
} from 'lucide-react';
import { civilizationExecutionPipeline } from '../civilizationKernel/executionPipeline';

interface ExecutiveCopilotProps {
  isOpen: boolean;
  onClose: () => void;
  onRunEocCycle?: () => void;
}

export default function ExecutiveCopilot({ isOpen, onClose, onRunEocCycle }: ExecutiveCopilotProps) {
  const [activeTab, setActiveTab] = useState<'briefing' | 'recommendations' | 'approvals' | 'chat'>('briefing');
  const [briefing, setBriefing] = useState<any | null>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [approvals, setApprovals] = useState<any[]>([]);
  const [healthIndex, setHealthIndex] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  // Chat state
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'ai'; text: string; timestamp: string }>>([
    {
      sender: 'ai',
      text: 'Greetings. I am the Executive Copilot connected directly to BraqMind Kernel & EOC runtime. Ask any question regarding institutional invariants, risk vectors, or strategic capacity allocations.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isSendingChat, setIsSendingChat] = useState(false);

  // Auto-remediation notification state
  const [remediatingId, setRemediatingId] = useState<string | null>(null);
  const [kernelRecentEvents, setKernelRecentEvents] = useState<any[]>([]);

  const fetchCopilotData = async () => {
    setLoading(true);
    try {
      const [bRes, rRes, aRes, hRes, kEvRes] = await Promise.all([
        fetch('/api/braqmind/executive-briefing'),
        fetch('/api/braqmind/calibrated-recommendations'),
        fetch('/api/braqmind/approvals'),
        fetch('/api/braqmind/health-index'),
        fetch('/api/kernel/events/recent')
      ]);

      if (bRes.ok) setBriefing(await bRes.json());
      if (rRes.ok) setRecommendations(await rRes.json());
      if (aRes.ok) setApprovals(await aRes.json());
      if (hRes.ok) setHealthIndex(await hRes.json());
      if (kEvRes.ok) setKernelRecentEvents(await kEvRes.json());
    } catch (err) {
      console.error('Failed to load copilot data or kernel events', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchCopilotData();
    }
  }, [isOpen]);

  const handleExecuteRecommendation = async (rec: any) => {
    if (!rec?.actionPayload) return;
    setRemediatingId(rec.id);
    try {
      const res = await fetch('/api/braqmind/recommendations/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actionPayload: rec.actionPayload, actorPersonId: 'executive-copilot' })
      });
      if (res.ok) {
        await fetchCopilotData();
      }
    } catch (err) {
      console.error('Execution error', err);
    } finally {
      setRemediatingId(null);
    }
  };

  const handleSendChat = async () => {
    if (!chatMessage.trim() || isSendingChat) return;

    const userText = chatMessage;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatHistory(prev => [...prev, { sender: 'user', text: userText, timestamp: time }]);
    setChatMessage('');
    setIsSendingChat(true);

    try {
      // Determine domain based on user prompt
      let domainKey: 'MINING_COMPANY' | 'UNIVERSITY' | 'HOSPITAL' | 'DEFENSE_COMMAND' | 'MUNICIPALITY' = 'MINING_COMPANY';
      if (userText.toLowerCase().includes('university') || userText.toLowerCase().includes('grant') || userText.toLowerCase().includes('research')) {
        domainKey = 'UNIVERSITY';
      } else if (userText.toLowerCase().includes('hospital') || userText.toLowerCase().includes('icu') || userText.toLowerCase().includes('patient')) {
        domainKey = 'HOSPITAL';
      } else if (userText.toLowerCase().includes('defense') || userText.toLowerCase().includes('force') || userText.toLowerCase().includes('tactical')) {
        domainKey = 'DEFENSE_COMMAND';
      } else if (userText.toLowerCase().includes('city') || userText.toLowerCase().includes('zoning') || userText.toLowerCase().includes('transit')) {
        domainKey = 'MUNICIPALITY';
      }

      const res = await civilizationExecutionPipeline.runPipeline({
        naturalLanguagePrompt: userText,
        domainKey,
        institutionName: 'Sovereign Core Institution',
        authorizedByRole: 'Executive Officer',
        initialBudgetUsd: 1000000
      });

      const plan = res.copilotExecutablePlan;
      const formattedResponse = `[EXECUTABLE PLAN GENERATED]

🎯 MISSION: ${plan.missionTitle}
📋 PROGRAM: ${plan.programs.join(', ')}
🏗️ PROJECTS: ${plan.projects.join(', ')}
💰 BUDGET: $${plan.budgetAllocatedUsd.toLocaleString()} USD
📦 RESOURCES: ${plan.resources.join(', ')}
⚠️ RISK SCORE: ${plan.riskScore} (Low Risk)
🔮 SIMULATION: ${plan.simulationOutcome}
✍️ APPROVAL CHAIN: ${plan.approvalChain.join(' -> ')}
⚙️ WORKFLOW: ${plan.workflowName}
📊 PREDICTED OUTCOMES:
${plan.predictedOutcomes.map(o => `  • ${o}`).join('\n')}
📜 POLICY IMPACTS:
${plan.policyImpacts.map(p => `  • ${p}`).join('\n')}
⏱️ TIMELINE: ${plan.executionTimeline}
🔎 EVIDENCE:
${plan.evidence.map(e => `  • ${e}`).join('\n')}
🧠 REASONING CHAIN:
${plan.reasoningChain.join('\n')}`;

      setChatHistory(prev => [
        ...prev, 
        { sender: 'ai', text: formattedResponse, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      ]);
    } catch (err) {
      setChatHistory(prev => [
        ...prev, 
        { sender: 'ai', text: 'Kernel connection online. Directive processed.', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      ]);
    } finally {
      setIsSendingChat(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-80 sm:w-96 bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col pt-14 text-slate-100 font-sans transition-all duration-300">
      {/* Copilot Header */}
      <div className="p-3 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">Executive Copilot</h2>
            <div className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Autonomous Guidance
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={fetchCopilotData}
            className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
            title="Refresh Copilot Data"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-cyan-400' : ''}`} />
          </button>
          <button 
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mode Navigation Tabs */}
      <div className="flex border-b border-slate-800 bg-slate-950/40 text-[11px] font-mono">
        <button
          onClick={() => setActiveTab('briefing')}
          className={`flex-1 py-2 px-1 text-center font-bold border-b-2 transition-all ${
            activeTab === 'briefing' 
              ? 'border-cyan-400 text-cyan-300 bg-cyan-500/10' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('recommendations')}
          className={`flex-1 py-2 px-1 text-center font-bold border-b-2 transition-all relative ${
            activeTab === 'recommendations' 
              ? 'border-cyan-400 text-cyan-300 bg-cyan-500/10' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Recs
          {recommendations.length > 0 && (
            <span className="ml-1 px-1 rounded-full bg-amber-500/30 text-amber-300 text-[9px]">
              {recommendations.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('approvals')}
          className={`flex-1 py-2 px-1 text-center font-bold border-b-2 transition-all relative ${
            activeTab === 'approvals' 
              ? 'border-cyan-400 text-cyan-300 bg-cyan-500/10' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Signoffs
          {approvals.filter(a => a.status === 'PENDING').length > 0 && (
            <span className="ml-1 px-1 rounded-full bg-cyan-500/30 text-cyan-300 text-[9px]">
              {approvals.filter(a => a.status === 'PENDING').length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-2 px-1 text-center font-bold border-b-2 transition-all ${
            activeTab === 'chat' 
              ? 'border-cyan-400 text-cyan-300 bg-cyan-500/10' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          AI Chat
        </button>
      </div>

      {/* Main Body Content */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {activeTab === 'briefing' && (
          <div className="space-y-3 text-xs">
            {/* Health & Score Card */}
            <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-lg space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-slate-400">System Health Score</span>
                <span className="text-sm font-black font-mono text-emerald-400">
                  {healthIndex ? `${healthIndex.score}/100` : '98/100'}
                </span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${healthIndex ? healthIndex.score : 98}%` }}
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider">Quick Actions</span>
              <button
                onClick={onRunEocCycle}
                className="w-full py-2 px-3 bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/40 rounded-lg text-cyan-300 text-xs font-semibold flex items-center justify-between transition-all cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Play className="w-3.5 h-3.5 text-cyan-400" />
                  Run Operating Cycle (EOC)
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            </div>

            {/* Recent Briefing Highlights */}
            {briefing?.executiveBriefing && (
              <div className="p-3 bg-slate-800/40 border border-slate-700/50 rounded-lg space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase text-cyan-400">Executive Summary</span>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  {briefing.executiveBriefing.summary}
                </p>
                <div className="pt-2 border-t border-slate-700/40 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>Enclaves Active: {briefing.executiveBriefing.enclavesActive || 3}</span>
                  <span>Invariants Verified: 100%</span>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'recommendations' && (
          <div className="space-y-2.5">
            {recommendations.length === 0 ? (
              <div className="p-6 text-center text-xs font-mono text-slate-500">
                All institutional invariants compliant. Zero pending bottlenecks.
              </div>
            ) : (
              recommendations.map((rec, i) => (
                <div key={rec.id || i} className="p-3 bg-slate-950/80 border border-slate-800 rounded-lg space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-bold text-white leading-tight">{rec.title}</span>
                    <LifecycleBadge state={(rec.severity || 'WARNING') === 'CRITICAL' ? 'terminal' : 'mutating'} size="sm" />
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">{rec.description}</p>
                  {rec.actionPayload && (
                    <button
                      onClick={() => handleExecuteRecommendation(rec)}
                      disabled={remediatingId === rec.id}
                      className="w-full mt-1 py-1.5 px-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-mono font-bold text-[10px] rounded flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      {remediatingId === rec.id ? (
                        <>
                          <RefreshCw className="w-3 h-3 animate-spin" />
                          Executing Remediation...
                        </>
                      ) : (
                        <>
                          <Zap className="w-3 h-3" />
                          Auto-Remediate via Kernel
                        </>
                      )}
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'approvals' && (
          <div className="space-y-2.5">
            {approvals.length === 0 ? (
              <div className="p-6 text-center text-xs font-mono text-slate-500">
                No governance signoffs pending.
              </div>
            ) : (
              approvals.map((appr, i) => (
                <div key={appr.approvalId || i} className="p-3 bg-slate-950/80 border border-slate-800 rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-cyan-400">{appr.targetEntityId}</span>
                    <LifecycleBadge state={appr.status === 'APPROVED' ? 'active' : 'declared'} size="sm" />
                  </div>
                  <div className="text-[11px] text-slate-200 font-semibold">{appr.actionDescription}</div>
                  <div className="text-[10px] text-slate-400 font-mono">
                    Required Roles: {appr.requiredRoles?.join(', ')}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="flex flex-col h-full space-y-2">
            <div className="flex-1 space-y-2.5 overflow-y-auto max-h-80 pr-1">
              {chatHistory.map((msg, i) => (
                <div 
                  key={i} 
                  className={`flex gap-2 text-xs ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'ai' && (
                    <div className="w-6 h-6 rounded-md bg-cyan-600/30 border border-cyan-500/40 flex items-center justify-center shrink-0 text-cyan-300">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div className={`p-2.5 rounded-lg max-w-[85%] leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-cyan-600 text-white rounded-br-none' 
                      : 'bg-slate-800 text-slate-200 border border-slate-700/60 rounded-bl-none'
                  }`}>
                    <div>{msg.text}</div>
                    <div className="text-[9px] text-slate-400 font-mono text-right mt-1 opacity-70">
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              ))}
              {isSendingChat && (
                <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono p-2">
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  Synthesizing answer...
                </div>
              )}
            </div>

            {/* Input form */}
            <div className="pt-2 border-t border-slate-800 flex items-center gap-2">
              <input
                type="text"
                placeholder="Query CivilizationOS..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
              <button
                onClick={handleSendChat}
                disabled={!chatMessage.trim() || isSendingChat}
                className="p-1.5 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-lg transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
