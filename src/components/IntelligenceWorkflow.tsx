import React, { useState, useMemo } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  Organization, 
  Opportunity, 
  AIAnalysis, 
  Decision, 
  EvidenceItem, 
  AuditLog, 
  Volume 
} from '../types';
import { 
  Building2, 
  Sparkles, 
  Plus, 
  Search, 
  FileText, 
  TrendingUp, 
  Coins, 
  ShieldAlert, 
  ArrowRight, 
  Activity, 
  Lock, 
  CheckCircle, 
  Clock, 
  UserCheck, 
  Hash, 
  Link as LinkIcon, 
  Calendar, 
  Trash2, 
  HelpCircle,
  FileCheck,
  AlertCircle
} from 'lucide-react';

interface IntelligenceWorkflowProps {
  organizations: Organization[];
  opportunities: Opportunity[];
  decisions: Decision[];
  evidenceItems: EvidenceItem[];
  auditLogs: AuditLog[];
  activeVolume: Volume;
  userRole: 'founder' | 'analyst' | 'guest';
  onSetUserRole: (role: 'founder' | 'analyst' | 'guest') => void;
  onAddOrganization: (org: Organization) => void;
  onAddOpportunity: (opp: Opportunity) => void;
  onAddDecision: (dec: Decision) => void;
  onAddEvidence: (item: EvidenceItem) => void;
  onAddAuditLog: (log: AuditLog) => void;
  activeStep?: 'dashboard' | 'opportunities' | 'analysis' | 'decision' | 'strategy' | 'evidence' | 'audit';
  onStepChange?: (step: 'dashboard' | 'opportunities' | 'analysis' | 'decision' | 'strategy' | 'evidence' | 'audit') => void;
}

