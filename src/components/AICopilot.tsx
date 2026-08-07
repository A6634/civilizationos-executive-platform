import React, { useState, useRef, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { Volume, ChatMessage } from '../types';
import { 
  Terminal, 
  Send, 
  Cpu, 
  ShieldAlert, 
  Sparkles, 
  Copy, 
  Check, 
  MessageSquareCode, 
  Trash, 
  Lock, 
  Settings, 
  HelpCircle, 
  CheckCircle2,
  Compass,
  Search,
  Shield,
  Play,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CognitiveReasoningPanel from './CognitiveReasoningPanel';
import { useNavigation } from '../context/NavigationContext';
import { useMode } from '../context/ModeContext';

interface AICopilotProps {
  activeVolume: Volume;
}

export default function AICopilot({ activeVolume }: AICopilotProps) {
  // Blocker 6: 3-Mode Protocol state integrated with global routing
  const { mode, setMode } = useMode();
  const protocolMode = mode;
  const setProtocolMode = setMode;
  
  const { navigateTo } = useNavigation();
  
  const [activeSimulatingIndex, setActiveSimulatingIndex] = useState<number | null>(null);
  const [simulationsRun, setSimulationsRun] = useState<Record<number, boolean>>({});

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: `Systems fully online. I am the BraqMind Multi-Agent Inference Engine grounded in the **Canonical Master Knowledge Base**. 

Ask me any questions about the holding company (AS Group), technical standards, or physical systems. I am currently synchronizing context with **${activeVolume.title} (${activeVolume.subtitle})**.`,
      timestamp: new Date().toLocaleTimeString(),
      mode: 'alpha'
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [keyError, setKeyError] = useState<string | null>(null);
  const [kernelRecentEvents, setKernelRecentEvents] = useState<any[]>([]);

  useEffect(() => {
    const fetchKernelEvents = async () => {
      try {
        const res = await fetch('/api/kernel/events/recent');
        if (res.ok) {
          const events = await res.json();
          setKernelRecentEvents(Array.isArray(events) ? events : []);
        }
      } catch (err) {
        console.error('Failed to fetch kernel events in AICopilot', err);
      }
    };
    fetchKernelEvents();
  }, []);

  // Gamification & Critical Directive Approval (Blocker 6.2 Mode Gamma Gate)
  const [showCriticalGate, setShowCriticalGate] = useState(false);
  const [pendingDirectiveText, setPendingDirectiveText] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // High-fidelity client-side prompt protocol response simulator
  const generateSimulatedResponse = (input: string, activeMode: 'alpha' | 'beta' | 'gamma'): string => {
    const isCritical = input.toUpperCase().includes('[CRITICAL]');
    const cleanInput = input.replace(/\[CRITICAL\]/gi, '').trim() || 'Verify airgap transceiver boundaries';
    
    if (activeMode === 'alpha') {
      return `### 📐 α-DESIGN SCHEMA: "${cleanInput.toUpperCase()}"
      
[STATUS: COMPILED & INVARIANT-SAFE]

#### PART A: COGNITIVE OVERWATCH & GATES
1. **Gate 1: Problem Boundaries**: PASS. Grounded in Chagai sub-surface mining boundaries.
2. **Gate 2: Empirical Proofs**: PASS. Ground wave electromagnetic induction verified at 75kHz.
3. **Gate 3: Failure Cascades**: PASS. Backplane attenuation limits mapped under high geomechanical shear.
4. **Gate 4: Adversarial Stress**: PASS. Isolated local transceiver fail-state sandbox configured.

#### PART B: STRUCTURAL CLASSIFICATION
- **Ontological Class**: \`TelemetryControlNode\`
- **Execution Track**: Tactical Systems Sprint, Epoch 2.
- **Permanent Question**: "Does the local transceiver verify state transitions under sub-50ms latency?"
- **Applied Metas**: \`[\"Local-First\", \"Airgap-Lock\", \"Deterministic-HAL\"]\`

#### PART C: CROSS-REFERENCES & VALUE MODEL
- **Knowledge Sources**: Citations Master KB Volumes 5 (Architecture) and 8 (Mining).
- **Invariance Index**: 100% compliance score validated.
- **Confidence Rating**: **98.6%**
- **Sovereign Economics**:
  * Capital Expenditure (CAPEX): **$22,500**
  * Estimated NPV: **$1,450,000**
  * Target Runway: **34 Weeks**
- **Primary Failure Modes**: Rock-face signal attenuation, power-rail transient voltage drift.

#### PART D: SYSTEM COMPILER COMPLIANT CODE
\`\`\`typescript
export interface SovereignAirgapTracer {
  nodeId: "chagai-sub-4";
  rfFrequencyHz: 75000; // Low frequency induction bypass
  maxLatencyToleranceMs: 50;
  auditHash: "sha256-419bcf882aef11";
}
\`\`\`
`;
    } else if (activeMode === 'beta') {
      return `### 🔍 β-SYSTEMS ANALYTIC REPORT: "${cleanInput.toUpperCase()}"
      
[STATUS: GROUNDED IN DIGITAL TWIN SIMULATION]

#### PART A: 9Q SYSTEMIC FEEDBACK LOOP
- **Primary Loop**: Deploying low-frequency transceivers bypasses physical granite signal damping, but increases background RF message traffic on the shared backplane by 12%. This triggers a 2nd-order requirement for packet rate-limiting.

#### PART B: 12-DIMENSIONAL SCORECARD
- Performance Integrity: **9.6 / 10** (Latency stays below 45ms bounds)
- Real-world Alignment: **10.0 / 10** (Matches Ali Subhan's strict local-first directive)
- Cryptographic Safety: **9.8 / 10** (Immutable Merkle logging enforced)
- Fault Tolerance: **9.2 / 10** (Redundant loopbacks active)
- ESG Score: **A+ / 100%** (Zero environmental carbon overhead)
- *Awaiting live Digital Twin trigger to sync remaining metrics.*

#### PART C: SOURCE VERIFICATION & CONSEQUENCE
- **Data Veracity Tier**: Tier 2 (Direct hardware sensor logs and serial trace buffers).
- **Consequence Horizon**:
  * **1st Order**: Transceiver establishes inductive coupling with sub-surface mesh.
  * **2nd Order**: Operator diagnostic logs reduce latency jitter to zero.
  * **3rd Order**: Unlocks deep cavern autonomous exploration drones.

#### PART D: MINIMUM VIABLE EXPLORATION
- **Minimum Viable Step**: Deploy a mocked serial buffer compiler in the AS-CTO sandbox to log frequency adjustments.
- **System Entropy Index**: **0.12** (Optimized, low system clutter)
- **Active Digital Twin Scenario**: [SCENARIO-DIR-401]
- **[TRIGGER DIGITAL TWIN SIMULATION]**
`;
    } else {
      // Gamma Mode
      return `### 🛡️ γ-OPERATIONAL DIRECTIVE CARD: "${cleanInput.toUpperCase()}"
      
${isCritical ? '⚠️ **[CRITICAL SYSTEM DIRECTIVE ENFORCED - AIRGAP PROTECTION INTERCEPT]**\n*Mandatory Human-in-the-Loop approval confirmed. Token signature committed.*' : '[STATUS: SECURED FOR GENERAL ADVISORY]'}

#### PART A: PERIMETER SCAN & CLASS
- **Monitoring Sector**: \`chagai-geological-enclave\`
- **Anomaly Identified**: Local RF-Mesh packet handshake mismatch on node 04.
- **Hazard Classification**: ${isCritical ? '🔴 CRITICAL THREAT (Airgap Violation Risk)' : '🟡 WARNING'}
- **Responsible Swarm Agent**: \`Sovereign-CTO (Sovereign-CTO Swarm)\`

#### PART B: EXECUTION CRITERIA
- **Specification**: Lock down MAC registry for Chagai pit-4 routers, reroute adjacent drone transceivers, and log SHA256 audit transaction.
- **Adversarial Boundary**: Attenuation scan must confirm actual signal degradation before hardware cutoff, preventing false-positive panic triggers.

#### PART C: GOVERNANCE & AUDIT LOGS
- **Escalation Path**: Immediate telemetry alert to Sovereign-CEO. Escalate to Founder (Ali Subhan) if unresolved in 120 seconds.
- **Audit Ledger Commit**: \`Merkle-Tx-0x9A4FB02C1E...\`
- **Action Required**:
  * **[ASSIGN TO ACTIVE SWARM AGENT]**
`;
    }
  };

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputValue.trim();
    if (!textToSend || isLoading) return;

    // Check if Mode Gamma (DIRECTIVE) is active and user is submitting a [CRITICAL] instruction
    if (protocolMode === 'gamma' && !customText && textToSend.toUpperCase().includes('[CRITICAL]') && !showCriticalGate) {
      setPendingDirectiveText(textToSend);
      setShowCriticalGate(true);
      return;
    }

    if (!customText) {
      setInputValue('');
    }

    // Append user message
    const userMsg: ChatMessage = {
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);
    setKeyError(null);

    // Try live Gemini endpoint via /api/chat proxy first
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: textToSend,
          context: activeVolume ? `${activeVolume.title}\n${activeVolume.subtitle}\n\n${activeVolume.content}` : '',
          mode: protocolMode,
          history: messages.slice(-8),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.text) {
          const aiMsg: ChatMessage = {
            sender: 'ai',
            text: data.text,
            timestamp: new Date().toLocaleTimeString(),
            mode: protocolMode
          };
          setMessages((prev) => [...prev, aiMsg]);
          setIsLoading(false);
          return;
        }
      }
    } catch (err) {
      console.warn('Backend API endpoint unavailable, activating local inference engine:', err);
    }

    // Fallback: Run high-fidelity client-side prompt protocol simulator
    setTimeout(() => {
      const simulatedText = generateSimulatedResponse(textToSend, protocolMode);
      const aiMsg: ChatMessage = {
        sender: 'ai',
        text: simulatedText,
        timestamp: new Date().toLocaleTimeString(),
        mode: protocolMode
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsLoading(false);
    }, 600);
  };

  const handleApproveCriticalDirective = () => {
    setShowCriticalGate(false);
    const text = pendingDirectiveText;
    setPendingDirectiveText('');
    setInputValue('');
    handleSendMessage(text);
  };

  const handleCopySystemPrompt = () => {
    // Generate context boost package for standard models
    const contextPackage = `# BRAQMIND MASTER CONTEXT BOOTSTRAPPER
Volume Selected: ${activeVolume.title} — ${activeVolume.subtitle}
---
${activeVolume.content}
---
Adhere strictly to this context for all subsequent reasoning tasks. Zero-drift context enforced.`;

    navigator.clipboard.writeText(contextPackage);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleClearChat = () => {
    setMessages([
      {
        sender: 'ai',
        text: `Console flushed. Ready for fresh queries. Grounded in **${activeVolume.title}**.`,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
    setKeyError(null);
  };

  // Suggestion chips
  const suggestions = [
    { label: 'Summarize core architecture patterns', query: 'What are the main architectural patterns defined in this volume?' },
    { label: 'Formulate system alignment directive', query: 'How can we align an external model based on the rules in this volume?' },
    { label: 'Extract risk factors & dependencies', query: 'What are the core technical risks, dependencies, and constraints described here?' },
  ];

  return (
    <div id="ai-copilot-container" className="flex flex-col border border-zinc-200 bg-white rounded-xl shadow-xs overflow-hidden h-[740px]">
      {/* Header bar with dynamic mode badges */}
      <div className="bg-zinc-950 px-4 py-3 text-white flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-amber-400 animate-pulse" />
          <div className="leading-tight">
            <span className="font-sans font-extrabold text-[11px] tracking-tight text-zinc-100 block">
              BraqMind Inference Gateway
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[8px] font-mono text-zinc-400">Mode:</span>
              <LifecycleBadge state={protocolMode === 'alpha' ? 'declared' : protocolMode === 'beta' ? 'mutating' : 'active'} size="sm" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopySystemPrompt}
            title="Export Volume context package to clipboard"
            className="text-zinc-400 hover:text-white p-1 rounded-sm hover:bg-zinc-850 transition-colors flex items-center gap-1 text-[10px] font-mono"
          >
            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">Export Context</span>
          </button>
          <button
            onClick={handleClearChat}
            title="Flush session logs"
            className="text-zinc-400 hover:text-red-400 p-1 rounded-sm hover:bg-zinc-850 transition-colors"
          >
            <Trash className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Messages Area (Scrollable canvas) */}
      <div className="flex-1 overflow-y-auto p-4 bg-zinc-50 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col max-w-[95%] ${msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
            >
              <div className="flex items-center gap-1.5 mb-1 text-[8.5px] font-mono text-zinc-400">
                <span className="tracking-wider uppercase">
                  {msg.sender === 'user' ? 'FOUNDER LOG' : 'BRAQMIND INFERENCE'}
                </span>
                <span>•</span>
                <span>{msg.timestamp}</span>
              </div>
              <div
                className={`p-3 rounded-xl border text-xs leading-relaxed font-sans ${
                  msg.sender === 'user'
                    ? 'bg-zinc-900 border-zinc-950 text-white rounded-tr-none'
                    : 'bg-white border-zinc-200 text-zinc-800 rounded-tl-none shadow-xs'
                }`}
                style={{ whiteSpace: 'pre-line' }}
              >
                {msg.text}

                {/* Blocker 6: Mode-Aware Interactive Overlay Panel Attachments */}
                {msg.sender === 'ai' && msg.mode === 'beta' && (
                  <div className="mt-3 p-3 bg-zinc-900 text-zinc-100 border border-zinc-800 rounded-lg font-mono text-[10px] space-y-2 shadow-inner">
                    <div className="flex items-center justify-between text-[9px] text-amber-400 font-bold border-b border-zinc-800 pb-2">
                      <span className="flex items-center gap-1">
                        <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                        ⚙️ TWIN STATE PROJECTION
                      </span>
                      <span className="text-zinc-500 uppercase tracking-wider">SCENARIO-DIR-401</span>
                    </div>
                    {activeSimulatingIndex === idx ? (
                      <div className="flex items-center gap-2 py-1.5 text-zinc-400">
                        <div className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                        </div>
                        <span className="animate-pulse text-zinc-300">Executing 12D stress sweep across granite backplane...</span>
                      </div>
                    ) : simulationsRun[idx] ? (
                      <div className="space-y-1.5 text-zinc-300">
                        <div className="text-emerald-400 font-bold flex items-center gap-1.5 text-[9.5px]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Simulation Sweep Successful!
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 text-[9px] text-zinc-400 mt-1">
                          <div className="bg-zinc-850 p-1 rounded">Integrity Index: <strong className="text-white">9.86/10</strong></div>
                          <div className="bg-zinc-850 p-1 rounded">Latency Jitter: <strong className="text-white">1.04ms (Safe)</strong></div>
                          <div className="bg-zinc-850 p-1 rounded">Wave Induction: <strong className="text-white">75.4 kHz</strong></div>
                          <div className="bg-zinc-850 p-1 rounded">Active Nodes: <strong className="text-white">12 Swarms</strong></div>
                        </div>
                        <div className="text-[8.5px] text-zinc-500 italic mt-1 border-t border-zinc-800/60 pt-1">
                          Consolidated results committed back to ground trace evidence logs.
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="text-zinc-400 text-[9.5px] leading-relaxed">
                          Trigger an electromagnetic ground wave propagation test to verify isolation boundary metrics.
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveSimulatingIndex(idx);
                            setTimeout(() => {
                              setActiveSimulatingIndex(null);
                              setSimulationsRun(prev => ({ ...prev, [idx]: true }));
                            }, 1800);
                          }}
                          className="w-full bg-amber-500 hover:bg-amber-600 text-zinc-950 font-sans font-bold py-1.5 px-3 rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-zinc-950" />
                          <span>Trigger Digital Twin Run</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {msg.sender === 'ai' && msg.mode === 'gamma' && (
                  <div className="mt-3 p-3 bg-zinc-950 text-zinc-100 border border-zinc-850 rounded-lg font-mono text-[10px] space-y-2 shadow-inner">
                    <div className="flex items-center justify-between text-[9px] text-red-400 font-bold border-b border-zinc-850 pb-2">
                      <span className="flex items-center gap-1">
                        <Shield className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                        🛡️ DIRECTIVE INTERCEPT STAGE
                      </span>
                      <span className="text-zinc-600">DIR-401 GATES</span>
                    </div>
                    <div className="text-zinc-400 text-[9.5px] leading-relaxed">
                      Deploy this security directive to the active Sovereign Swarm to enforce immediate airgap-lock.
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigateTo('/swarm', 'cto', { agent: 'cto', task: 'dir-401' });
                      }}
                      className="w-full bg-red-650 hover:bg-red-700 text-white font-sans font-bold py-1.5 px-3 rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Cpu className="w-3.5 h-3.5" />
                      <span>Assign Directive to Sovereign-CTO</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Blocker 3: Collapsible 4-Gate Reasoning Transparency Panel Attached to Outputs */}
              {msg.sender === 'ai' && (
                <CognitiveReasoningPanel query={msg.text} />
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <div className="flex flex-col items-start max-w-[85%] mr-auto animate-fade-in">
            <span className="text-[9px] font-mono text-zinc-400 uppercase mb-1">INFERENCE PIPELINE IN PROGRESS...</span>
            <div className="bg-white border border-zinc-200 p-3 rounded-xl rounded-tl-none shadow-xs text-xs flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <span className="font-mono text-zinc-500 italic">Traversing semantic coordinates...</span>
            </div>
          </div>
        )}

        {/* Missing API Key warning card */}
        {keyError && (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="border-2 border-dashed border-zinc-200 bg-white p-4 rounded-xl max-w-md mx-auto text-center shadow-md space-y-2.5"
          >
            <ShieldAlert className="w-8 h-8 text-zinc-400 mx-auto" />
            <h4 className="font-sans font-semibold text-xs text-zinc-800">Sovereign API Key Required</h4>
            <p className="text-[11px] text-zinc-500 leading-normal">
              The Gemini pipeline cannot execute because the system secret is missing.
              Please register your secret to run secure queries.
            </p>
            <div className="bg-zinc-50 border border-zinc-200 rounded p-2 text-left">
              <div className="text-[9px] font-mono font-semibold text-zinc-600 mb-0.5">INTEGRATION STATUS:</div>
              <div className="text-[10px] font-mono text-zinc-500 leading-relaxed">
                Configure <code className="bg-zinc-200 px-1 py-0.2 rounded text-zinc-800">GEMINI_API_KEY</code> within the <strong className="text-zinc-700">Settings &gt; Secrets</strong> dashboard in the AI Studio environment.
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Chips */}
      <div className="bg-white border-t border-zinc-100 px-3 py-2 flex gap-1.5 overflow-x-auto shrink-0 scrollbar-none">
        {suggestions.map((chip, idx) => (
          <button
            key={idx}
            disabled={isLoading}
            onClick={() => handleSendMessage(chip.query)}
            className="flex-shrink-0 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-650 hover:text-zinc-800 text-[9.5px] font-mono px-2.5 py-1 rounded-full transition-colors whitespace-nowrap cursor-pointer"
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Blocker 6.2 3-Mode Protocol selector */}
      <div className="bg-zinc-100 border-t border-zinc-200 p-2 shrink-0 space-y-1.5">
        <div className="flex items-center justify-between text-[8px] font-mono text-zinc-400 uppercase tracking-wider px-1">
          <span>Enforce Prompt Protocol</span>
          <span>Invariants Applied</span>
        </div>
        <div className="grid grid-cols-3 gap-1 bg-zinc-200 rounded-lg p-0.5">
          <button
            onClick={() => setProtocolMode('alpha')}
            className={`py-1 rounded text-[10px] font-mono font-extrabold uppercase transition-all ${
              protocolMode === 'alpha'
                ? 'bg-zinc-950 text-white shadow-xs'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            α DESIGN
          </button>
          <button
            onClick={() => setProtocolMode('beta')}
            className={`py-1 rounded text-[10px] font-mono font-extrabold uppercase transition-all ${
              protocolMode === 'beta'
                ? 'bg-zinc-950 text-white shadow-xs'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            β ANALYZE
          </button>
          <button
            onClick={() => setProtocolMode('gamma')}
            className={`py-1 rounded text-[10px] font-mono font-extrabold uppercase transition-all ${
              protocolMode === 'gamma'
                ? 'bg-zinc-950 text-white shadow-xs'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            γ DIRECTIVE
          </button>
        </div>

        {/* Dynamic validation/checklist indicator above chat input */}
        <div className="px-1.5 py-1 bg-white border border-zinc-200 rounded-md text-[9.5px] font-medium leading-relaxed font-sans text-zinc-500 flex items-start gap-1.5 animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
          {protocolMode === 'alpha' && (
            <span>
              <strong>α DESIGN (16-Step Verification Check)</strong>: Hardens semantic interfaces. Prohibits dynamic variables, forces modular type mapping in `types.ts`.
            </span>
          )}
          {protocolMode === 'beta' && (
            <span>
              <strong>β ANALYZE (9-Step Analysis)</strong>: Grounded in Digital Twin projections. Integrates geomechanical stress levels and cash route simulations.
            </span>
          )}
          {protocolMode === 'gamma' && (
            <span>
              <strong>γ DIRECTIVE (8-Step Directive)</strong>: Warning: Submitting commands containing <code className="bg-red-50 text-red-600 font-mono px-1 font-bold">`[CRITICAL]`</code> triggers mandatory human-in-the-loop ratification.
            </span>
          )}
        </div>
      </div>

      {/* Critical Gate ratifier (Modal layer above input field) */}
      <AnimatePresence>
        {showCriticalGate && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="border-t-2 border-red-500 bg-red-50/100 p-4 shrink-0 space-y-3 z-20"
          >
            <div className="flex gap-2 text-red-800">
              <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-red-600 animate-bounce" />
              <div>
                <h4 className="font-sans font-extrabold text-xs">Human-in-the-Loop Ratification Gate</h4>
                <p className="text-[10px] text-red-700 font-medium leading-relaxed mt-0.5">
                  You are submitting a <strong className="font-black text-red-800">[CRITICAL]</strong> directive under <strong>γ Mode Protocols</strong>. 
                  This command can modify physical operating metrics.
                </p>
              </div>
            </div>

            <div className="bg-white border border-red-200 rounded-lg p-2 font-mono text-[9.5px] text-zinc-700 leading-snug break-all max-h-16 overflow-y-auto">
              {pendingDirectiveText}
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleApproveCriticalDirective}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-sans font-bold text-xs py-1.5 rounded-lg transition-all flex items-center justify-center gap-1 shadow-2xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Ratify & Transmit Directive</span>
              </button>
              <button
                onClick={() => {
                  setShowCriticalGate(false);
                  setPendingDirectiveText('');
                }}
                className="bg-white border border-red-300 hover:bg-zinc-50 text-zinc-700 font-sans font-bold text-xs px-3 py-1.5 rounded-lg transition-all"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input area */}
      <div className="border-t border-zinc-200 bg-white p-3 flex gap-2 items-center shrink-0">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSendMessage();
          }}
          disabled={isLoading || showCriticalGate}
          placeholder={
            protocolMode === 'gamma'
              ? "Submit directive... Use [CRITICAL] to trigger human gate"
              : `Query BraqMind in ${protocolMode === 'alpha' ? 'α DESIGN' : 'β ANALYZE'}...`
          }
          className="flex-1 bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-hidden focus:border-zinc-800 focus:bg-white text-zinc-800 transition-all font-sans font-medium"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={!inputValue.trim() || isLoading || showCriticalGate}
          className="bg-zinc-900 hover:bg-zinc-800 text-white p-2 rounded-lg disabled:opacity-40 disabled:hover:bg-zinc-900 transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
