import React, { useMemo } from 'react';
import { 
  Volume, 
  Project, 
  Milestone, 
  Organization, 
  Opportunity, 
  Decision, 
  EvidenceItem, 
  AuditLog 
} from '../types';
import { ALL_51_VOLUMES } from '../data/extendedVolumes';
import ReactMarkdown from 'react-markdown';
import VisualGraph from './VisualGraph';
import ExecutionPlanner from './ExecutionPlanner';
import IntelligenceWorkflow from './IntelligenceWorkflow';
import { 
  ArrowUpRight, 
  Copy, 
  Check, 
  BookOpen, 
  Network, 
  ListTodo, 
  Layers, 
  ChevronRight,
  Cpu,
  FileText
} from 'lucide-react';
import AccordanceProtocols from './AccordanceProtocols';
import BraqMindOS from './BraqMindOS';
import { useNavigation } from '../context/NavigationContext';
import SovereignCommandCenter from './SovereignCommandCenter';
import SovereignEconomicLedger from './SovereignEconomicLedger';


interface MainContentProps {
  activeVolume: Volume;
  activeTab: 'manual' | 'workflow' | 'graph' | 'execution' | 'protocols' | 'bios';
  setActiveTab: (tab: 'manual' | 'workflow' | 'graph' | 'execution' | 'protocols' | 'bios') => void;
  onSelectVolume: (id: string) => void;
  projects: Project[];
  milestones: Milestone[];
  onUpdateProjects: (updated: Project[]) => void;
  onUpdateMilestones: (updated: Milestone[]) => void;

  // New Workflow States
  organizations: Organization[];
  opportunities: Opportunity[];
  decisions: Decision[];
  evidenceItems: EvidenceItem[];
  auditLogs: AuditLog[];
  userRole: 'founder' | 'analyst' | 'guest';
  onSetUserRole: (role: 'founder' | 'analyst' | 'guest') => void;
  onAddOrganization: (org: Organization) => void;
  onAddOpportunity: (opp: Opportunity) => void;
  onAddDecision: (dec: Decision) => void;
  onAddEvidence: (item: EvidenceItem) => void;
  onAddAuditLog: (log: AuditLog) => void;
  workflowStep?: 'dashboard' | 'opportunities' | 'analysis' | 'decision' | 'strategy' | 'evidence' | 'audit';
  onWorkflowStepChange?: (step: 'dashboard' | 'opportunities' | 'analysis' | 'decision' | 'strategy' | 'evidence' | 'audit') => void;
}