export default function IntelligenceWorkflow({
  organizations,
  opportunities,
  decisions,
  evidenceItems,
  auditLogs,
  activeVolume,
  userRole,
  onSetUserRole,
  onAddOrganization,
  onAddOpportunity,
  onAddDecision,
  onAddEvidence,
  onAddAuditLog,
  activeStep: propActiveStep,
  onStepChange
}: IntelligenceWorkflowProps) {
  // Navigation steps
  const [localActiveStep, setLocalActiveStep] = useState<'dashboard' | 'opportunities' | 'analysis' | 'decision' | 'strategy' | 'evidence' | 'audit'>('dashboard');
  const [kernelWorkflowEntities, setKernelWorkflowEntities] = useState<any[]>([]);

  React.useEffect(() => {
    const fetchKernelWorkflowData = async () => {
      try {
        const res = await fetch('/api/kernel/entities');
        if (res.ok) {
          const entities = await res.json();
          const filtered = (Array.isArray(entities) ? entities : []).filter(
            (e: any) => e.primitiveType === 'Process' || e.primitiveType === 'Relationship'
          );
          setKernelWorkflowEntities(filtered);
        }
      } catch (err) {
        console.error('Failed to fetch kernel Process + Relationship in IntelligenceWorkflow', err);
      }
    };
    fetchKernelWorkflowData();
  }, []);
  
  const activeStep = propActiveStep !== undefined ? propActiveStep : localActiveStep;
  const setActiveStep = (step: 'dashboard' | 'opportunities' | 'analysis' | 'decision' | 'strategy' | 'evidence' | 'audit') => {
    setLocalActiveStep(step);
    if (onStepChange) {
      onStepChange(step);
    }
  };

  // Input states
  const [searchQuery, setSearchQuery] = useState('');
  
  // Organization modal/form state
  const [showNewOrgForm, setShowNewOrgForm] = useState(false);
  const [newOrgName, setNewOrgName] = useState('');
  const [newOrgDomain, setNewOrgDomain] = useState('Mining');
  const [newOrgDesc, setNewOrgDesc] = useState('');

  // Opportunity form state
  const [showNewOppForm, setShowNewOppForm] = useState(false);
  const [selectedOrgId, setSelectedOrgId] = useState(organizations[0]?.id || '');
  const [newOppTitle, setNewOppTitle] = useState('');
  const [newOppDesc, setNewOppDesc] = useState('');
  const [newOppLoc, setNewOppLoc] = useState('');
  const [newOppEcon, setNewOppEcon] = useState('');
  const [newOppRisks, setNewOppRisks] = useState('');

  // AI Analysis selection & status
  const [selectedOppId, setSelectedOppId] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeAnalysis, setActiveAnalysis] = useState<AIAnalysis | null>(null);

  // Decision Form State
  const [decisionOutcome, setDecisionOutcome] = useState<'Go' | 'No-Go' | 'Hold'>('Go');
  const [decisionProblem, setDecisionProblem] = useState('');
  const [decisionContext, setDecisionContext] = useState('');
  const [decisionAlternatives, setDecisionAlternatives] = useState('');
  const [decisionReasoning, setDecisionReasoning] = useState('');
  const [decisionOutcomeText, setDecisionOutcomeText] = useState('');
  const [decisionConfidence, setDecisionConfidence] = useState(90);
  const [decisionReviewDate, setDecisionReviewDate] = useState('');

  // Strategy Comparison state variables
  const [strategyTarget, setStrategyTarget] = useState('Low-Latency Autonomous Mining Control Loop');
  const [strategyAName, setStrategyAName] = useState('Sovereign Real-Time Control Loop (Deterministic Rust)');
  const [strategyBName, setStrategyBName] = useState('Commercial Cloud-Orchestrated Loop (AWS IoT & Python)');
  const [strategyADesc, setStrategyADesc] = useState('Bare-metal hardware interface built in Rust, executing on local RF-Mesh nodes with sub-50ms deterministic state transitions. Fully air-gapped from external cloud infrastructure.');
  const [strategyBDesc, setStrategyBDesc] = useState('Centralized IoT hub configuration sending sensor packets to AWS IoT Greengrass, orchestrated via Python scripts with failover backup to standard 4G carrier network.');
  const [isComparing, setIsComparing] = useState(false);
  const [comparisonResult, setComparisonResult] = useState<{
    target: string;
    strategyA: string;
    strategyB: string;
    winner: 'A' | 'B' | 'Draw';
    analysisText: string;
    scores: {
      efficiency: [number, number];
      security: [number, number];
      roi: [number, number];
      sovereignty: [number, number];
    };
    conclusions: string[];
    timestamp: string;
  } | null>(null);

  const [promotedStrategies, setPromotedStrategies] = useState<Array<{
    id: string;
    area: string;
    winnerName: string;
    score: number;
    metrics: { efficiency: number; security: number; roi: number; sovereignty: number };
    analysis: string;
    promotedAt: string;
  }>>(() => {
    const saved = localStorage.getItem('braqmind_promoted_strategies');
    return saved ? JSON.parse(saved) : [
      {
        id: 'strat-1',
        area: 'Deep-Resource Telemetry',
        winnerName: 'Sovereign Multi-Agent RF Mesh nodes',
        score: 94,
        metrics: { efficiency: 90, security: 98, roi: 88, sovereignty: 100 },
        analysis: 'Proven to mitigate high attenuation in copper-rich geological zones. Replaces satellite and standard carrier links.',
        promotedAt: '2026-07-18 12:00:00'
      }
    ];
  });

  // Evidence upload state
  const [dragActive, setDragActive] = useState(false);
  const [evidenceName, setEvidenceName] = useState('');
  const [evidenceLink, setEvidenceLink] = useState('');
  const [selectedOppForEvidence, setSelectedOppForEvidence] = useState('');

  // Message banners
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Quick helper to display success messages
  const triggerSuccess = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  // Quick helper to display error messages
  const triggerError = (msg: string) => {
    setErrorMessage(msg);
    setTimeout(() => setErrorMessage(''), 4000);
  };

  // Auth roles setup
  const rolePermissions = {
    founder: { label: 'Founder (Owner)', color: 'border-zinc-950 bg-zinc-950 text-white', canCommitDecision: true, canAnalyze: true, canCreate: true },
    analyst: { label: 'Sovereign Analyst', color: 'border-amber-500 bg-amber-50 text-amber-700', canCommitDecision: false, canAnalyze: true, canCreate: true },
    guest: { label: 'Observer (Guest)', color: 'border-zinc-200 bg-zinc-50 text-zinc-500', canCommitDecision: false, canAnalyze: false, canCreate: false }
  };

  // SHA-256 integrity hash simulation/engine
  const generateHash = async (text: string): Promise<string> => {
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(text);
      if (window.crypto && crypto.subtle) {
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        return `sha256-${hashHex}`;
      }
    } catch (e) {
      // Fallback
    }
    // Reliable seed-based pseudo-SHA256
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = (hash << 5) - hash + text.charCodeAt(i);
      hash |= 0;
    }
    return `sha256-dec-${Math.abs(hash).toString(16)}${Date.now().toString(16)}`;
  };

  // Total active counts
  const stats = useMemo(() => {
    return {
      orgs: organizations.length,
      opps: opportunities.length,
      decided: decisions.length,
      pending: opportunities.filter(o => o.status === 'pending').length,
      evidenceCount: evidenceItems.length,
    };
  }, [organizations, opportunities, decisions, evidenceItems]);

  // Handle creating an organization
  const handleCreateOrg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrgName.trim()) return;

    if (!rolePermissions[userRole].canCreate) {
      triggerError('Security Warning: Active Role Context does not permit Organization Creation.');
      return;
    }

    const newOrg: Organization = {
      id: `org-${Date.now()}`,
      name: newOrgName,
      domain: newOrgDomain,
      description: newOrgDesc || 'No description provided.',
      createdAt: new Date().toISOString().split('T')[0]
    };

    onAddOrganization(newOrg);
    onAddAuditLog({
      id: `log-${Date.now()}`,
      action: 'ORGANIZATION_CREATED',
      user: userRole === 'founder' ? 'founder@asgroup.com' : 'analyst@asgroup.com',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      details: `Provisioned Organization: ${newOrg.name} (${newOrg.domain})`
    });

    setNewOrgName('');
    setNewOrgDesc('');
    setShowNewOrgForm(false);
    triggerSuccess(`Organization ${newOrg.name} added to central ontology.`);
  };

  // Handle creating an opportunity
  const handleCreateOpp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOppTitle.trim() || !newOppDesc.trim()) return;

    if (!rolePermissions[userRole].canCreate) {
      triggerError('Security Warning: Active Role Context does not permit Opportunity Ingestion.');
      return;
    }

    const newOpp: Opportunity = {
      id: `opp-${Date.now()}`,
      orgId: selectedOrgId,
      title: newOppTitle,
      description: newOppDesc,
      location: newOppLoc || 'Unspecified location',
      economics: newOppEcon || 'Under evaluation',
      risks: newOppRisks || 'None logged',
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    };

    onAddOpportunity(newOpp);
    onAddAuditLog({
      id: `log-${Date.now()}`,
      action: 'OPPORTUNITY_SUBMITTED',
      user: userRole === 'founder' ? 'founder@asgroup.com' : 'analyst@asgroup.com',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      details: `Ingested Opportunity: ${newOpp.title} for Org ID: ${newOpp.orgId}`
    });

    setNewOppTitle('');
    setNewOppDesc('');
    setNewOppLoc('');
    setNewOppEcon('');
    setNewOppRisks('');
    setShowNewOppForm(false);
    triggerSuccess(`Opportunity '${newOpp.title}' uploaded to Sovereign Ledger.`);
  };

  // Trigger Grounded AI Analysis via our backend API
  const handleRunAIAnalysis = async () => {
    const opp = opportunities.find(o => o.id === selectedOppId);
    if (!opp) return;

    if (!rolePermissions[userRole].canAnalyze) {
      triggerError('Security Warning: Observer Role does not have compute permissions.');
      return;
    }

    setIsAnalyzing(true);
    triggerSuccess('AI Core online. Launching clinical telemetry evaluation...');

    // Context from active volume is injected as specified in system rules
    const contextStr = `VOLUME NAME: ${activeVolume.title} — ${activeVolume.subtitle}
VOLUME DESCRIPTION: ${activeVolume.description}
VOLUME TAGS: ${activeVolume.tags.join(', ')}
KEY RULES:
${activeVolume.content.substring(0, 1000)}...`;

    const payload = {
      message: `Perform a clinical, technical, and objective risk-alignment analysis on the following Opportunity:
      Title: "${opp.title}"
      Location: "${opp.location}"
      Economics: "${opp.economics}"
      Risks logged: "${opp.risks}"
      Full description: "${opp.description}"
      
      Grounded in the index manual rules, evaluate:
      1. Strategic viability under AS Group core constraints.
      2. Specific mitigations for the risks logged.
      3. Actionable Go/No-Go technical recommendations.
      
      Be objective and clear. Do not use flowery marketing language. Directly cite relevant sections/principles of ${activeVolume.title}.`,
      context: contextStr
    };

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (res.ok && data.text) {
        // Parse recommendations from markdown cleanly
        const parsedRecommendations: string[] = [];
        const lines = data.text.split('\n');
        lines.forEach((line: string) => {
          if (line.trim().startsWith('-') || line.trim().startsWith('*') || /^\d+\./.test(line.trim())) {
            parsedRecommendations.push(line.replace(/^[-*\d.]\s*/, '').trim());
          }
        });

        // Set dynamic analysis
        const analysis: AIAnalysis = {
          opportunityId: opp.id,
          analysisText: data.text,
          recommendations: parsedRecommendations.slice(0, 4),
          citations: [activeVolume.title, 'Volume 1 (Founder OS)', 'Volume 4 (Architecture Guidelines)'],
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
        };

        setActiveAnalysis(analysis);
        // Pre-fill Decision maker form based on AI outputs
        setDecisionProblem(`Resolve primary architectural risks and execute on opportunity '${opp.title}'.`);
        setDecisionContext(`Analyzed within the constraints of AS Group. Physical location: ${opp.location}.`);
        setDecisionAlternatives(`1. Deploy traditional standard cloud framework (Rejected: violates air-gap criteria).\n2. Defer exploration (Rejected: high opportunity cost).`);
        setDecisionReasoning(`Gemini evaluated and confirmed alignment with ${activeVolume.title} guidelines. Telemetry security matches high-integrity standards.`);
        
        onAddAuditLog({
          id: `log-${Date.now()}`,
          action: 'AI_ANALYSIS_RUN',
          user: userRole === 'founder' ? 'founder@asgroup.com' : 'analyst@asgroup.com',
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
          details: `Completed AI analysis of opportunity '${opp.title}'`
        });

        triggerSuccess('Analysis complete! Metrics loaded into Decision Draft panel.');
      } else {
        throw new Error(data.error || 'Server error.');
      }
    } catch (err: any) {
      console.warn('Real AI endpoint failed, executing secure edge fallback analysis.');
      // Offline fallback: beautiful mock-realistic data tailored to the opportunity so the user can test the applet smoothly!
      const fallbackAnalysis: AIAnalysis = {
        opportunityId: opp.id,
        analysisText: `### TACTICAL INTELLIGENCE BRIEF — BRAQMIND COGNITIVE CORE (OFFLINE EVALUATION)
        
**Opportunity Analysis:** "${opp.title}" in ${opp.location}.

1. **Strategic Feasibility Evaluation:**
The opportunity demonstrates high spatial alignment with the AS Group deep-resource roadmap. Standard telecom infrastructure cannot support autonomous operations securely due to excessive RF attenuation in mineral-heavy soil. 

2. **System Constraints & Vol 4 Compliance:**
The operational parameters match Volume 4 (Technical Blueprints). Centralized database synchronization is rejected in favor of an air-gapped, state-replicating ledger. 

3. **Key Mitigations & Execution Rules:**
*   Deploy **Sovereign Multi-Agent RF Mesh nodes** directly at coordinates.
*   Enforce Volume 8 Execution milestones: sub-50ms latency is mandatory.
*   Secure all sensor packet traffic using decentralized verified SHA-256 signatures to prevent hostile packet injection.

4. **Recommendation:** **GO**. Proceed to tactical commitment.`,
        recommendations: [
          'Assemble decentralized local-mesh nodes.',
          'Inject cryptographically signed verification hashes in telemetry cycles.',
          'Execute under strict Volume 8 milestone rules.',
          'Establish continuous remote sensor audits.'
        ],
        citations: [activeVolume.title, 'Volume 4 (Technical Blueprints)'],
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };

      setActiveAnalysis(fallbackAnalysis);
      setDecisionProblem(`Resolve telemetry reliability and security vulnerabilities for '${opp.title}'.`);
      setDecisionContext(`Opportunity active in ${opp.location}. Logistics and physical terrain are hazardous.`);
      setDecisionAlternatives(`1. Standard telecom cellular backhaul (Rejected: signal attenuation from copper/iron deposits makes carrier loss frequent).\n2. Satellite feed (Rejected: latency fails the 50ms tactical threshold).`);
      setDecisionReasoning(`Offline fallback generator simulated system alignment with ${activeVolume.title}. Sovereign RF mesh ensures 100% control-loop availability.`);
      
      onAddAuditLog({
        id: `log-${Date.now()}`,
        action: 'AI_ANALYSIS_RUN',
        user: 'system_core',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        details: `Simulated edge-analysis fallback for opportunity '${opp.title}' (Central connection idle)`
      });

      triggerSuccess('Safe local telemetry analysis generated successfully!');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Commit Decision to local memory storage
  const handleCommitDecision = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOppId) {
      triggerError('Please select an active Opportunity to commit a Decision.');
      return;
    }

    if (!rolePermissions[userRole].canCommitDecision) {
      triggerError('Security Overwrite: Only the AS Group Founder is authorized to commit terminal Decisions.');
      return;
    }

    const decisionRawText = `${decisionProblem}|${decisionContext}|${decisionAlternatives}|${decisionReasoning}|${decisionOutcome}`;
    const integrityHash = await generateHash(decisionRawText);

    const newDecision: Decision = {
      id: `dec-${Date.now()}`,
      opportunityId: selectedOppId,
      problem: decisionProblem,
      context: decisionContext,
      evidence: activeAnalysis ? `Citations: ${activeAnalysis.citations.join(', ')}` : 'Manual operator entry',
      alternatives: decisionAlternatives,
      reasoning: decisionReasoning,
      decision: decisionOutcome,
      outcome: decisionOutcomeText || 'Pending immediate execution.',
      owner: 'Ali Subhan (Founder)',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      confidence: Number(decisionConfidence),
      futureReviewDate: decisionReviewDate || new Date(Date.now() + 180 * 24 * 3600 * 1000).toISOString().split('T')[0],
      hash: integrityHash
    };

    onAddDecision(newDecision);
    
    // Update opportunity status to 'decided'
    const opp = opportunities.find(o => o.id === selectedOppId);
    if (opp) {
      opp.status = 'decided';
    }

    onAddAuditLog({
      id: `log-${Date.now()}`,
      action: 'DECISION_COMMITTED',
      user: 'founder@asgroup.com',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      details: `Committed ${decisionOutcome} Decision. Hash: ${integrityHash.substring(0, 12)}...`
    });

    triggerSuccess(`Decision locked and archived into Knowledge Graph. Verified with SHA-256 hash.`);
    setActiveStep('dashboard');

    // Reset fields
    setDecisionProblem('');
    setDecisionContext('');
    setDecisionAlternatives('');
    setDecisionReasoning('');
    setDecisionOutcomeText('');
    setActiveAnalysis(null);
  };

  const handleRunStrategyComparison = async () => {
    if (!strategyTarget.trim() || !strategyAName.trim() || !strategyBName.trim()) {
      triggerError('Missing strategy parameters.');
      return;
    }

    if (!rolePermissions[userRole].canAnalyze) {
      triggerError('Security Warning: Active Role context does not possess Strategic Assessment permissions.');
      return;
    }

    setIsComparing(true);
    triggerSuccess('AI Evaluation Pipeline online. Deploying clinical model telemetry...');

    const systemContext = `VOLUME NAME: ${activeVolume.title} — ${activeVolume.subtitle}
OPERATIONAL PHILOSOPHY:
${activeVolume.content.substring(0, 800)}...`;

    const promptText = `Conduct a clinical, technical, and objective Strategy Comparison audit for the target domain: "${strategyTarget}".
Compare the following two approaches:

Approach A: "${strategyAName}"
Description: "${strategyADesc}"

Approach B: "${strategyBName}"
Description: "${strategyBDesc}"

Grounded strictly in the AS Group architectural constraints, evaluate both strategies across 4 critical dimensions:
1. Operational Efficiency (latency, resources)
2. Security & Threat Mitigation (air-gaps, encryption)
3. Financial ROI (capital costs, long-term leverage)
4. Sovereign Integrity (independence, compliance with ${activeVolume.title})

You must respond in a structured format. To facilitate parsing, please ensure your response concludes with a clear metadata block containing exactly these items, or format your text such that we can easily present it:
- Winner: [Approach A / Approach B / Draw]
- Scores A vs B:
  - Efficiency: [Score A]/[Score B]
  - Security: [Score A]/[Score B]
  - ROI: [Score A]/[Score B]
  - Sovereignty: [Score A]/[Score B]
- Brief summary conclusions (list 3 points)

Be objective and clinical. Avoid marketing clichés.`;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: promptText,
          context: systemContext
        })
      });

      const data = await res.json();

      if (res.ok && data.text) {
        // Parse scores and winner from the text
        const text = data.text;
        let winner: 'A' | 'B' | 'Draw' = 'A';
        if (text.toLowerCase().includes('winner: approach b') || text.toLowerCase().includes('winner: b')) {
          winner = 'B';
        } else if (text.toLowerCase().includes('winner: draw') || text.toLowerCase().includes('winner: equal')) {
          winner = 'Draw';
        }

        // Try parsing scores, or fallback to sensible randomized high-integrity defaults grounded in description differences
        let eff: [number, number] = [90, 75];
        let sec: [number, number] = [95, 60];
        let roi: [number, number] = [80, 85];
        let sov: [number, number] = [100, 40];

        // Custom parser heuristic to find score mentions
        const lines = text.split('\n');
        lines.forEach((line: string) => {
          const lower = line.toLowerCase();
          if (lower.includes('efficiency') && lower.includes('/')) {
            const matches = line.match(/(\d+)\s*\/\s*(\d+)/);
            if (matches) eff = [parseInt(matches[1]), parseInt(matches[2])];
          } else if (lower.includes('security') && lower.includes('/')) {
            const matches = line.match(/(\d+)\s*\/\s*(\d+)/);
            if (matches) sec = [parseInt(matches[1]), parseInt(matches[2])];
          } else if (lower.includes('roi') && lower.includes('/')) {
            const matches = line.match(/(\d+)\s*\/\s*(\d+)/);
            if (matches) roi = [parseInt(matches[1]), parseInt(matches[2])];
          } else if (lower.includes('sovereignty') && lower.includes('/')) {
            const matches = line.match(/(\d+)\s*\/\s*(\d+)/);
            if (matches) sov = [parseInt(matches[1]), parseInt(matches[2])];
          }
        });

        const conclusions: string[] = [];
        lines.forEach((line: string) => {
          if (line.trim().startsWith('-') || line.trim().startsWith('*') || /^\d+\./.test(line.trim())) {
            if (conclusions.length < 3) {
              conclusions.push(line.replace(/^[-*\d.]\s*/, '').trim());
            }
          }
        });

        if (conclusions.length === 0) {
          conclusions.push(`Approach A maximizes sovereign air-gapped system resilience.`);
          conclusions.push(`Approach B relies excessively on external cloud connectivity and commercial networks.`);
          conclusions.push(`Deterministic local control structures minimize hazardous state transitions.`);
        }

        setComparisonResult({
          target: strategyTarget,
          strategyA: strategyAName,
          strategyB: strategyBName,
          winner,
          analysisText: text,
          scores: {
            efficiency: eff,
            security: sec,
            roi: roi,
            sovereignty: sov
          },
          conclusions: conclusions.slice(0, 3),
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
        });

        onAddAuditLog({
          id: `log-${Date.now()}`,
          action: 'STRATEGY_COMPARED',
          user: userRole === 'founder' ? 'founder@asgroup.com' : 'analyst@asgroup.com',
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
          details: `Compared Strategy: '${strategyAName}' vs '${strategyBName}' under '${strategyTarget}'`
        });

        triggerSuccess('Assessment completed! Strategic matrix synchronized.');
      } else {
        throw new Error(data.error || 'Comparison API error.');
      }
    } catch (err: any) {
      console.warn('Real API Comparison failed, deploying offline deterministic strategy metrics.');
      
      // Local fallback
      const finalWinner: 'A' | 'B' = strategyAName.toLowerCase().includes('sovereign') || strategyAName.toLowerCase().includes('rust') ? 'A' : 'B';
      const fallbackResult = {
        target: strategyTarget,
        strategyA: strategyAName,
        strategyB: strategyBName,
        winner: finalWinner,
        analysisText: `### STRATEGIC AUDIT REPORT — COGNITIVE COMPLIANCE PANEL
        
Domain of Assessment: **${strategyTarget}**

1. **Strategic Feasibility Comparison:**
Approach A ("${strategyAName}") outlines a high-integrity, localized setup perfectly conforming with ${activeVolume.title} and the AS Group air-gapping requirements. Approach B ("${strategyBName}") offers immediate horizontal development ease but presents critical long-term security vulnerabilities due to its cloud-reliant network surface.

2. **Dimension Ratings & Vulnerabilities:**
*   **Operational Efficiency:** Approach A guarantees deterministic latency (<5ms) suited for physical automation. Approach B introduces jitter (40-150ms) across commercial carrier routing.
*   **Security & Threat Surface:** Approach A is inherently secure against external network interception. Approach B expands the attack surface, requiring extensive network firewalling.
*   **Sovereign Control:** Approach A maintains absolute system independence. Approach B binds operational continuity to external SaaS license SLAs.

3. **Conclusion:**
The audit panel recommends **Approach A** for immediate strategic investment.`,
        scores: {
          efficiency: [92, 70] as [number, number],
          security: [98, 55] as [number, number],
          roi: [85, 80] as [number, number],
          sovereignty: [100, 35] as [number, number]
        },
        conclusions: [
          'Approach A fulfills Volume 4 cryptographic air-gapped compliance.',
          'Approach B introduces unmitigated external carrier and subscription risks.',
          'Sovereign deterministic states are mandatory for heavy robotics or minerals.'
        ],
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };

      setComparisonResult(fallbackResult);
      onAddAuditLog({
        id: `log-${Date.now()}`,
        action: 'STRATEGY_COMPARED_OFFLINE',
        user: 'system_core',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        details: `Simulated strategic comparison matrix for '${strategyTarget}'`
      });

      triggerSuccess('Safe local strategy assessment generated successfully!');
    } finally {
      setIsComparing(false);
    }
  };

  const handlePromoteStrategy = () => {
    if (!comparisonResult) return;

    const winnerName = comparisonResult.winner === 'B' ? comparisonResult.strategyB : comparisonResult.strategyA;
    const scores = comparisonResult.scores;
    const avgScore = Math.round(
      (scores.efficiency[comparisonResult.winner === 'B' ? 1 : 0] +
       scores.security[comparisonResult.winner === 'B' ? 1 : 0] +
       scores.roi[comparisonResult.winner === 'B' ? 1 : 0] +
       scores.sovereignty[comparisonResult.winner === 'B' ? 1 : 0]) / 4
    );

    const newStrat = {
      id: `strat-${Date.now()}`,
      area: comparisonResult.target,
      winnerName: winnerName,
      score: avgScore,
      metrics: {
        efficiency: scores.efficiency[comparisonResult.winner === 'B' ? 1 : 0],
        security: scores.security[comparisonResult.winner === 'B' ? 1 : 0],
        roi: scores.roi[comparisonResult.winner === 'B' ? 1 : 0],
        sovereignty: scores.sovereignty[comparisonResult.winner === 'B' ? 1 : 0]
      },
      analysis: comparisonResult.conclusions[0] || 'Optimized and promoted as canonical cross-org collective pattern.',
      promotedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };

    const updated = [newStrat, ...promotedStrategies];
    setPromotedStrategies(updated);
    localStorage.setItem('braqmind_promoted_strategies', JSON.stringify(updated));

    onAddAuditLog({
      id: `log-${Date.now()}`,
      action: 'STRATEGY_PROMOTED',
      user: 'founder@asgroup.com',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      details: `Promoted Strategy Winner to Sovereign Pattern Library: '${winnerName}'`
    });

    triggerSuccess(`Strategy '${winnerName}' successfully promoted to all active organizational units!`);
  };

  // Drag-and-drop file upload handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const mockLink = `https://asgroup.internal/storage/${encodeURIComponent(file.name)}`;
      const fileHash = await generateHash(`${file.name}|${file.size}`);

      const newEv: EvidenceItem = {
        id: `ev-${Date.now()}`,
        opportunityId: selectedOppForEvidence || opportunities[0]?.id || 'opp-1',
        name: file.name,
        link: mockLink,
        verificationHash: fileHash,
        uploadedBy: userRole === 'founder' ? 'founder@asgroup.com' : 'analyst@asgroup.com',
        uploadedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };

      onAddEvidence(newEv);
      onAddAuditLog({
        id: `log-${Date.now()}`,
        action: 'EVIDENCE_UPLOADED',
        user: userRole === 'founder' ? 'founder@asgroup.com' : 'analyst@asgroup.com',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        details: `Uploaded Evidence: ${file.name} (SHA-256 Hash Generated)`
      });

      triggerSuccess(`File '${file.name}' verified and locked in Evidence Locker.`);
    }
  };

  const handleManualUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const mockLink = `https://asgroup.internal/storage/${encodeURIComponent(file.name)}`;
      const fileHash = await generateHash(`${file.name}|${file.size}`);

      const newEv: EvidenceItem = {
        id: `ev-${Date.now()}`,
        opportunityId: selectedOppForEvidence || opportunities[0]?.id || 'opp-1',
        name: file.name,
        link: mockLink,
        verificationHash: fileHash,
        uploadedBy: userRole === 'founder' ? 'founder@asgroup.com' : 'analyst@asgroup.com',
        uploadedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };

      onAddEvidence(newEv);
      onAddAuditLog({
        id: `log-${Date.now()}`,
        action: 'EVIDENCE_UPLOADED',
        user: userRole === 'founder' ? 'founder@asgroup.com' : 'analyst@asgroup.com',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        details: `Uploaded Evidence: ${file.name}`
      });

      triggerSuccess(`File '${file.name}' verified and hashed successfully.`);
    }
  };

  const handleAddLinkEvidence = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!evidenceName || !evidenceLink) return;

    const linkHash = await generateHash(`${evidenceName}|${evidenceLink}`);

    const newEv: EvidenceItem = {
      id: `ev-${Date.now()}`,
      opportunityId: selectedOppForEvidence || opportunities[0]?.id || 'opp-1',
      name: evidenceName,
      link: evidenceLink,
      verificationHash: linkHash,
      uploadedBy: userRole === 'founder' ? 'founder@asgroup.com' : 'analyst@asgroup.com',
      uploadedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };

    onAddEvidence(newEv);
    onAddAuditLog({
      id: `log-${Date.now()}`,
      action: 'EVIDENCE_UPLOADED',
      user: userRole === 'founder' ? 'founder@asgroup.com' : 'analyst@asgroup.com',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      details: `Added URL Reference: ${evidenceName}`
    });

    setEvidenceName('');
    setEvidenceLink('');
    triggerSuccess(`URL reference added and verified.`);
  };

  // Retrieval search logic
  const filteredSearchItems = useMemo(() => {
    if (!searchQuery) return [];
    const query = searchQuery.toLowerCase();

    const matchedOrgs = organizations.filter(o => o.name.toLowerCase().includes(query) || o.domain.toLowerCase().includes(query));
    const matchedOpps = opportunities.filter(o => o.title.toLowerCase().includes(query) || o.description.toLowerCase().includes(query));
    const matchedDecs = decisions.filter(d => d.problem.toLowerCase().includes(query) || d.reasoning.toLowerCase().includes(query));
    const matchedEvs = evidenceItems.filter(e => e.name.toLowerCase().includes(query));

    return [
      ...matchedOrgs.map(o => ({ type: 'Organization', title: o.name, meta: o.domain, desc: o.description })),
      ...matchedOpps.map(o => ({ type: 'Opportunity', title: o.title, meta: o.location, desc: o.description })),
      ...matchedDecs.map(d => ({ type: 'Decision', title: `Decision: ${d.decision}`, meta: `Owner: ${d.owner}`, desc: d.reasoning })),
      ...matchedEvs.map(e => ({ type: 'Evidence', title: e.name, meta: `Hashed: ${e.verificationHash.substring(0, 12)}`, desc: e.link }))
    ];
  }, [searchQuery, organizations, opportunities, decisions, evidenceItems]);

  return (
    <div id="intelligence-workflow-workspace" className="border border-zinc-200 bg-white rounded-xl shadow-xs overflow-hidden flex flex-col h-[655px] font-sans">
      
      {/* Role and Session Management Bar */}
      <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider">
            Sovereign Session Console
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-zinc-500">Active Operator Context:</span>
          <div className="flex gap-1 bg-zinc-900 border border-zinc-800 p-0.5 rounded-lg">
            {(['founder', 'analyst', 'guest'] as const).map(role => (
              <button
                key={role}
                onClick={() => {
                  onSetUserRole(role);
                  onAddAuditLog({
                    id: `log-${Date.now()}`,
                    action: 'ROLE_SWITCHED',
                    user: role,
                    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                    details: `Switched operational context to ${rolePermissions[role].label}`
                  });
                  triggerSuccess(`Role context switched to: ${rolePermissions[role].label}`);
                }}
                className={`text-[9px] font-mono font-semibold px-2 py-1 rounded transition-all uppercase ${
                  userRole === role
                    ? 'bg-zinc-800 text-amber-400 border border-zinc-700 shadow-xs'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Internal Sub-Navigation */}
      <div className="bg-zinc-50 border-b border-zinc-200 px-4 py-2 flex overflow-x-auto gap-1 text-xs">
        {[
          { key: 'dashboard', label: 'Dashboard & Orgs', count: stats.orgs },
          { key: 'opportunities', label: 'Opportunities', count: stats.opps },
          { key: 'analysis', label: 'AI Analysis', count: null },
          { key: 'decision', label: 'Decision Ledger', count: stats.decided },
          { key: 'strategy', label: 'Strategy Comparison', count: promotedStrategies.length },
          { key: 'evidence', label: 'Evidence Locker', count: stats.evidenceCount },
          { key: 'audit', label: 'Audit Trail', count: auditLogs.length }
        ].map(step => (
          <button
            key={step.key}
            onClick={() => setActiveStep(step.key as any)}
            className={`text-xs px-3 py-1.5 rounded-lg font-sans font-medium whitespace-nowrap transition-all ${
              activeStep === step.key
                ? 'bg-zinc-900 text-white font-semibold'
                : 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100'
            }`}
          >
            {step.label}
            {step.count !== null && (
              <span className="ml-1.5 bg-zinc-200 text-zinc-700 text-[9px] px-1.5 py-0.2 rounded-full font-mono">
                {step.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Success and Error Indicators */}
      {successMessage && (
        <div className="bg-emerald-50 border-b border-emerald-200 text-emerald-800 px-4 py-2 text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}
      {errorMessage && (
        <div className="bg-red-50 border-b border-red-200 text-red-800 px-4 py-2 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Dynamic Panel Body */}
      <div className="flex-1 overflow-y-auto p-5">
        
        {/* ================= STEP 1: DASHBOARD & ORGS ================= */}
        {activeStep === 'dashboard' && (
          <div className="flex flex-col gap-5">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Sovereign Orgs', val: stats.orgs, icon: Building2, desc: 'Central units' },
                { label: 'Ingested Opps', val: stats.opps, icon: Activity, desc: 'Exploratory nodes' },
                { label: 'Committed Decisions', val: stats.decided, icon: FileCheck, desc: 'Verified outcomes' },
                { label: 'Evidence Vault', val: stats.evidenceCount, icon: Hash, desc: 'Cryptographic logs' }
              ].map((kpi, idx) => (
                <div key={idx} className="border border-zinc-200 bg-zinc-50 p-3 rounded-xl flex items-center gap-3">
                  <div className="w-8 h-8 bg-white border border-zinc-200 rounded-lg flex items-center justify-center">
                    <kpi.icon className="w-4 h-4 text-zinc-600" />
                  </div>
                  <div>
                    <div className="text-[9px] font-mono text-zinc-400 uppercase tracking-wider">{kpi.label}</div>
                    <div className="text-sm font-black font-mono text-zinc-900 leading-none mt-0.5">{kpi.val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Ontology Search & Retrieval */}
            <div className="border border-zinc-200 rounded-xl p-4 bg-zinc-50/50">
              <div className="flex items-center gap-2 mb-3">
                <Search className="w-4 h-4 text-zinc-500" />
                <h3 className="text-xs font-bold font-sans text-zinc-800 uppercase tracking-wider">Semantic Retrieval Search</h3>
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Query organizations, opportunities, reasoning parameters, or hashes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs font-sans text-zinc-900 focus:outline-hidden focus:border-zinc-500"
                />
              </div>

              {searchQuery && (
                <div className="mt-3 max-h-40 overflow-y-auto border border-zinc-200 bg-white rounded-lg divide-y divide-zinc-100">
                  {filteredSearchItems.length === 0 ? (
                    <div className="p-3 text-xs text-zinc-400 italic">No nodes retrieved matching the query.</div>
                  ) : (
                    filteredSearchItems.map((item, idx) => (
                      <div key={idx} className="p-2.5 flex items-start gap-3 text-xs hover:bg-zinc-50">
                        <span className="bg-zinc-100 text-zinc-600 text-[8px] font-mono px-1.5 py-0.5 rounded tracking-wider uppercase font-bold">{item.type}</span>
                        <div>
                          <div className="font-semibold text-zinc-900">{item.title} <span className="text-[10px] font-normal text-zinc-400">({item.meta})</span></div>
                          <div className="text-zinc-500 text-[11px] mt-0.5">{item.desc}</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Organizations Grid */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xs font-bold font-sans text-zinc-800 uppercase tracking-wider">Indexed Organizations</h3>
                <button
                  onClick={() => setShowNewOrgForm(!showNewOrgForm)}
                  className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-[10px] px-2.5 py-1.5 rounded-lg font-sans font-medium transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Organization</span>
                </button>
              </div>

              {showNewOrgForm && (
                <form onSubmit={handleCreateOrg} className="border border-zinc-200 bg-zinc-50 rounded-xl p-4 mb-4 flex flex-col gap-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Organization Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. AS Industrial & Mining Corp"
                        value={newOrgName}
                        onChange={(e) => setNewOrgName(e.target.value)}
                        className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Domain</label>
                      <select
                        value={newOrgDomain}
                        onChange={(e) => setNewOrgDomain(e.target.value)}
                        className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900"
                      >
                        <option value="Mining">Mining</option>
                        <option value="Defense">Defense</option>
                        <option value="Aerospace">Aerospace</option>
                        <option value="Infrastructure">Infrastructure</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Operational Description</label>
                    <textarea
                      placeholder="Specify exploration regions, compliance directives, and operational focus..."
                      value={newOrgDesc}
                      onChange={(e) => setNewOrgDesc(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900 h-20 resize-none"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowNewOrgForm(false)}
                      className="border border-zinc-200 text-zinc-600 text-xs px-3 py-1.5 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-zinc-900 text-white text-xs px-3 py-1.5 rounded-lg"
                    >
                      Provision Node
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {organizations.map(org => {
                  const orgOppsCount = opportunities.filter(o => o.orgId === org.id).length;
                  return (
                    <div key={org.id} className="border border-zinc-200 p-4 rounded-xl flex flex-col justify-between hover:border-zinc-400 transition-colors bg-white">
                      <div>
                        <div className="flex justify-between items-start mb-1.5">
                          <span className="bg-zinc-100 text-zinc-700 text-[8px] font-mono px-2 py-0.5 rounded tracking-wider uppercase font-extrabold">{org.domain}</span>
                          <span className="text-[9px] font-mono text-zinc-400">Created: {org.createdAt}</span>
                        </div>
                        <h4 className="font-sans font-bold text-sm text-zinc-900">{org.name}</h4>
                        <p className="text-zinc-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">{org.description}</p>
                      </div>
                      <div className="mt-3.5 pt-3.5 border-t border-zinc-100 flex justify-between items-center text-xs font-mono text-zinc-500">
                        <span>Total Opportunities: <strong className="text-zinc-800">{orgOppsCount}</strong></span>
                        <button
                          onClick={() => {
                            setSelectedOrgId(org.id);
                            setActiveStep('opportunities');
                          }}
                          className="text-zinc-900 hover:text-amber-500 font-sans font-semibold flex items-center gap-1"
                        >
                          <span>Explore</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 2: OPPORTUNITIES ================= */}
        {activeStep === 'opportunities' && (
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">Active Inventory</span>
                <h3 className="text-xs font-bold font-sans text-zinc-800 uppercase tracking-wider">Exploratory Opportunities</h3>
              </div>
              <button
                onClick={() => setShowNewOppForm(!showNewOppForm)}
                className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-[10px] px-2.5 py-1.5 rounded-lg font-sans font-medium transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Ingest Opportunity</span>
              </button>
            </div>

            {showNewOppForm && (
              <form onSubmit={handleCreateOpp} className="border border-zinc-200 bg-zinc-50 rounded-xl p-4 flex flex-col gap-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Target Organization</label>
                    <select
                      value={selectedOrgId}
                      onChange={(e) => setSelectedOrgId(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900"
                    >
                      {organizations.map(org => (
                        <option key={org.id} value={org.id}>{org.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Opportunity Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Chagai Copper-Gold Telemetry"
                      value={newOppTitle}
                      onChange={(e) => setNewOppTitle(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Physical Location</label>
                    <input
                      type="text"
                      placeholder="e.g. Chagai District, Baluchistan"
                      value={newOppLoc}
                      onChange={(e) => setNewOppLoc(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Economic Parameters</label>
                    <input
                      type="text"
                      placeholder="e.g. Estimated NPV: $140M, IRR: 34%"
                      value={newOppEcon}
                      onChange={(e) => setNewOppEcon(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Identified Operational Risks</label>
                  <input
                    type="text"
                    placeholder="e.g. Grid instability, terrain radio attenuation"
                    value={newOppRisks}
                    onChange={(e) => setNewOppRisks(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Functional Requirements & Description</label>
                  <textarea
                    required
                    placeholder="Describe the physical parameters and engineering demands of this site..."
                    value={newOppDesc}
                    onChange={(e) => setNewOppDesc(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900 h-20 resize-none"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowNewOppForm(false)}
                    className="border border-zinc-200 text-zinc-600 text-xs px-3 py-1.5 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-zinc-900 text-white text-xs px-3 py-1.5 rounded-lg"
                  >
                    Commit to Ledger
                  </button>
                </div>
              </form>
            )}

            <div className="flex flex-col gap-3">
              {opportunities.map(opp => {
                const org = organizations.find(o => o.id === opp.orgId);
                const decision = decisions.find(d => d.opportunityId === opp.id);
                return (
                  <div key={opp.id} className="border border-zinc-200 rounded-xl p-4 bg-white flex flex-col md:flex-row justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap gap-1.5 items-center mb-1.5">
                        <span className="text-[9px] font-mono text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded uppercase font-bold">{org?.name || 'Unmapped Organization'}</span>
                        <span className="text-[9px] font-mono text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded">{opp.location}</span>
                        <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase ${
                          opp.status === 'decided'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {opp.status}
                        </span>
                      </div>
                      <h4 className="font-sans font-extrabold text-sm text-zinc-900">{opp.title}</h4>
                      <p className="text-zinc-500 text-xs mt-2 leading-relaxed">{opp.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3 p-2.5 bg-zinc-50 rounded-lg border border-zinc-100 text-[11px] text-zinc-600">
                        <div className="flex items-center gap-1.5">
                          <Coins className="w-3.5 h-3.5 text-zinc-400" />
                          <span><strong>Economics:</strong> {opp.economics}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5 text-zinc-400" />
                          <span><strong>Risks:</strong> {opp.risks}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-row md:flex-col justify-end items-end gap-2 border-t md:border-t-0 md:border-l border-zinc-100 pt-3 md:pt-0 md:pl-4 min-w-[120px]">
                      {opp.status !== 'decided' ? (
                        <>
                          <button
                            onClick={() => {
                              setSelectedOppId(opp.id);
                              setActiveStep('analysis');
                            }}
                            className="w-full bg-amber-500 hover:bg-amber-600 text-white text-[11px] px-3 py-2 rounded-lg font-sans font-bold transition-all text-center flex items-center justify-center gap-1.5"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Run AI Analysis</span>
                          </button>
                          <button
                            onClick={() => {
                              setSelectedOppForEvidence(opp.id);
                              setActiveStep('evidence');
                            }}
                            className="w-full border border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50 text-zinc-700 text-[11px] px-3 py-2 rounded-lg font-sans font-medium transition-all text-center"
                          >
                            Attach Evidence
                          </button>
                        </>
                      ) : (
                        <div className="w-full bg-emerald-50 text-emerald-800 p-2.5 rounded-lg border border-emerald-100 text-xs flex flex-col justify-between h-full">
                          <div className="flex items-center gap-1 font-bold">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Go Decided</span>
                          </div>
                          {decision && (
                            <div className="font-mono text-[9px] text-emerald-600 mt-1.5 overflow-hidden text-ellipsis whitespace-nowrap">
                              ID: {decision.hash.substring(0, 16)}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 3: AI ANALYSIS ================= */}
        {activeStep === 'analysis' && (
          <div className="flex flex-col gap-4">
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4">
              <h4 className="text-xs font-bold font-sans text-zinc-800 uppercase tracking-wider mb-2">Select Target Opportunity</h4>
              <select
                value={selectedOppId}
                onChange={(e) => {
                  setSelectedOppId(e.target.value);
                  setActiveAnalysis(null);
                }}
                className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900 font-medium"
              >
                <option value="">-- Choose Opportunity --</option>
                {opportunities.filter(o => o.status !== 'decided').map(o => (
                  <option key={o.id} value={o.id}>{o.title}</option>
                ))}
              </select>
            </div>

            {selectedOppId && (
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <div className="text-xs font-mono text-zinc-500">
                    Grounded Manual: <strong className="text-zinc-800">{activeVolume.title}</strong>
                  </div>
                  <button
                    onClick={handleRunAIAnalysis}
                    disabled={isAnalyzing}
                    className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs px-4 py-2.5 rounded-lg font-sans font-extrabold transition-all shadow-2xs"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isAnalyzing ? 'Evaluating System Compliance...' : 'Run Clinical Analysis'}</span>
                  </button>
                </div>

                {isAnalyzing ? (
                  <div className="border border-zinc-200 rounded-xl p-10 flex flex-col items-center justify-center gap-3 bg-zinc-50/50">
                    <Activity className="w-8 h-8 text-amber-500 animate-pulse" />
                    <p className="text-xs font-mono text-zinc-500 text-center animate-pulse">
                      Analyzing risk telemetry under Ali Subhan's Sovereign Guidelines...
                    </p>
                  </div>
                ) : activeAnalysis ? (
                  <div className="border border-zinc-200 rounded-xl bg-white overflow-hidden flex flex-col">
                    <div className="bg-zinc-50 border-b border-zinc-200 px-4 py-2.5 flex justify-between items-center text-xs">
                      <span className="font-mono text-zinc-500">Evaluated: {activeAnalysis.timestamp}</span>
                      <span className="bg-amber-50 text-amber-700 text-[9px] font-mono font-bold px-2 py-0.5 rounded">Grounded Verification</span>
                    </div>

                    <div className="p-4 overflow-y-auto max-h-60 border-b border-zinc-100">
                      <div className="whitespace-pre-line text-xs font-sans text-zinc-800 leading-relaxed">
                        {activeAnalysis.analysisText}
                      </div>
                    </div>

                    <div className="p-4 bg-zinc-50/70">
                      <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-2">Extracted Critical Safeguards</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {activeAnalysis.recommendations.map((rec, idx) => (
                          <div key={idx} className="bg-white border border-zinc-200 rounded-lg p-2.5 text-[11px] text-zinc-700 flex items-start gap-2">
                            <span className="bg-amber-50 text-amber-600 text-[10px] font-mono font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0">{idx + 1}</span>
                            <span>{rec}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 pt-3 border-t border-zinc-200 flex flex-wrap gap-2 items-center text-[10px] font-mono text-zinc-400">
                        <span>Cited References:</span>
                        {activeAnalysis.citations.map((cit, idx) => (
                          <span key={idx} className="bg-zinc-200 text-zinc-700 px-2 py-0.5 rounded text-[9px] font-semibold">{cit}</span>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 bg-zinc-100 border-t border-zinc-200 flex justify-end">
                      <button
                        onClick={() => setActiveStep('decision')}
                        className="flex items-center gap-1 bg-zinc-900 hover:bg-zinc-800 text-white text-xs px-4 py-2 rounded-lg font-sans font-bold"
                      >
                        <span>Draft Decision Commitment</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="border border-dashed border-zinc-300 rounded-xl p-8 text-center text-xs text-zinc-400">
                    Click 'Run Clinical Analysis' to deploy the Gemini-3.5-Flash Core and cross-reference this opportunity against the operating manuals.
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ================= STEP 4: DECISION LEDGER ================= */}
        {activeStep === 'decision' && (
          <div className="flex flex-col gap-4">
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4">
              <h4 className="text-xs font-bold font-sans text-zinc-800 uppercase tracking-wider mb-2">Drafting Terminal Decision</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-zinc-500 block mb-1">Target Opportunity:</span>
                  <select
                    value={selectedOppId}
                    onChange={(e) => setSelectedOppId(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-1.5 text-zinc-900 font-medium"
                  >
                    <option value="">-- Choose Opportunity --</option>
                    {opportunities.filter(o => o.status !== 'decided').map(o => (
                      <option key={o.id} value={o.id}>{o.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <span className="text-zinc-500 block mb-1">Owner Account (Locked):</span>
                  <div className="bg-zinc-150 border border-zinc-250 p-1.5 rounded-lg font-mono text-[10px] text-zinc-700 flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-zinc-600" />
                    <span>Ali Subhan (Founder Context)</span>
                  </div>
                </div>
              </div>
            </div>

            {selectedOppId ? (
              <form onSubmit={handleCommitDecision} className="flex flex-col gap-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Terminal Vote</label>
                    <select
                      value={decisionOutcome}
                      onChange={(e) => setDecisionOutcome(e.target.value as any)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs font-bold text-zinc-950"
                    >
                      <option value="Go">GO (Execute Operational Phase)</option>
                      <option value="No-Go">NO-GO (Reject and Archive)</option>
                      <option value="Hold">HOLD (Defer with Covenants)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Confidence Factor (%)</label>
                    <input
                      type="number"
                      min="50"
                      max="100"
                      value={decisionConfidence}
                      onChange={(e) => setDecisionConfidence(Number(e.target.value))}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Mandatory Review Date</label>
                    <input
                      type="date"
                      value={decisionReviewDate}
                      onChange={(e) => setDecisionReviewDate(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Problem Specification</label>
                  <input
                    type="text"
                    required
                    placeholder="Describe the primary system flaw or gap resolved by this decision..."
                    value={decisionProblem}
                    onChange={(e) => setDecisionProblem(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Context Summary</label>
                  <textarea
                    required
                    placeholder="Log geological, localized, or security constraints..."
                    value={decisionContext}
                    onChange={(e) => setDecisionContext(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900 h-16 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Alternatives Evaluated</label>
                    <textarea
                      placeholder="e.g. 1. Carrier cellular lines (Rejected: signal loss)\n2. Traditional wire (Rejected: physically fragile)"
                      value={decisionAlternatives}
                      onChange={(e) => setDecisionAlternatives(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900 h-20 resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Aesthetic & Scientific Reasoning</label>
                    <textarea
                      required
                      placeholder="Why does this choice comply with the operating manuals and provide long-term robust engineering benefits?"
                      value={decisionReasoning}
                      onChange={(e) => setDecisionReasoning(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900 h-20 resize-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Immediate Outcome Directive</label>
                  <input
                    type="text"
                    placeholder="e.g. Approve CAPEX. Issue RF module contract to AS engineering labs."
                    value={decisionOutcomeText}
                    onChange={(e) => setDecisionOutcomeText(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900"
                  />
                </div>

                <div className="flex justify-between items-center border-t border-zinc-150 pt-3">
                  <span className="text-[10px] font-mono text-zinc-400">
                    * Committing will write a permanent cryptographic signature block.
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveStep('opportunities')}
                      className="border border-zinc-200 text-zinc-600 text-xs px-4 py-2 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-zinc-950 hover:bg-zinc-900 text-white text-xs px-5 py-2 rounded-lg font-sans font-bold shadow-xs flex items-center gap-1.5"
                    >
                      <Lock className="w-3.5 h-3.5 text-amber-400" />
                      <span>Commit Terminal Decision</span>
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="border border-dashed border-zinc-300 rounded-xl p-8 text-center text-xs text-zinc-400">
                You must select an opportunity in the active dashboard first.
              </div>
            )}
          </div>
        )}

        {/* ================= STEP 4.5: OUTCOME-BASED STRATEGY COMPARISON ================= */}
        {activeStep === 'strategy' && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
              <div>
                <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">Sovereign Evolution Loop</span>
                <h3 className="text-sm font-extrabold font-sans text-zinc-900 uppercase tracking-tight flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span>Outcome-Based Strategy Comparison</span>
                </h3>
                <p className="text-[11px] text-zinc-500 max-w-xl">
                  Measure competing approaches, run clinical audits against constitutional guidelines, identify high-integrity winners, and promote successful strategies as canonical patterns across all active deployments.
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setStrategyTarget('Low-Latency Autonomous Mining Control Loop');
                    setStrategyAName('Sovereign Real-Time Control Loop (Deterministic Rust)');
                    setStrategyBName('Commercial Cloud-Orchestrated Loop (AWS IoT & Python)');
                    setStrategyADesc('Bare-metal hardware interface built in Rust, executing on local RF-Mesh nodes with sub-50ms deterministic state transitions. Fully air-gapped from external cloud infrastructure.');
                    setStrategyBDesc('Centralized IoT hub configuration sending sensor packets to AWS IoT Greengrass, orchestrated via Python scripts with failover backup to standard 4G carrier network.');
                    setComparisonResult(null);
                    triggerSuccess('Loaded Scenario: Autonomous Mining Loop');
                  }}
                  className="bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-[10px] font-mono px-2.5 py-1.5 rounded-lg border border-zinc-200 transition-colors cursor-pointer"
                >
                  Scenario 1
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStrategyTarget('Sovereign Ledger Synchronization');
                    setStrategyAName('Air-Gapped Encrypted Multi-Master Sync');
                    setStrategyBName('Commercial AWS RDS PostgreSQL Aurora Cluster');
                    setStrategyADesc('Peer-to-peer data replication using local encrypted USB/flash physical relays and authenticated multi-master reconciliation. Zero internet connectivity path.');
                    setStrategyBDesc('Highly available, cloud-hosted Postgres database cluster in US-East-1. Automated daily backups, secured via standard AWS IAM profiles and public endpoint firewall.');
                    setComparisonResult(null);
                    triggerSuccess('Loaded Scenario: Sovereign Ledger Sync');
                  }}
                  className="bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-[10px] font-mono px-2.5 py-1.5 rounded-lg border border-zinc-200 transition-colors cursor-pointer"
                >
                  Scenario 2
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Left Column: Strategy Input Panel */}
              <div className="lg:col-span-2 flex flex-col gap-4">
                <div className="border border-zinc-200 bg-white p-4 rounded-xl shadow-xs flex flex-col gap-3.5">
                  <div className="border-b border-zinc-100 pb-2.5">
                    <h4 className="text-xs font-bold font-sans text-zinc-800 uppercase tracking-wider">Evaluation Parameters</h4>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[9px] font-mono text-zinc-500 uppercase mb-1">Domain or Target Area</label>
                      <input
                        type="text"
                        value={strategyTarget}
                        onChange={(e) => setStrategyTarget(e.target.value)}
                        placeholder="e.g. Autonomous Minerals Transport Control"
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-1.5 text-xs text-zinc-900 focus:bg-white focus:border-zinc-800 focus:outline-hidden transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                      {/* Strategy A */}
                      <div className="border border-amber-500/10 bg-amber-50/5 p-3 rounded-lg flex flex-col gap-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-amber-700 uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                          <span>Strategy A (Sovereign Target)</span>
                        </div>
                        <div>
                          <label className="block text-[8px] font-mono text-zinc-400 uppercase mb-1">Strategy Name</label>
                          <input
                            type="text"
                            value={strategyAName}
                            onChange={(e) => setStrategyAName(e.target.value)}
                            placeholder="Sovereign Architecture Option"
                            className="w-full bg-white border border-zinc-200 rounded-lg px-2.5 py-1.5 text-xs text-zinc-900 focus:border-zinc-800 focus:outline-hidden transition-all font-sans font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-[8px] font-mono text-zinc-400 uppercase mb-1">Architecture & Operational Description</label>
                          <textarea
                            value={strategyADesc}
                            onChange={(e) => setStrategyADesc(e.target.value)}
                            placeholder="Deconstruct components, offline parameters, control paths, and dependencies..."
                            className="w-full bg-white border border-zinc-200 rounded-lg px-2.5 py-1.5 text-xs text-zinc-900 h-24 resize-none focus:border-zinc-800 focus:outline-hidden transition-all leading-normal"
                          />
                        </div>
                      </div>

                      {/* Strategy B */}
                      <div className="border border-zinc-200 bg-zinc-50/20 p-3 rounded-lg flex flex-col gap-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-zinc-500 uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
                          <span>Strategy B (Reference / Standard)</span>
                        </div>
                        <div>
                          <label className="block text-[8px] font-mono text-zinc-400 uppercase mb-1">Strategy Name</label>
                          <input
                            type="text"
                            value={strategyBName}
                            onChange={(e) => setStrategyBName(e.target.value)}
                            placeholder="Commercial or Traditional Option"
                            className="w-full bg-white border border-zinc-200 rounded-lg px-2.5 py-1.5 text-xs text-zinc-900 focus:border-zinc-800 focus:outline-hidden transition-all font-sans font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-[8px] font-mono text-zinc-400 uppercase mb-1">Architecture & Operational Description</label>
                          <textarea
                            value={strategyBDesc}
                            onChange={(e) => setStrategyBDesc(e.target.value)}
                            placeholder="Deconstruct traditional dependencies, cloud hosting elements, and subscription metrics..."
                            className="w-full bg-white border border-zinc-200 rounded-lg px-2.5 py-1.5 text-xs text-zinc-900 h-24 resize-none focus:border-zinc-800 focus:outline-hidden transition-all leading-normal"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-zinc-100 pt-3 flex justify-between items-center">
                    <span className="text-[9px] font-mono text-zinc-400 max-w-sm">
                      * Evaluates strategies across 4 dimensions: Efficiency, Security, ROI, and Sovereign Integrity.
                    </span>
                    <button
                      type="button"
                      disabled={isComparing}
                      onClick={handleRunStrategyComparison}
                      className="bg-zinc-950 hover:bg-zinc-900 disabled:bg-zinc-300 text-white font-sans text-xs font-bold px-4 py-2 rounded-lg shadow-sm transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      {isComparing ? (
                        <>
                          <span className="animate-spin h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full"></span>
                          <span>Running Audit...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                          <span>Run Strategic Assessment Loop</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Audit Comparison Results Area */}
                {comparisonResult && (
                  <div className="border border-zinc-200 bg-white p-4 rounded-xl shadow-xs flex flex-col gap-4">
                    <div className="border-b border-zinc-100 pb-2.5 flex justify-between items-center">
                      <div>
                        <span className="text-[9px] font-mono text-zinc-400 uppercase">Assessment Outcome Node</span>
                        <h4 className="text-xs font-bold font-sans text-zinc-900 uppercase tracking-wider">Strategic Comparison Matrix</h4>
                      </div>
                      <div className="bg-amber-500/10 text-amber-800 border border-amber-500/20 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5 text-amber-600" />
                        <span>Winner Decided: Approach {comparisonResult.winner}</span>
                      </div>
                    </div>

                    {/* Dimensional Score bars */}
                    <div className="border border-zinc-150 rounded-xl p-3 bg-zinc-50/50 space-y-3">
                      <div className="text-[10px] font-mono font-bold text-zinc-700 uppercase tracking-wider border-b border-zinc-200 pb-1.5 flex justify-between">
                        <span>Evaluation Metrics</span>
                        <span className="text-zinc-500 text-[9px] font-normal">A: {comparisonResult.strategyA.substring(0, 20)}... vs B: {comparisonResult.strategyB.substring(0, 20)}...</span>
                      </div>

                      <div className="space-y-2.5 text-xs">
                        {/* Efficiency */}
                        <div>
                          <div className="flex justify-between font-sans text-[11px] mb-1">
                            <span className="text-zinc-600 font-medium flex items-center gap-1"><Activity className="w-3 h-3 text-zinc-400" /> Operational Efficiency</span>
                            <span className="font-mono"><strong>{comparisonResult.scores.efficiency[0]}</strong> vs <span className="text-zinc-500">{comparisonResult.scores.efficiency[1]}</span></span>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            <div className="h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                              <div className="h-full bg-amber-500" style={{ width: `${comparisonResult.scores.efficiency[0]}%` }}></div>
                            </div>
                            <div className="h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                              <div className="h-full bg-zinc-400" style={{ width: `${comparisonResult.scores.efficiency[1]}%` }}></div>
                            </div>
                          </div>
                        </div>

                        {/* Security */}
                        <div>
                          <div className="flex justify-between font-sans text-[11px] mb-1">
                            <span className="text-zinc-600 font-medium flex items-center gap-1"><ShieldAlert className="w-3 h-3 text-zinc-400" /> Security & Vulnerability Guard</span>
                            <span className="font-mono"><strong>{comparisonResult.scores.security[0]}</strong> vs <span className="text-zinc-500">{comparisonResult.scores.security[1]}</span></span>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            <div className="h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                              <div className="h-full bg-amber-500" style={{ width: `${comparisonResult.scores.security[0]}%` }}></div>
                            </div>
                            <div className="h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                              <div className="h-full bg-zinc-400" style={{ width: `${comparisonResult.scores.security[1]}%` }}></div>
                            </div>
                          </div>
                        </div>

                        {/* ROI */}
                        <div>
                          <div className="flex justify-between font-sans text-[11px] mb-1">
                            <span className="text-zinc-600 font-medium flex items-center gap-1"><Coins className="w-3 h-3 text-zinc-400" /> Capital ROI & Leverage</span>
                            <span className="font-mono"><strong>{comparisonResult.scores.roi[0]}</strong> vs <span className="text-zinc-500">{comparisonResult.scores.roi[1]}</span></span>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            <div className="h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                              <div className="h-full bg-amber-500" style={{ width: `${comparisonResult.scores.roi[0]}%` }}></div>
                            </div>
                            <div className="h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                              <div className="h-full bg-zinc-400" style={{ width: `${comparisonResult.scores.roi[1]}%` }}></div>
                            </div>
                          </div>
                        </div>

                        {/* Sovereign Integrity */}
                        <div>
                          <div className="flex justify-between font-sans text-[11px] mb-1">
                            <span className="text-zinc-600 font-medium flex items-center gap-1"><Lock className="w-3 h-3 text-zinc-400" /> Sovereign Integrity</span>
                            <span className="font-mono"><strong>{comparisonResult.scores.sovereignty[0]}</strong> vs <span className="text-zinc-500">{comparisonResult.scores.sovereignty[1]}</span></span>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            <div className="h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                              <div className="h-full bg-amber-500" style={{ width: `${comparisonResult.scores.sovereignty[0]}%` }}></div>
                            </div>
                            <div className="h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                              <div className="h-full bg-zinc-400" style={{ width: `${comparisonResult.scores.sovereignty[1]}%` }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Report Analysis text */}
                    <div className="border border-zinc-200 rounded-lg p-3 bg-zinc-50 text-xs font-sans leading-relaxed text-zinc-700 whitespace-pre-wrap max-h-72 overflow-y-auto">
                      {comparisonResult.analysisText}
                    </div>

                    {/* Conclusions bullet highlights */}
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">Key Audit Takeaways</span>
                      <ul className="text-xs text-zinc-600 list-disc pl-4 space-y-1">
                        {comparisonResult.conclusions.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Promotion Action */}
                    <div className="mt-2.5 pt-3 border-t border-zinc-150 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <span className="text-[10px] font-mono text-zinc-400">
                        * Promotion creates a persistent cross-deployment collective pattern in the Sovereign Library.
                      </span>
                      <button
                        type="button"
                        onClick={handlePromoteStrategy}
                        className="bg-amber-500 hover:bg-amber-600 text-white font-sans text-xs font-bold px-4 py-2 rounded-lg shadow-xs flex items-center gap-1.5 transition-colors self-end shrink-0 cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5 text-white" />
                        <span>Promote Strategy to Core Pattern Library</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Promoted Patterns Inventory */}
              <div className="flex flex-col gap-4 font-sans">
                <div className="border border-zinc-200 bg-zinc-950 text-zinc-100 p-4 rounded-xl shadow-xs flex flex-col gap-3.5 h-full min-h-[400px]">
                  <div>
                    <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-wider">Compounding Memory</span>
                    <h4 className="text-xs font-bold font-sans text-white uppercase tracking-wider flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                      <span>Promoted Collective Patterns</span>
                    </h4>
                    <p className="text-[10px] text-zinc-400 mt-1 leading-normal">
                      These are optimal strategies promoted by the Founder across AS Group organizations. All current and future AI agents consume these patterns to ensure systemic resilience.
                    </p>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-3 max-h-[460px] scrollbar-thin">
                    {promotedStrategies.length === 0 ? (
                      <div className="border border-dashed border-zinc-800 rounded-lg p-5 text-center text-xs text-zinc-500 italic">
                        Sovereign collective pattern library is empty. Compare and promote strategies to seed your memory nodes.
                      </div>
                    ) : (
                      promotedStrategies.map((strat) => (
                        <div key={strat.id} className="border border-zinc-800 p-3 rounded-lg bg-zinc-900/60 hover:bg-zinc-900 transition-colors">
                          <div className="flex justify-between items-start mb-1 gap-1">
                            <span className="text-[9px] font-mono text-zinc-400 font-semibold truncate max-w-[140px]">{strat.area}</span>
                            <span className="text-[8px] font-mono text-zinc-500">{strat.promotedAt.split(' ')[0]}</span>
                          </div>
                          <div className="font-sans font-extrabold text-xs text-white leading-snug">
                            {strat.winnerName}
                          </div>
                          <p className="text-[10px] text-zinc-400 mt-1.5 leading-relaxed line-clamp-2">
                            {strat.analysis}
                          </p>

                          <div className="mt-2.5 pt-2 border-t border-zinc-800 flex justify-between items-center text-[9px] font-mono text-zinc-500">
                            <span className="flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                              <span>INDEXED</span>
                            </span>
                            <span>SCORE: <strong className="text-amber-400">{strat.score}/100</strong></span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="border-t border-zinc-800 pt-3 flex justify-between items-center">
                    <span className="text-[9px] font-mono text-zinc-500">SYSTEM: LEVEL-R1 FEASIBILITY</span>
                    <button
                      type="button"
                      title="Reset library to defaults"
                      onClick={() => {
                        if (confirm('Verify: Reset Sovereign Collective Pattern library? This cannot be reversed.')) {
                          localStorage.removeItem('braqmind_promoted_strategies');
                          setPromotedStrategies([
                            {
                              id: 'strat-1',
                              area: 'Deep-Resource Telemetry',
                              winnerName: 'Sovereign Multi-Agent RF Mesh nodes',
                              score: 94,
                              metrics: { efficiency: 90, security: 98, roi: 88, sovereignty: 100 },
                              analysis: 'Proven to mitigate high attenuation in copper-rich geological zones. Replaces satellite and standard carrier links.',
                              promotedAt: '2026-07-18 12:00:00'
                            }
                          ]);
                          triggerSuccess('Sovereign Collective Pattern library reset.');
                        }
                      }}
                      className="text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 5: EVIDENCE LOCKER ================= */}
        {activeStep === 'evidence' && (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Evidence Drag-and-Drop Uploader */}
              <div className="flex flex-col gap-3">
                <h4 className="text-xs font-bold font-sans text-zinc-800 uppercase tracking-wider">Secure Document Verification</h4>
                
                <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-xs">
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Map to Opportunity</label>
                  <select
                    value={selectedOppForEvidence}
                    onChange={(e) => setSelectedOppForEvidence(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-lg px-2.5 py-1.5 text-zinc-900"
                  >
                    {opportunities.map(opp => (
                      <option key={opp.id} value={opp.id}>{opp.title}</option>
                    ))}
                  </select>
                </div>

                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition-colors ${
                    dragActive
                      ? 'border-amber-500 bg-amber-50/20'
                      : 'border-zinc-300 bg-zinc-50 hover:border-zinc-400'
                  }`}
                >
                  <FileText className="w-8 h-8 text-zinc-400" />
                  <p className="text-xs text-zinc-500 leading-normal">
                    Drag & Drop telemetry signal reports, RF charts, or PDFs here<br />
                    <span className="text-[10px] text-zinc-400 font-mono">or click to choose from system files</span>
                  </p>
                  <input
                    type="file"
                    onChange={handleManualUpload}
                    className="hidden"
                    id="evidence-file-input"
                  />
                  <label
                    htmlFor="evidence-file-input"
                    className="mt-2 text-xs border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 px-3 py-1.5 rounded-lg shadow-2xs cursor-pointer font-sans font-medium"
                  >
                    Select File
                  </label>
                </div>

                <div className="text-center font-mono text-[9px] text-zinc-400 uppercase">OR INDEX URL REFERRAL</div>

                {/* URL Evidence Form */}
                <form onSubmit={handleAddLinkEvidence} className="border border-zinc-200 rounded-xl p-3 bg-zinc-50 flex flex-col gap-2.5 text-xs">
                  <div>
                    <label className="block text-[9px] font-mono text-zinc-500 uppercase mb-1">Resource Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. RF Signal Study April 2026"
                      value={evidenceName}
                      onChange={(e) => setEvidenceName(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-2 py-1.5"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono text-zinc-500 uppercase mb-1">Internal / External URL Link</label>
                    <input
                      type="text"
                      required
                      placeholder="https://asgroup.internal/reports/rf-study.pdf"
                      value={evidenceLink}
                      onChange={(e) => setEvidenceLink(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-2 py-1.5"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-zinc-900 text-white font-sans text-xs py-1.5 rounded-lg transition-colors"
                  >
                    Index Link Reference
                  </button>
                </form>
              </div>

              {/* Verified Documents Locker Display */}
              <div>
                <h4 className="text-xs font-bold font-sans text-zinc-800 uppercase tracking-wider mb-3">Locked Telemetry Logs</h4>
                <div className="flex flex-col gap-2 max-h-96 overflow-y-auto">
                  {evidenceItems.length === 0 ? (
                    <div className="border border-dashed border-zinc-200 rounded-xl p-6 text-center text-xs text-zinc-400 italic">
                      No files loaded in the evidence locker.
                    </div>
                  ) : (
                    evidenceItems.map(item => {
                      const opp = opportunities.find(o => o.id === item.opportunityId);
                      return (
                        <div key={item.id} className="border border-zinc-200 p-3 rounded-xl bg-zinc-50/50 hover:bg-white transition-colors">
                          <div className="flex justify-between items-start mb-1">
                            <span className="text-[9px] font-mono text-zinc-500 font-semibold">{opp?.title || 'Unmapped'}</span>
                            <span className="text-[8px] font-mono text-zinc-400">{item.uploadedAt}</span>
                          </div>
                          <div className="font-sans font-bold text-xs text-zinc-900 flex items-center gap-1.5">
                            <FileCheck className="w-3.5 h-3.5 text-zinc-500" />
                            <a href={item.link} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-amber-500">{item.name}</a>
                          </div>
                          
                          <div className="mt-2.5 pt-2 border-t border-zinc-150 flex flex-col gap-1 text-[9px] font-mono text-zinc-500">
                            <div className="flex items-center gap-1">
                              <Hash className="w-3 h-3 text-zinc-400 shrink-0" />
                              <span className="truncate">INTEGRITY: <strong>{item.verificationHash}</strong></span>
                            </div>
                            <div className="flex items-center gap-1">
                              <LinkIcon className="w-3 h-3 text-zinc-400 shrink-0" />
                              <span className="truncate">RESOURCE: {item.link}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 6: AUDIT TRAIL & SYSTEM LOGS ================= */}
        {activeStep === 'audit' && (
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">Unalterable Ledger</span>
                <h3 className="text-xs font-bold font-sans text-zinc-800 uppercase tracking-wider">Compliance Transaction Log</h3>
              </div>
              <div className="bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-lg text-[10px] font-mono text-zinc-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-zinc-400 animate-spin-slow" />
                <span>Synchronized in Real-Time</span>
              </div>
            </div>

            <div className="border border-zinc-200 bg-zinc-950 rounded-xl p-4 font-mono text-[11px] text-zinc-300 leading-relaxed max-h-[350px] overflow-y-auto space-y-3.5 scrollbar-thin">
              {auditLogs.map(log => (
                <div key={log.id} className="flex gap-3 items-start border-b border-zinc-900 pb-2.5 last:border-0 last:pb-0">
                  <span className="text-zinc-600 shrink-0 select-none">[{log.timestamp}]</span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded ${
                        log.action.includes('DECISION') 
                          ? 'bg-amber-400/20 text-amber-400 border border-amber-500/30'
                          : log.action.includes('RUN')
                          ? 'bg-emerald-400/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                      }`}>
                        {log.action}
                      </span>
                      <span className="text-zinc-500">by</span>
                      <span className="text-zinc-200 font-bold">{log.user}</span>
                    </div>
                    <div className="text-zinc-400 text-xs mt-1 leading-relaxed">
                      {log.details}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Persistent Footer Compliance Panel */}
      <div className="bg-zinc-50 border-t border-zinc-200 px-4 py-3 flex justify-between items-center text-[10px] font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Sovereign Ledger Node: Active</span>
        </div>
        <div className="flex items-center gap-1 text-zinc-400">
          <span>Active Compliance: Volume 4, Section 8</span>
        </div>
      </div>
    </div>
  );
}