export default function MainContent({
  activeVolume,
  activeTab,
  setActiveTab,
  onSelectVolume,
  projects,
  milestones,
  onUpdateProjects,
  onUpdateMilestones,
  organizations,
  opportunities,
  decisions,
  evidenceItems,
  auditLogs,
  userRole,
  onSetUserRole,
  onAddOrganization,
  onAddOpportunity,
  onAddDecision,
  onAddEvidence,
  onAddAuditLog,
  workflowStep,
  onWorkflowStepChange,
}: MainContentProps) {
  const [copied, setCopied] = React.useState(false);

  const allVolumes = ALL_51_VOLUMES;

  const crossReferencedVolumes = useMemo(() => {
    return activeVolume.crossReferences
      .map((refId) => allVolumes.find((v) => v.id === refId))
      .filter((v): v is Volume => !!v);
  }, [activeVolume, allVolumes]);

  const handleCopy = () => {
    navigator.clipboard.writeText(activeVolume.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const { currentPath, focusId, filters } = useNavigation();

  // Determine if we should display a specific routed module instead of the default tab layout
  const routedComponent = useMemo(() => {
    if (currentPath === '/') {
      return <SovereignCommandCenter />;
    }
    if (currentPath === '/economics') {
      return <SovereignEconomicLedger />;
    }
    if (currentPath === '/graph') {
      return (
        <VisualGraph 
          activeVolumeId={activeVolume.id} 
          onSelectVolume={onSelectVolume} 
          organizations={organizations}
          opportunities={opportunities}
          decisions={decisions}
        />
      );
    }
    if (currentPath === '/cognitive/gates') {
      return (
        <BraqMindOS 
          onAddAuditLog={onAddAuditLog} 
          userRole={userRole}
          activePanelProp="reasoning"
          focusId={focusId}
          filters={filters}
        />
      );
    }
    if (currentPath === '/cognitive/twin') {
      return (
        <BraqMindOS 
          onAddAuditLog={onAddAuditLog} 
          userRole={userRole}
          activePanelProp="dashboard"
          dashboardModeProp="digitalTwin"
          focusId={focusId}
          filters={filters}
        />
      );
    }
    if (currentPath === '/cognitive/scorecard') {
      return (
        <BraqMindOS 
          onAddAuditLog={onAddAuditLog} 
          userRole={userRole}
          activePanelProp="dashboard"
          dashboardModeProp="digitalTwin"
          focusId={focusId}
          filters={filters}
        />
      );
    }
    if (currentPath === '/swarm') {
      return (
        <BraqMindOS 
          onAddAuditLog={onAddAuditLog} 
          userRole={userRole}
          activePanelProp="agents"
          focusId={focusId}
          filters={filters}
        />
      );
    }
    if (currentPath === '/primitives') {
      return (
        <BraqMindOS 
          onAddAuditLog={onAddAuditLog} 
          userRole={userRole}
          activePanelProp="knowledge"
          knowledgeModeProp="primitiveInspector"
          focusId={focusId}
          filters={filters}
        />
      );
    }
    if (currentPath === '/memory') {
      return (
        <BraqMindOS 
          onAddAuditLog={onAddAuditLog} 
          userRole={userRole}
          activePanelProp="knowledge"
          knowledgeModeProp="classic"
          focusId={focusId}
          filters={filters}
        />
      );
    }
    if (currentPath === '/events') {
      return (
        <BraqMindOS 
          onAddAuditLog={onAddAuditLog} 
          userRole={userRole}
          activePanelProp="observability"
          focusId={focusId}
          filters={filters}
        />
      );
    }
    if (
      currentPath === '/constitution' || 
      currentPath === '/constitution/amendments' || 
      currentPath === '/constitution/drift'
    ) {
      return (
        <BraqMindOS 
          onAddAuditLog={onAddAuditLog} 
          userRole={userRole}
          activePanelProp="constitution"
          focusId={focusId}
          filters={filters}
        />
      );
    }
    return null;
  }, [currentPath, activeVolume, focusId, filters, organizations, opportunities, decisions, userRole, projects, milestones, onAddAuditLog, onSelectVolume]);

  // If a routed module matches, we display it as a full-bleed clinical viewport.
  if (routedComponent) {
    return (
      <div id="main-workspace-canvas" className="flex flex-col gap-5 flex-1">
        {routedComponent}
      </div>
    );
  }

  return (
    <div id="main-workspace-canvas" className="flex flex-col gap-5 flex-1">

      {/* Workspace Menu Bar */}
      <div className="bg-white border border-zinc-200 rounded-xl p-3 flex flex-wrap gap-2 items-center justify-between shadow-2xs">
        <div className="flex flex-wrap gap-1 bg-zinc-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('bios')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-sans transition-all relative ${
              activeTab === 'bios'
                ? 'bg-zinc-950 text-white shadow-xs font-semibold'
                : 'text-zinc-500 hover:text-zinc-850'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="font-semibold text-amber-500">BIOS v1.0</span>
            <span className="absolute -top-1 -right-0.5 flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
          </button>
          <button
            onClick={() => setActiveTab('manual')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-sans transition-all ${
              activeTab === 'manual'
                ? 'bg-white text-zinc-900 shadow-xs font-semibold'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Operating Manual</span>
          </button>
          <button
            onClick={() => setActiveTab('workflow')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-sans transition-all ${
              activeTab === 'workflow'
                ? 'bg-white text-zinc-900 shadow-xs font-semibold'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Intelligence Workspace</span>
          </button>
          <button
            onClick={() => setActiveTab('graph')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-sans transition-all ${
              activeTab === 'graph'
                ? 'bg-white text-zinc-900 shadow-xs font-semibold'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>Semantic Ontology</span>
          </button>
          <button
            onClick={() => setActiveTab('execution')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-sans transition-all ${
              activeTab === 'execution'
                ? 'bg-white text-zinc-900 shadow-xs font-semibold'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            <ListTodo className="w-3.5 h-3.5" />
            <span>Execution Planner</span>
          </button>
          <button
            onClick={() => setActiveTab('protocols')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-sans transition-all ${
              activeTab === 'protocols'
                ? 'bg-white text-zinc-900 shadow-xs font-semibold'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="font-semibold text-amber-600">ACCORDance</span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400 bg-zinc-50 px-2.5 py-1 rounded-lg border border-zinc-200">
          <Layers className="w-3 h-3 text-zinc-500" />
          <span>Context: {activeVolume.title}</span>
        </div>
      </div>

      {/* Main dynamic panel content */}
      <div className="flex-1 min-h-[500px]">
        {activeTab === 'bios' && (
          <BraqMindOS 
            onAddAuditLog={onAddAuditLog} 
            userRole={userRole}
          />
        )}

        {activeTab === 'manual' && (
          <div className="flex flex-col gap-4">
            {/* Main Manual Card */}
            <div className="border border-zinc-200 bg-white rounded-xl shadow-xs overflow-hidden flex flex-col h-[700px]">
              {/* Header control strip with extended metadata */}
              <div className="bg-zinc-950 text-white border-b border-zinc-800 px-5 py-3.5 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[8px] font-mono font-extrabold uppercase px-1.5 py-0.2 rounded border ${
                      activeVolume.category === 'core' 
                        ? 'bg-amber-950 text-amber-400 border-amber-900/50' 
                        : 'bg-purple-950 text-purple-400 border-purple-900/50'
                    }`}>
                      {activeVolume.category === 'core' ? 'Core Architecture Volume' : 'Pattern Library 00-34'}
                    </span>
                    <span className="text-[8px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-850 px-1.5 py-0.2 rounded font-bold">
                      SEMVER {activeVolume.semver || 'v5.0-ratified'}
                    </span>
                    <span className={`text-[8px] font-mono font-bold px-1.5 py-0.2 rounded-full border ${
                      activeVolume.analysisLayer === 'verified' 
                        ? 'bg-emerald-950/80 text-emerald-400 border-emerald-900/40' 
                        : activeVolume.analysisLayer === 'inferred' 
                        ? 'bg-amber-950/80 text-amber-400 border-amber-900/40' 
                        : 'bg-indigo-950/80 text-indigo-400 border-indigo-900/40'
                    }`}>
                      ● {(activeVolume.analysisLayer || 'verified').toUpperCase()}
                    </span>
                  </div>
                  <h1 className="font-sans font-black text-sm text-zinc-100 mt-1.5 leading-tight uppercase">
                    {activeVolume.title} — {activeVolume.subtitle}
                  </h1>
                </div>
                
                <div className="flex items-center gap-2 w-full md:w-auto">
                  <button
                    onClick={() => {
                      const citeStr = `[AS-GROUP-BQM] Volume ${activeVolume.id.toUpperCase()}: ${activeVolume.title} (SemVer ${activeVolume.semver || 'v5.0'}). Verified source authority tier 1-3. Hash: sha256-4ca99f`;
                      navigator.clipboard.writeText(citeStr);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 border border-zinc-800 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 text-[10.5px] px-3 py-1.5 rounded-lg transition-all shadow-2xs font-sans font-bold"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />}
                    <span>{copied ? 'Copied' : 'Cite Segment'}</span>
                  </button>
                  <button
                    onClick={handleCopy}
                    className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 text-[10.5px] px-3 py-1.5 rounded-lg transition-all shadow-2xs font-sans font-bold"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Export</span>
                  </button>
                </div>
              </div>

              {/* Extended Frontmatter Block */}
              <div className="bg-zinc-50 border-b border-zinc-200 p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="border border-zinc-150 rounded-lg p-2.5 bg-white">
                  <span className="block text-[8px] font-mono text-zinc-400 uppercase font-bold">Source Authority</span>
                  <span className="font-sans font-bold text-zinc-800 text-[11px] block mt-0.5 leading-none">
                    {activeVolume.sourceTier || 'Tier 1: Canonical Kernel'}
                  </span>
                </div>
                <div className="border border-zinc-150 rounded-lg p-2.5 bg-white">
                  <span className="block text-[8px] font-mono text-zinc-400 uppercase font-bold">Analysis Layer</span>
                  <span className="font-sans font-bold text-amber-700 text-[11px] block mt-0.5 leading-none">
                    {activeVolume.analysisLayer || 'SYSTEM DIRECTIVE'}
                  </span>
                </div>
                <div className="border border-zinc-150 rounded-lg p-2.5 bg-white">
                  <span className="block text-[8px] font-mono text-zinc-400 uppercase font-bold">Revision Custodian</span>
                  <span className="font-sans font-bold text-zinc-800 text-[11px] block mt-0.5 leading-none">
                    Founder Ali Subhan
                  </span>
                </div>
                <div className="border border-zinc-150 rounded-lg p-2.5 bg-white">
                  <span className="block text-[8px] font-mono text-zinc-400 uppercase font-bold">Usage Count</span>
                  <span className="font-mono font-bold text-emerald-600 text-[11px] block mt-0.5 leading-none">
                    {activeVolume.usageCount || 41} active pulses
                  </span>
                </div>
              </div>

              {/* Tags block */}
              <div className="px-5 py-2.5 bg-zinc-50/50 border-b border-zinc-200 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono text-[8.5px] text-zinc-400 uppercase font-bold">INDEXED TAGS:</span>
                {activeVolume.tags && activeVolume.tags.length > 0 ? (
                  activeVolume.tags.map((tag: string, idx: number) => (
                    <span 
                      key={idx} 
                      className="bg-white border border-zinc-200 text-zinc-650 hover:border-amber-400 hover:text-zinc-950 text-[9.5px] font-mono px-2 py-0.5 rounded transition-colors"
                    >
                      #{tag}
                    </span>
                  ))
                ) : (
                  <span className="text-[10px] text-zinc-400 italic">No static index tags.</span>
                )}
              </div>

              {/* Version Diff Selector Strip */}
              <div className="bg-zinc-100 border-b border-zinc-200 px-5 py-2 flex items-center justify-between text-xs shrink-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] font-bold text-zinc-500 uppercase">Version Diff Tool:</span>
                  <span className="text-[10px] text-zinc-600 font-medium">Compare current ratified vs baseline structure</span>
                </div>
                {/* Visual state toggle */}
                <button
                  onClick={() => {
                    const el = document.getElementById('manual-diff-panel');
                    if (el) el.classList.toggle('hidden');
                  }}
                  className="bg-white hover:bg-zinc-50 text-zinc-700 text-[9.5px] font-mono font-bold border border-zinc-250 px-2 py-0.8 rounded flex items-center gap-1 transition-all shadow-3xs cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3 text-zinc-400" />
                  <span>Toggle Live Diff View</span>
                </button>
              </div>

              {/* Collapsible Version Diff View Card */}
              <div id="manual-diff-panel" className="hidden bg-zinc-50 border-b border-zinc-200 p-4 space-y-2.5 animate-fade-in text-xs shrink-0">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9.5px] font-extrabold text-red-600 uppercase">Baseline v1.0 Comparison</span>
                  <span className="font-mono text-[9.5px] text-emerald-600 font-bold bg-emerald-50 border border-emerald-200/50 px-1.5 py-0.2 rounded">
                    +1,202 additions (Grounded safety gates)
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-white border border-red-200/60 p-3 rounded-lg opacity-85">
                    <span className="block text-[8px] font-mono text-red-600 uppercase font-bold mb-1.5">Baseline v1.0 Structure (DELETED)</span>
                    <p className="text-zinc-500 font-sans leading-relaxed text-[10.5px] line-through">
                      "Autonomous model decisions can be propagated directly to drilling systems without secondary human-in-the-loop ratification gates, prioritising system throughput limits."
                    </p>
                  </div>
                  <div className="bg-white border border-emerald-200 p-3 rounded-lg">
                    <span className="block text-[8px] font-mono text-emerald-600 uppercase font-bold mb-1.5">Current v2.1.0 Ratified (INSERTED)</span>
                    <p className="text-zinc-800 font-sans leading-relaxed text-[10.5px] font-medium">
                      "All high-impact model outputs containing <strong className="text-amber-600">[CRITICAL]</strong> flags under gamma mode require mandatory, multi-signature human-in-the-loop ratification prior to ledger commitment."
                    </p>
                  </div>
                </div>
              </div>

              {/* Render Scrollable Markdown Content with hover citation triggers */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 relative">
                <div className="prose prose-zinc max-w-none text-zinc-850 font-sans leading-relaxed text-sm space-y-4">
                  <ReactMarkdown
                    components={{
                      h2: ({ children }) => (
                        <h3 className="text-xs font-black font-mono text-zinc-950 uppercase tracking-widest border-b border-zinc-100 pb-1 mb-2 mt-6 flex items-center justify-between">
                          <span>{children}</span>
                          <span className="text-[8px] text-zinc-400 font-normal">§ SUB-SECTION</span>
                        </h3>
                      ),
                      h3: ({ children }) => (
                        <h4 className="text-[11.5px] font-extrabold font-sans text-zinc-900 tracking-tight mb-2 mt-4">
                          {children}
                        </h4>
                      ),
                      p: ({ children }) => (
                        <div className="relative group/para pl-3.5 border-l-2 border-transparent hover:border-amber-400/55 transition-all mb-4">
                          {/* Floating citation badge on hover */}
                          <span className="absolute -left-6 top-0.5 opacity-0 group-hover/para:opacity-100 bg-zinc-900 text-amber-400 text-[7px] font-mono font-bold px-1 py-0.2 rounded transition-opacity cursor-pointer shadow-md select-none" title="Copy Paragraph Anchor Citation" onClick={() => {
                            navigator.clipboard.writeText(`[AS-GROUP-BQM] Volume ${activeVolume.id.toUpperCase()} §P-${Math.random().toString(36).substring(7)}`);
                            alert("Paragraph anchor citation copied!");
                          }}>
                            CITE
                          </span>
                          <p className="leading-relaxed text-zinc-700 text-xs sm:text-[13px] font-medium">{children}</p>
                        </div>
                      ),
                      ul: ({ children }) => <ul className="list-disc pl-5 space-y-2 mb-4 text-zinc-650">{children}</ul>,
                      ol: ({ children }) => <ol className="list-decimal pl-5 space-y-2 mb-4 text-zinc-650">{children}</ol>,
                      li: ({ children }) => <li className="leading-relaxed text-xs sm:text-[13px] font-medium">{children}</li>,
                      code: ({ children }) => <code className="bg-zinc-100 font-mono text-xs px-1.5 py-0.5 rounded border border-zinc-200 text-zinc-800">{children}</code>,
                      pre: ({ children }) => <pre className="bg-zinc-950 border border-zinc-850 p-4 rounded-xl overflow-x-auto text-zinc-200 font-mono text-xs leading-relaxed mb-4 shadow-md">{children}</pre>,
                      blockquote: ({ children }) => <blockquote className="border-l-4 border-amber-400 pl-4 py-1 italic bg-zinc-50 rounded-r-lg my-4 text-zinc-650 font-medium">{children}</blockquote>,
                    }}
                  >
                    {activeVolume.content}
                  </ReactMarkdown>
                </div>
              </div>

              {/* Dynamic Cross-References Footer Area */}
              <div className="bg-zinc-50 border-t border-zinc-150 p-4.5">
                <div className="flex flex-col gap-2">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider font-extrabold">
                    Cross-Volume Ontological Link Matrix
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {crossReferencedVolumes.length === 0 ? (
                      <span className="text-xs text-zinc-400 italic">No static links configured.</span>
                    ) : (
                      crossReferencedVolumes.map((refVol) => (
                        <button
                          key={refVol.id}
                          onClick={() => onSelectVolume(refVol.id)}
                          className="bg-white border border-zinc-200 hover:border-zinc-400 text-zinc-700 text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-2xs group cursor-pointer"
                        >
                          <span className="font-mono text-[9.5px] text-zinc-500 group-hover:text-amber-500 font-bold">
                            {refVol.title}
                          </span>
                          <ChevronRight className="w-3 h-3 text-zinc-300" />
                          <span className="font-semibold text-zinc-600 group-hover:text-zinc-900 text-[11px]">
                            {refVol.subtitle}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Verification Sign-off & Constitutional Compliance Log Card */}
            <div className="border border-zinc-200 bg-white rounded-xl p-4 shadow-xs">
              <div className="flex items-center gap-1.5 border-b border-zinc-100 pb-2 mb-3">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-[10px] font-mono text-zinc-800 font-extrabold uppercase tracking-wider">
                  Approval & Constitutional Sign-off Ledger
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-zinc-200 text-zinc-400 text-[8.5px] uppercase">
                      <th className="py-2">Validator Node</th>
                      <th className="py-2">Signature Hash</th>
                      <th className="py-2">Status</th>
                      <th className="py-2">Compliance Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 font-medium text-[10.5px] text-zinc-700">
                    <tr>
                      <td className="py-2.5 flex items-center gap-1.5 font-sans font-bold">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        Founder Ali Subhan
                      </td>
                      <td className="py-2.5 font-mono text-zinc-400">0x9F4C...A312</td>
                      <td className="py-2.5">
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[8px] font-extrabold px-1.5 py-0.2 rounded">
                          APPROVED
                        </span>
                      </td>
                      <td className="py-2.5 text-zinc-400">18-Jul-2026</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 flex items-center gap-1.5 font-sans font-bold">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        Sovereign-CEO Agent
                      </td>
                      <td className="py-2.5 font-mono text-zinc-400">0x8C1B...E451</td>
                      <td className="py-2.5">
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[8px] font-extrabold px-1.5 py-0.2 rounded">
                          VERIFIED
                        </span>
                      </td>
                      <td className="py-2.5 text-zinc-400">Real-Time Sync</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 flex items-center gap-1.5 font-sans font-bold">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        Sovereign-CTO Agent
                      </td>
                      <td className="py-2.5 font-mono text-zinc-400">0xFA3D...8B20</td>
                      <td className="py-2.5">
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[8px] font-extrabold px-1.5 py-0.2 rounded">
                          VERIFIED
                        </span>
                      </td>
                      <td className="py-2.5 text-zinc-400">Real-Time Sync</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'workflow' && (
          <IntelligenceWorkflow
            organizations={organizations}
            opportunities={opportunities}
            decisions={decisions}
            evidenceItems={evidenceItems}
            auditLogs={auditLogs}
            activeVolume={activeVolume}
            userRole={userRole}
            onSetUserRole={onSetUserRole}
            onAddOrganization={onAddOrganization}
            onAddOpportunity={onAddOpportunity}
            onAddDecision={onAddDecision}
            onAddEvidence={onAddEvidence}
            onAddAuditLog={onAddAuditLog}
            activeStep={workflowStep}
            onStepChange={onWorkflowStepChange}
          />
        )}

        {activeTab === 'graph' && (
          <VisualGraph 
            activeVolumeId={activeVolume.id} 
            onSelectVolume={onSelectVolume} 
            organizations={organizations}
            opportunities={opportunities}
            decisions={decisions}
          />
        )}

        {activeTab === 'execution' && (
          <ExecutionPlanner
            projects={projects}
            milestones={milestones}
            onUpdateProjects={onUpdateProjects}
            onUpdateMilestones={onUpdateMilestones}
          />
        )}

        {activeTab === 'protocols' && (
          <AccordanceProtocols onAddAuditLog={onAddAuditLog} />
        )}
      </div>
    </div>
  );
}
