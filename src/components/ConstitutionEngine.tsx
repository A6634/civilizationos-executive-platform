import React, { useState, useMemo, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { useParams, Link } from 'react-router-dom';
import { useNavigation } from '../context/NavigationContext';
import { useMode } from '../context/ModeContext';
import {
  Scale,
  Search,
  Shield,
  ShieldAlert,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Plus,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Lock,
  User,
  Vote,
  Activity,
  History,
  Check,
  X,
  Play,
  Settings,
  HelpCircle,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  invariants as initialInvariants,
  violations as initialViolations,
  proposals as initialProposals,
  scanLogs as initialScanLogs,
  ConstitutionalInvariant,
  InvariantViolation,
  AmendmentProposal,
  DriftScanLog
} from '../data/constitution';
import { AuditLog } from '../types';

interface ConstitutionEngineProps {
  onAddAuditLog?: (log: AuditLog) => void;
}

export default function ConstitutionEngine({ onAddAuditLog }: ConstitutionEngineProps) {
  const { currentPath, navigateTo } = useNavigation();
  const { mode: protocolMode } = useMode();
  const { subView } = useParams<{ subView?: string }>();

  // State
  const [invariants, setInvariants] = useState<ConstitutionalInvariant[]>(() => {
    const saved = localStorage.getItem('braqmind_invariants');
    return saved ? JSON.parse(saved) : initialInvariants;
  });

  const [violations, setViolations] = useState<InvariantViolation[]>(() => {
    const saved = localStorage.getItem('braqmind_violations');
    return saved ? JSON.parse(saved) : initialViolations;
  });

  const [proposals, setProposals] = useState<AmendmentProposal[]>(() => {
    const saved = localStorage.getItem('braqmind_proposals');
    return saved ? JSON.parse(saved) : initialProposals;
  });

  const [scanLogs, setScanLogs] = useState<DriftScanLog[]>(() => {
    const saved = localStorage.getItem('braqmind_scan_logs');
    return saved ? JSON.parse(saved) : initialScanLogs;
  });

  const [kernelPolicyEntities, setKernelPolicyEntities] = useState<any[]>([]);

  useEffect(() => {
    const fetchKernelPolicies = async () => {
      try {
        const res = await fetch('/api/kernel/entities');
        if (res.ok) {
          const entities = await res.json();
          const policies = (Array.isArray(entities) ? entities : []).filter(
            (e: any) => e.primitiveType === 'Policy'
          );
          setKernelPolicyEntities(policies);
        }
      } catch (err) {
        console.error('Failed to fetch kernel policy entities in ConstitutionEngine', err);
      }
    };
    fetchKernelPolicies();
  }, []);

  // UI States
  const [activeTab, setActiveTab] = useState<'invariants' | 'drift' | 'amendments'>('invariants');
  const [selectedInvariantId, setSelectedInvariantId] = useState<string>('INV-01');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  // Scanning State
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [currentScanningModule, setCurrentScanningModule] = useState('');
  const [tempLogs, setTempLogs] = useState<string[]>([]);
  const [autoScanEnabled, setAutoScanEnabled] = useState(false);

  // Form States
  const [showDraftForm, setShowDraftForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newTargetId, setNewTargetId] = useState('INV-01');
  const [newJustification, setNewJustification] = useState('');
  const [newProposer, setNewProposer] = useState('Sovereign-COO');

  // Crisis Override Protocol State
  const [founderOverrideActive, setFounderOverrideActive] = useState(() => {
    return localStorage.getItem('braqmind_founder_override') === 'true';
  });
  const [showCrisisModal, setShowCrisisModal] = useState(false);
  const [crisisConfirmInput, setCrisisConfirmInput] = useState('');

  // Interactive Verification Simulation
  const [simulatingVerificationId, setSimulatingVerificationId] = useState<string | null>(null);
  const [verificationOutput, setVerificationOutput] = useState<string[]>([]);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('braqmind_invariants', JSON.stringify(invariants));
  }, [invariants]);

  useEffect(() => {
    localStorage.setItem('braqmind_violations', JSON.stringify(violations));
  }, [violations]);

  useEffect(() => {
    localStorage.setItem('braqmind_proposals', JSON.stringify(proposals));
  }, [proposals]);

  useEffect(() => {
    localStorage.setItem('braqmind_scan_logs', JSON.stringify(scanLogs));
  }, [scanLogs]);

  useEffect(() => {
    localStorage.setItem('braqmind_founder_override', founderOverrideActive.toString());
  }, [founderOverrideActive]);

  // Sync Tab with Route Params
  useEffect(() => {
    if (subView === 'amendments') {
      setActiveTab('amendments');
    } else if (subView === 'drift') {
      setActiveTab('drift');
    } else {
      setActiveTab('invariants');
    }
  }, [subView]);

  // Selected invariant object
  const activeInvariant = useMemo(() => {
    return invariants.find(i => i.id === selectedInvariantId) || invariants[0];
  }, [invariants, selectedInvariantId]);

  // Handle Tab Switch (Updates Router)
  const handleTabChange = (tab: 'invariants' | 'drift' | 'amendments') => {
    setActiveTab(tab);
    if (tab === 'invariants') {
      navigateTo('/constitution');
    } else {
      navigateTo(`/constitution/${tab}`);
    }
  };

  // Categories
  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(invariants.map(i => i.category)))];
  }, [invariants]);

  // Filtered Invariants
  const filteredInvariants = useMemo(() => {
    return invariants.filter(i => {
      const matchesSearch = i.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.text.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCat = categoryFilter === 'All' || i.category === categoryFilter;
      return matchesSearch && matchesCat;
    });
  }, [invariants, searchQuery, categoryFilter]);

  // Active violations for the selected invariant
  const activeInvariantViolations = useMemo(() => {
    return violations.filter(v => v.invariantId === selectedInvariantId);
  }, [violations, selectedInvariantId]);

  // Simulated Full Scan
  const runFullScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setScanProgress(0);
    setTempLogs([]);

    const modules = [
      { name: 'Sovereign Command Center', checked: ['INV-01', 'INV-11', 'INV-12', 'INV-16'] },
      { name: 'Cognitive Reasoning Panel', checked: ['INV-01', 'INV-02', 'INV-06', 'INV-13'] },
      { name: 'Swarm Command', checked: ['INV-04', 'INV-07'] },
      { name: 'Primitive Inspector', checked: ['INV-05', 'INV-09', 'INV-10'] },
      { name: 'Economic Ledger', checked: ['INV-03', 'INV-14'] },
      { name: 'Digital Twin Sandbox', checked: ['INV-06', 'INV-08', 'INV-15'] }
    ];

    let currentModuleIdx = 0;
    
    const interval = setInterval(() => {
      if (currentModuleIdx >= modules.length) {
        clearInterval(interval);
        setIsScanning(false);
        setScanProgress(100);
        setCurrentScanningModule('System Scan Complete');
        
        // Add completion log
        const isFail = violations.length > 0 && !founderOverrideActive;
        const newLog: DriftScanLog = {
          id: `LOG-${Date.now()}`,
          timestamp: 'Just now',
          module: 'Full OS Registry',
          status: isFail ? 'FAIL' : 'PASS',
          details: isFail 
            ? `Drift Scan compiled with ${violations.length} unresolved invariants breached.` 
            : 'All invariants certified: zero system ontological drift detected.'
        };
        setScanLogs(prev => [newLog, ...prev]);

        if (onAddAuditLog) {
          onAddAuditLog({
            id: `AUDIT-${Date.now()}`,
            action: 'CONSTITUTION_SCAN_COMPLETE',
            user: 'Invariant-Auditor',
            timestamp: new Date().toLocaleTimeString(),
            details: `Continuous drift scan finished. Status: ${isFail ? 'FAILING' : 'HEALTHY'}.`
          });
        }
        return;
      }

      const mod = modules[currentModuleIdx];
      setCurrentScanningModule(mod.name);
      setScanProgress(Math.floor(((currentModuleIdx + 1) / modules.length) * 100));

      // Append verification logs
      const moduleLogs = mod.checked.map(invId => {
        const matchedInv = invariants.find(inv => inv.id === invId);
        const hasViol = violations.some(v => v.invariantId === invId && v.module === mod.name);
        
        if (hasViol && !founderOverrideActive) {
          return `⚠️ [DRIFT DETECTED] ${mod.name} has breached Invariant ${invId} (${matchedInv?.title})`;
        }
        return `✅ [PASS] Checking Invariant ${invId} on ${mod.name} ... Confirmed.`;
      });

      setTempLogs(prev => [...prev, ...moduleLogs]);
      currentModuleIdx++;
    }, 1200);
  };

  // Simulated Single Invariant Verification Run
  const runSingleVerification = (invId: string) => {
    if (simulatingVerificationId) return;
    setSimulatingVerificationId(invId);
    setVerificationOutput([`[${new Date().toLocaleTimeString()}] Initialising integrity audit pipeline for Invariant ${invId}...`]);

    const steps = [
      'Locating dependent software modules in memory bounds...',
      'Mapping execution graph nodes to system manuals validation certificates...',
      'Running ontological integrity sweep and analyzing state drift...',
      'Verifying digital twin temporal state matrices...',
      'Finalising report...'
    ];

    let stepIdx = 0;
    const interval = setInterval(() => {
      if (stepIdx >= steps.length) {
        clearInterval(interval);
        const hasViol = violations.some(v => v.invariantId === invId) && !founderOverrideActive;
        
        setVerificationOutput(prev => [
          ...prev,
          hasViol 
            ? `🛑 [AUDIT REPORT - FAIL]: Invariant ${invId} contains active unresolved drift signatures. Remediation required!`
            : `❇️ [AUDIT REPORT - PASS]: Invariant ${invId} meets all structural and execution invariants. 100% compliant.`
        ]);
        setSimulatingVerificationId(null);
        return;
      }

      setVerificationOutput(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${steps[stepIdx]}`]);
      stepIdx++;
    }, 800);
  };

  // Submit Draft Amendment Proposal
  const handleDraftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;

    const newProposal: AmendmentProposal = {
      id: `PROP-${(proposals.length + 1).toString().padStart(3, '0')}`,
      title: newTitle,
      description: newDesc,
      targetInvariantId: newTargetId,
      justification: newJustification,
      proposer: newProposer,
      status: 'OBSERVATION',
      daysRemaining: 30,
      votes: []
    };

    setProposals(prev => [newProposal, ...prev]);
    setShowDraftForm(false);
    
    // Clear form
    setNewTitle('');
    setNewDesc('');
    setNewJustification('');

    // Log event
    if (onAddAuditLog) {
      onAddAuditLog({
        id: `AUDIT-${Date.now()}`,
        action: 'CONSTITUTION_PROPOSAL_SUBMITTED',
        user: newProposer,
        timestamp: new Date().toLocaleTimeString(),
        details: `Submitted new constitutional amendment proposal ${newProposal.id}: "${newProposal.title}"`
      });
    }
  };

  // Cast Vote Simulation
  const castSimulatedVote = (propId: string, memberName: string, voteType: 'YES' | 'NO' | 'ABSTAIN') => {
    setProposals(prev => prev.map(p => {
      if (p.id !== propId) return p;
      
      const existingVoteIdx = p.votes.findIndex(v => v.name === memberName);
      let updatedVotes = [...p.votes];

      if (existingVoteIdx >= 0) {
        updatedVotes[existingVoteIdx] = { ...updatedVotes[existingVoteIdx], vote: voteType };
      } else {
        const avatars: Record<string, string> = {
          'Sovereign-CEO': '💼',
          'Sovereign-CTO': '⚙️',
          'Sovereign-COO': '📡',
          'Sovereign-CFO': '🪙',
          'Sovereign-Advisor': '🔬',
          'Invariant-Auditor': '🛡️',
          'Mining-Analyst': '⛏️'
        };
        updatedVotes.push({
          name: memberName,
          avatar: avatars[memberName] || '👤',
          vote: voteType
        });
      }

      // Check voting consensus
      const yesVotes = updatedVotes.filter(v => v.vote === 'YES').length;
      let newStatus = p.status;
      if (yesVotes >= 6) {
        newStatus = 'PASSED';
        // Apply amendment effects by updating invariants!
        applyPassedProposal(p);
      } else if (updatedVotes.filter(v => v.vote === 'NO').length >= 4) {
        newStatus = 'REJECTED';
      }

      return {
        ...p,
        status: newStatus,
        votes: updatedVotes
      };
    }));

    if (onAddAuditLog) {
      onAddAuditLog({
        id: `AUDIT-${Date.now()}`,
        action: 'VOTE_CAST',
        user: memberName,
        timestamp: new Date().toLocaleTimeString(),
        details: `Cast vote [${voteType}] on constitutional proposal ${propId}.`
      });
    }
  };

  // Trigger state transition of proposal from DRAFT/OBSERVATION to VOTING
  const transitionProposalToVoting = (propId: string) => {
    setProposals(prev => prev.map(p => {
      if (p.id !== propId) return p;
      return {
        ...p,
        status: 'VOTING',
        daysRemaining: 14,
        votes: [
          { name: 'Sovereign-CTO', avatar: '⚙️', vote: 'YES' },
          { name: 'Invariant-Auditor', avatar: '🛡️', vote: 'ABSTAIN' }
        ]
      };
    }));
  };

  // Apply constitutional upgrade upon proposal passed
  const applyPassedProposal = (prop: AmendmentProposal) => {
    setInvariants(prev => prev.map(inv => {
      if (inv.id !== prop.targetInvariantId) return inv;
      return {
        ...inv,
        status: 'PASS',
        lastChecked: 'Just now',
        text: `${inv.text} (Amended per ${prop.id}: ${prop.title})`
      };
    }));

    if (onAddAuditLog) {
      onAddAuditLog({
        id: `AUDIT-${Date.now()}`,
        action: 'CONSTITUTION_UPGRADED',
        user: 'AS Group Council',
        timestamp: new Date().toLocaleTimeString(),
        details: `Proposal ${prop.id} ratified. Active system invariants compiled to core kernel memory.`
      });
    }
  };

  // Resolve / Remediate active violation
  const remediateViolation = (violId: string) => {
    const matchedViol = violations.find(v => v.id === violId);
    if (!matchedViol) return;

    // Filter out violation
    setViolations(prev => prev.filter(v => v.id !== violId));

    // Update Invariant status if no more violations exist
    const hasRemainingViolations = violations.filter(v => v.invariantId === matchedViol.invariantId && v.id !== violId).length > 0;
    
    setInvariants(prev => prev.map(inv => {
      if (inv.id !== matchedViol.invariantId) return inv;
      return {
        ...inv,
        status: hasRemainingViolations ? 'FLAG' : 'PASS',
        violationsCount: Math.max(0, inv.violationsCount - 1),
        lastChecked: 'Just now'
      };
    }));

    if (onAddAuditLog) {
      onAddAuditLog({
        id: `AUDIT-${Date.now()}`,
        action: 'VIOLATION_REMEDIATED',
        user: 'Founder-Ali-Subhan',
        timestamp: new Date().toLocaleTimeString(),
        details: `Triggered tactical remediation for violation ${violId} (${matchedViol.invariantTitle}) in ${matchedViol.module}.`
      });
    }
  };

  // Enable Founder Override
  const enableFounderOverride = () => {
    setFounderOverrideActive(true);
    setShowCrisisModal(false);
    setCrisisConfirmInput('');

    // Change all failing/flagged invariants to PASS via override stamp
    setInvariants(prev => prev.map(inv => ({
      ...inv,
      status: 'PASS',
      lastChecked: 'Override Approved'
    })));

    if (onAddAuditLog) {
      onAddAuditLog({
        id: `AUDIT-${Date.now()}`,
        action: 'FOUNDER_OVERRIDE_ENABLED',
        user: 'Ali-Subhan',
        timestamp: new Date().toLocaleTimeString(),
        details: '⚠️ FOUNDER OVERRIDE SIGNATURE ENTERED. CONSTITUTION ENFORCEMENT SUSPENDED UNDER CRISIS PROTOCOLS.'
      });
    }
  };

  // Disable Founder Override
  const disableFounderOverride = () => {
    setFounderOverrideActive(false);
    // Reset to realistic state
    setInvariants(initialInvariants);
    setViolations(initialViolations);

    if (onAddAuditLog) {
      onAddAuditLog({
        id: `AUDIT-${Date.now()}`,
        action: 'FOUNDER_OVERRIDE_DISABLED',
        user: 'Ali-Subhan',
        timestamp: new Date().toLocaleTimeString(),
        details: 'Founder override disengaged. Constitutional verification gates re-established across all sovereign enclaves.'
      });
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-1.5 md:p-4">
      
      {/* FOUNDER OVERRIDE CRISIS ALERTER */}
      {founderOverrideActive && (
        <div className="bg-red-50 border border-red-300 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-[0_0_15px_rgba(239,68,68,0.15)] animate-pulse">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-600 rounded-lg text-white">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-sans font-black uppercase text-xs tracking-wide text-red-900">
                🚨 Founder Override Mode Engaged — Constitutional Isolation Activated
              </h3>
              <p className="text-[10px] font-mono text-red-600">
                Invariant enforcement pipelines suspended. Signed by Root Key Ali Subhan.
              </p>
            </div>
          </div>
          <button
            onClick={disableFounderOverride}
            className="w-full sm:w-auto px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white font-sans font-bold text-[10px] uppercase tracking-wider rounded-lg transition-colors shadow-sm cursor-pointer"
          >
            Disengage Override
          </button>
        </div>
      )}

      {/* HEADER SECTION */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-4 md:p-6 shadow-2xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="p-1.5 bg-zinc-950 rounded-lg text-amber-400">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[8px] font-mono text-zinc-400 uppercase font-bold tracking-widest block">
                Sovereign Guard & Verification
              </span>
              <h1 className="text-xl font-sans font-black uppercase text-zinc-900 tracking-tight">
                Constitution & Laws Engine
              </h1>
            </div>
          </div>
          <p className="text-xs text-zinc-500 font-sans max-w-2xl leading-relaxed">
            Observe, audit, and amend the core governance substrate of CivilizationOS. The 17 inviolable principles serve as the self-defending immune system protecting digital twins, agents, and ledgers.
          </p>
        </div>

        {/* STATUS BRIEF */}
        <div className="flex flex-wrap items-center gap-3 bg-zinc-50 border border-zinc-150 p-3 rounded-xl w-full md:w-auto shadow-inner">
          <div className="flex items-center gap-2 pr-3 border-r border-zinc-200">
            <span className="relative flex h-2.5 w-2.5">
              {violations.length > 0 && !founderOverrideActive ? (
                <>
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                </>
              ) : (
                <>
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </>
              )}
            </span>
            <span className="text-xs font-mono font-bold text-zinc-700">
              {violations.length > 0 && !founderOverrideActive ? 'DRIFT DEVIATION' : 'SECURED & ALIGNED'}
            </span>
          </div>
          <div className="text-[10px] font-mono text-zinc-400">
            Scan status: <strong className="text-zinc-700">OK (2m ago)</strong>
          </div>
        </div>
      </div>

      {/* TABS HEADER */}
      <div className="flex border-b border-zinc-200 bg-white p-1 rounded-xl border max-w-md">
        {(['invariants', 'drift', 'amendments'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => handleTabChange(tab)}
            className={`flex-1 py-2 text-center text-xs font-mono font-bold rounded-lg transition-all capitalize cursor-pointer ${
              activeTab === tab
                ? 'bg-zinc-950 text-white shadow-xs'
                : 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-50'
            }`}
          >
            {tab === 'invariants' ? '⚖️ Ledger' : tab === 'drift' ? '📡 Scanner' : '🧠 Amendments'}
          </button>
        ))}
      </div>

      {/* ACTIVE TAB: INVARIANT LEDGER */}
      {activeTab === 'invariants' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT: INVARIANT LIST PANEL */}
          <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl p-4 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <h2 className="text-xs font-mono font-black uppercase text-zinc-400 tracking-wider">
                Invariant Ledger (17 Constraints)
              </h2>
              {violations.length > 0 && !founderOverrideActive && (
                <span className="bg-red-100 text-red-800 border border-red-200 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 animate-pulse" /> {violations.length} Active Drifts
                </span>
              )}
            </div>

            {/* FILTERS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-zinc-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Filter constraints..."
                  className="w-full pl-8 pr-3 py-2 border border-zinc-200 rounded-xl bg-zinc-50/50 text-xs focus:outline-hidden focus:border-zinc-800"
                />
              </div>
              <select
                value={categoryFilter}
                onChange={e => setCategoryFilter(e.target.value)}
                className="w-full px-2 py-2 border border-zinc-200 rounded-xl bg-zinc-50/50 text-xs focus:outline-hidden focus:border-zinc-800"
              >
                <option value="All">All Categories</option>
                {categories.filter(c => c !== 'All').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* SCROLLABLE LIST */}
            <div className="space-y-2.5 max-h-[580px] overflow-y-auto pr-1">
              <AnimatePresence mode="popLayout">
                {filteredInvariants.map(inv => {
                  const isSelected = inv.id === selectedInvariantId;
                  const itemViolations = violations.filter(v => v.invariantId === inv.id);
                  const hasViolations = itemViolations.length > 0 && !founderOverrideActive;
                  const itemStatus = hasViolations ? 'FAIL' : inv.status;

                  return (
                    <motion.div
                      layoutId={`inv-card-${inv.id}`}
                      key={inv.id}
                      onClick={() => setSelectedInvariantId(inv.id)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-zinc-950 bg-zinc-50 shadow-inner'
                          : 'border-zinc-150 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono font-bold text-zinc-400">{inv.id}</span>
                          <h3 className="font-sans font-extrabold text-xs text-zinc-900 truncate max-w-[180px]">
                            {inv.title}
                          </h3>
                        </div>

                        {/* Status Badge */}
                        <LifecycleBadge 
                          state={itemStatus === 'FAIL' ? 'terminal' : itemStatus === 'FLAG' ? 'mutating' : itemStatus === 'PASS' ? 'active' : 'declared'} 
                          size="sm" 
                        />
                      </div>

                      <p className="text-[10.5px] text-zinc-500 line-clamp-2 leading-relaxed mb-2.5">
                        {inv.text}
                      </p>

                      <div className="flex items-center justify-between text-[9px] font-mono text-zinc-400">
                        <span>Cat: <strong className="text-zinc-600">{inv.category}</strong></span>
                        
                        {itemViolations.length > 0 && !founderOverrideActive ? (
                          <span className="text-red-500 font-bold animate-pulse">
                            ⚠️ {itemViolations.length} unresolved drift
                          </span>
                        ) : (
                          <span>Verified: {inv.lastChecked}</span>
                        )}
                      </div>
                    </motion.div>
                  );
                })}

                {filteredInvariants.length === 0 && (
                  <div className="p-8 text-center text-zinc-400 text-xs font-mono border border-dashed border-zinc-200 rounded-xl">
                    No invariants match filters.
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: DETAILED INVARIANT INSPECTOR */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-5 shadow-2xs space-y-5">
            
            {/* Header */}
            <div className="border-b border-zinc-100 pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-zinc-100 text-zinc-700 border border-zinc-200 text-[10px] font-mono font-bold rounded">
                    {activeInvariant.id}
                  </span>
                  <span className="text-zinc-400 text-xs font-mono">
                    Category: {activeInvariant.category}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono text-zinc-400">
                    Compliance status:
                  </span>
                  <span className={`text-[10px] font-mono font-black px-2.5 py-0.5 rounded border uppercase flex items-center gap-1 ${
                    activeInvariantViolations.length > 0 && !founderOverrideActive
                      ? 'bg-red-50 text-red-700 border-red-200'
                      : activeInvariant.status === 'FLAG'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}>
                    {activeInvariantViolations.length > 0 && !founderOverrideActive ? 'FAIL' : activeInvariant.status}
                  </span>
                </div>
              </div>

              <h2 className="text-lg font-sans font-black uppercase text-zinc-900 tracking-tight mb-2">
                {activeInvariant.title}
              </h2>
              <div className="p-3 bg-zinc-50 border border-zinc-150 rounded-xl">
                <p className="text-xs text-zinc-700 leading-relaxed font-sans font-medium">
                  "{activeInvariant.text}"
                </p>
              </div>
            </div>

            {/* VISUAL VERIFICATION PIPELINE */}
            <div className="space-y-3">
              <h3 className="text-[10px] font-mono font-black uppercase text-zinc-400 tracking-wider">
                Ontological Audit Loop & Verification Path
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="p-3 border border-zinc-150 rounded-xl flex items-center gap-2.5 bg-zinc-50/50">
                  <div className="p-1.5 bg-zinc-950 text-zinc-100 rounded-lg">
                    <Activity className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-zinc-400 uppercase font-bold block">Step 01</span>
                    <span className="text-[10px] font-sans font-bold text-zinc-700">Scan Module State</span>
                  </div>
                </div>

                <div className="p-3 border border-zinc-150 rounded-xl flex items-center gap-2.5 bg-zinc-50/50">
                  <div className="p-1.5 bg-zinc-950 text-zinc-100 rounded-lg">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-zinc-400 uppercase font-bold block">Step 02</span>
                    <span className="text-[10px] font-sans font-bold text-zinc-700">Validate Signatures</span>
                  </div>
                </div>

                <div className="p-3 border border-zinc-150 rounded-xl flex items-center gap-2.5 bg-zinc-50/50">
                  <div className={`p-1.5 rounded-lg text-white ${
                    activeInvariantViolations.length > 0 && !founderOverrideActive ? 'bg-red-600' : 'bg-emerald-600'
                  }`}>
                    {activeInvariantViolations.length > 0 && !founderOverrideActive ? <X className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-zinc-400 uppercase font-bold block">Step 03</span>
                    <span className="text-[10px] font-sans font-bold text-zinc-700">
                      {activeInvariantViolations.length > 0 && !founderOverrideActive ? 'Violations Found' : 'Certify Compliant'}
                    </span>
                  </div>
                </div>
              </div>

              {/* SIMULATED SINGLE AUDIT BOX */}
              <div className="border border-zinc-200 rounded-xl p-3 bg-zinc-900 text-zinc-100 font-mono text-[10px] space-y-1.5 shadow-inner">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-1.5 text-[9px] text-zinc-500">
                  <span>AUDIT CONSOLE // INV-AUDIT-v0.7</span>
                  <span>SESSION: ACTIVE</span>
                </div>
                
                {simulatingVerificationId === activeInvariant.id ? (
                  <div className="space-y-1 py-1 text-zinc-400">
                    {verificationOutput.map((out, oIdx) => (
                      <div key={oIdx}>{out}</div>
                    ))}
                    <div className="flex items-center gap-2 text-amber-400 animate-pulse mt-1">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Sweeping structural boundary buffers...</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1.5 text-zinc-400 py-1">
                    <div>Last audited: <strong className="text-zinc-200">{activeInvariant.lastChecked}</strong></div>
                    <div>Integrity score: <strong className="text-zinc-200">{activeInvariantViolations.length > 0 && !founderOverrideActive ? '0.00' : '100.00'} Compliance Index</strong></div>
                    {activeInvariantViolations.length > 0 && !founderOverrideActive ? (
                      <div className="text-red-400 font-bold">⚠️ ACTIVE CORRECTIONS OUTSTANDING. RUN RESOLUTION PROTOCOLS.</div>
                    ) : (
                      <div className="text-emerald-400 font-bold">❇️ REGISTERED ZERO DRIFT SINCE DEPLOYMENT SEGMENT.</div>
                    )}
                    <button
                      type="button"
                      onClick={() => runSingleVerification(activeInvariant.id)}
                      className="mt-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-sans font-bold py-1 px-2.5 rounded text-[10px] flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Play className="w-2.5 h-2.5 fill-current" />
                      <span>Verify Invariant Now</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* ACTIVE VIOLATIONS AND TACTICAL RESOLUTION */}
            <div className="space-y-3">
              <h3 className="text-[10px] font-mono font-black uppercase text-zinc-400 tracking-wider">
                Unresolved Ontological Drift (Violations)
              </h3>
              
              {activeInvariantViolations.length > 0 && !founderOverrideActive ? (
                <div className="space-y-2.5">
                  {activeInvariantViolations.map(viol => (
                    <div key={viol.id} className="p-4 border border-red-200 bg-red-50/40 rounded-xl space-y-3 shadow-2xs">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[9px] font-mono font-bold text-red-700 bg-red-100 border border-red-200 px-1.5 rounded">
                              {viol.severity}
                            </span>
                            <span className="text-[10px] font-mono text-zinc-500">
                              Identified: {viol.timestamp}
                            </span>
                          </div>
                          <p className="text-xs font-sans font-bold text-zinc-800 leading-relaxed">
                            {viol.description}
                          </p>
                        </div>
                      </div>

                      {viol.remediation && (
                        <div className="p-2.5 bg-zinc-900 text-zinc-300 font-mono text-[10px] rounded-lg border border-zinc-800">
                          <span className="text-red-400 font-bold">Proposed Remediation Plan:</span> {viol.remediation}
                        </div>
                      )}

                      <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1.5">
                        <Link
                          to={viol.modulePath}
                          className="w-full sm:w-auto px-3.5 py-1.5 bg-zinc-950 text-white font-sans font-bold text-[10px] uppercase tracking-wider rounded-lg text-center hover:bg-zinc-800 transition-colors cursor-pointer"
                        >
                          View Offending Module ({viol.module})
                        </Link>
                        
                        <button
                          onClick={() => remediateViolation(viol.id)}
                          className="w-full sm:w-auto px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-[10px] uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                        >
                          Remediate Violation
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 border border-dashed border-zinc-200 rounded-xl text-center text-zinc-400 font-mono text-xs py-6 bg-zinc-50/50">
                  ✅ Clean Registry: Zero unresolved violations associated with this invariant.
                </div>
              )}
            </div>

            {/* RELATED CODE MODULES */}
            <div className="border-t border-zinc-100 pt-4 space-y-3">
              <h3 className="text-[10px] font-mono font-black uppercase text-zinc-400 tracking-wider">
                Bound Software & Execution Modules
              </h3>
              <div className="flex flex-wrap gap-2">
                {activeInvariant.relatedModules.map((mod, mIdx) => {
                  let path = '/';
                  if (mod.includes('Ledger')) path = '/economics';
                  if (mod.includes('Swarm')) path = '/swarm';
                  if (mod.includes('Twin')) path = '/twin';
                  if (mod.includes('Inspector')) path = '/primitives';
                  if (mod.includes('Reasoning')) path = '/gates';

                  return (
                    <Link
                      key={mIdx}
                      to={path}
                      className="px-3 py-1.5 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 hover:border-zinc-400 text-zinc-700 text-[10px] font-mono font-bold flex items-center gap-1.5 transition-all shadow-2xs"
                    >
                      <span>🛠️ {mod}</span>
                      <ArrowRight className="w-3 h-3 text-zinc-400" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* FOUNDER CRISIS TRIGGER */}
            <div className="border-t border-zinc-150 pt-4">
              <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                  <h4 className="font-sans font-black uppercase text-[10px] tracking-wide text-zinc-800">
                    Founder Override - Constitutional Crisis Protocol
                  </h4>
                  <p className="text-[9.5px] font-mono text-zinc-400">
                    Bypass all invariant validation loops under extreme operational scenarios.
                  </p>
                </div>
                {!founderOverrideActive ? (
                  <button
                    onClick={() => setShowCrisisModal(true)}
                    className="w-full sm:w-auto px-4 py-1.5 bg-red-650 hover:bg-red-700 text-white font-sans font-bold text-[10px] uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                  >
                    Invoke Override
                  </button>
                ) : (
                  <button
                    onClick={disableFounderOverride}
                    className="w-full sm:w-auto px-4 py-1.5 bg-zinc-600 hover:bg-zinc-700 text-white font-sans font-bold text-[10px] uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                  >
                    Restore Invariants
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ACTIVE TAB: DRIFT SCANNER */}
      {activeTab === 'drift' && (
        <div className="space-y-6">
          
          {/* STATS STRIP */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Invariants Scanned', val: invariants.length, detail: '100% active coverage', color: 'text-zinc-900 bg-zinc-100 border-zinc-200' },
              { label: 'Passing Invariants', val: founderOverrideActive ? invariants.length : invariants.filter(i => i.status === 'PASS').length, detail: 'Perfect conformance', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
              { label: 'Active Flags', val: founderOverrideActive ? 0 : invariants.filter(i => i.status === 'FLAG').length, detail: 'Performance optimization', color: 'text-amber-700 bg-amber-50 border-amber-200' },
              { label: 'Critical Deviations', val: founderOverrideActive ? 0 : violations.filter(v => v.severity === 'CRITICAL').length, detail: 'Airgap & governance locks', color: 'text-red-700 bg-red-50 border-red-200' },
            ].map((stat, sIdx) => (
              <div key={sIdx} className={`p-4 border rounded-2xl bg-white shadow-2xs space-y-1`}>
                <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
                  {stat.label}
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className={`text-2xl font-sans font-black ${stat.color.split(' ')[0]}`}>
                    {stat.val}
                  </span>
                </div>
                <span className="text-[9.5px] font-mono text-zinc-500 block">
                  {stat.detail}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* SCANNER CONTROL PANEL */}
            <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-4 md:p-5 shadow-2xs space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-sans font-black uppercase text-zinc-900 tracking-tight">
                    On-Demand Ontological Auditor
                  </h2>
                  <p className="text-[10.5px] font-mono text-zinc-400">
                    Verify all 51 volumes of systemic documentation against active memory stacks.
                  </p>
                </div>
                
                <button
                  type="button"
                  onClick={runFullScan}
                  disabled={isScanning}
                  className="px-4 py-2 bg-zinc-950 text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-zinc-800 disabled:bg-zinc-300 transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
                  <span>{isScanning ? 'Auditing...' : 'Run Full Scan'}</span>
                </button>
              </div>

              {/* PROGRESS BAR */}
              {isScanning && (
                <div className="space-y-2 p-3 bg-zinc-50 rounded-xl border border-zinc-150 animate-pulse">
                  <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-zinc-600 font-bold flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 animate-spin" />
                      Scanning Module: <span className="text-zinc-900 font-black">{currentScanningModule}</span>
                    </span>
                    <span className="text-zinc-500">{scanProgress}%</span>
                  </div>
                  <div className="w-full bg-zinc-200 rounded-full h-2 overflow-hidden shadow-inner">
                    <div
                      className="bg-zinc-950 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${scanProgress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* CONSOLE FEED */}
              <div className="border border-zinc-200 rounded-xl bg-zinc-900 text-zinc-100 font-mono text-[10.5px] p-4 h-[350px] overflow-y-auto space-y-1 shadow-inner">
                <div className="text-zinc-500 text-[9px] border-b border-zinc-800 pb-2 mb-2 uppercase tracking-widest flex items-center justify-between">
                  <span>ACTIVE OS STREAM CONSOLE</span>
                  <span className="text-emerald-400">● LIVE TRACE</span>
                </div>
                {tempLogs.length > 0 ? (
                  tempLogs.map((log, lIdx) => (
                    <div key={lIdx} className={log.includes('DRIFT') ? 'text-red-400 font-bold' : 'text-zinc-300'}>
                      {log}
                    </div>
                  ))
                ) : (
                  <div className="text-zinc-500 italic py-12 text-center">
                    No active scan streaming. Click "Run Full Scan" to initiate system audit loop.
                  </div>
                )}
              </div>

              {/* SCHEDULER */}
              <div className="p-3.5 bg-zinc-50 rounded-xl border border-zinc-150 flex items-center justify-between gap-3 shadow-inner">
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-zinc-500" />
                  <div>
                    <span className="text-xs font-sans font-bold text-zinc-800 block">Auto-scan Scheduler</span>
                    <span className="text-[10px] font-mono text-zinc-400">Trigger automated drift validation sweeps at interval thresholds.</span>
                  </div>
                </div>
                
                <button
                  onClick={() => setAutoScanEnabled(!autoScanEnabled)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors relative cursor-pointer ${
                    autoScanEnabled ? 'bg-zinc-950' : 'bg-zinc-300'
                  }`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                    autoScanEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`}></div>
                </button>
              </div>

            </div>

            {/* DRIFT AUDIT LOG HISTORY */}
            <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl p-4 md:p-5 shadow-2xs space-y-4">
              <div className="flex items-center gap-2">
                <History className="w-4.5 h-4.5 text-zinc-500" />
                <h2 className="text-xs font-mono font-black uppercase text-zinc-400 tracking-wider">
                  Historical Audit Logs
                </h2>
              </div>

              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {scanLogs.map(log => (
                  <div key={log.id} className="p-3 border border-zinc-150 hover:border-zinc-200 rounded-xl bg-zinc-50/20 space-y-1.5 transition-colors">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                      <span className="font-bold text-zinc-700 uppercase tracking-tight">{log.module}</span>
                      <span className={`px-1.5 py-0.2 rounded border uppercase text-[9px] font-black ${
                        log.status === 'FAIL' && !founderOverrideActive
                          ? 'bg-red-50 text-red-700 border-red-200'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}>
                        {log.status === 'FAIL' && !founderOverrideActive ? 'DRIFT' : 'PASS'}
                      </span>
                    </div>
                    
                    <p className="text-xs font-sans text-zinc-600 font-medium">
                      {log.details}
                    </p>

                    <div className="text-[9px] font-mono text-zinc-400">
                      Audit recorded: {log.timestamp}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ACTIVE TAB: AMENDMENT STATE MACHINE */}
      {activeTab === 'amendments' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT: PROPOSALS PIPELINE */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-4 md:p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-sans font-black uppercase text-zinc-900 tracking-tight">
                  Active Constitutional Proposals
                </h2>
                <p className="text-[10.5px] font-mono text-zinc-400">
                  Observe and ratify formal upgrades to the sovereign system prompt.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowDraftForm(!showDraftForm)}
                className="px-3 py-1.5 bg-zinc-950 text-white font-sans font-bold text-[10px] uppercase tracking-wider rounded-xl hover:bg-zinc-800 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Draft Amendment</span>
              </button>
            </div>

            {/* DRAFT PROPOSAL EXPANSION FORM */}
            <AnimatePresence>
              {showDraftForm && (
                <motion.form
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  onSubmit={handleDraftSubmit}
                  className="p-4 border border-zinc-250 bg-zinc-50 rounded-xl space-y-3.5 overflow-hidden shadow-inner"
                >
                  <h3 className="text-xs font-mono font-black uppercase text-zinc-700">
                    📐 Draft Constitutional Amendment Proposal
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-wider block">Proposal Title</label>
                      <input
                        type="text"
                        value={newTitle}
                        onChange={e => setNewTitle(e.target.value)}
                        placeholder="e.g., Integrate physical drone safety limits"
                        className="w-full px-3 py-2 border border-zinc-200 bg-white rounded-xl text-xs focus:outline-hidden focus:border-zinc-800"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-wider block">Target Invariant</label>
                      <select
                        value={newTargetId}
                        onChange={e => setNewTargetId(e.target.value)}
                        className="w-full px-3 py-2 border border-zinc-200 bg-white rounded-xl text-xs focus:outline-hidden focus:border-zinc-800"
                      >
                        {invariants.map(inv => (
                          <option key={inv.id} value={inv.id}>{inv.id} • {inv.title}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-wider block">Detailed Proposal Specification</label>
                    <textarea
                      value={newDesc}
                      onChange={e => setNewDesc(e.target.value)}
                      placeholder="Specify the modification to the core system rules."
                      rows={2}
                      className="w-full px-3 py-2 border border-zinc-200 bg-white rounded-xl text-xs focus:outline-hidden focus:border-zinc-800"
                      required
                    ></textarea>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-wider block">Justification</label>
                    <textarea
                      value={newJustification}
                      onChange={e => setNewJustification(e.target.value)}
                      placeholder="Why is this modification structurally necessary?"
                      rows={2}
                      className="w-full px-3 py-2 border border-zinc-200 bg-white rounded-xl text-xs focus:outline-hidden focus:border-zinc-800"
                      required
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-2 pt-1.5">
                    <button
                      type="button"
                      onClick={() => setShowDraftForm(false)}
                      className="px-3.5 py-1.5 border border-zinc-200 bg-white text-zinc-700 font-sans font-bold text-[10px] uppercase rounded-lg hover:bg-zinc-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-zinc-950 text-white font-sans font-bold text-[10px] uppercase rounded-lg hover:bg-zinc-800 transition-colors"
                    >
                      Submit Proposal
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* PROPOSALS LIST */}
            <div className="space-y-4">
              {proposals.map(prop => (
                <div key={prop.id} className="p-4 border border-zinc-200 rounded-xl space-y-3.5 hover:shadow-xs transition-shadow">
                  
                  {/* Status Indicator Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-zinc-400">{prop.id}</span>
                      <h3 className="font-sans font-extrabold text-xs text-zinc-900">
                        {prop.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[8.5px] font-mono text-zinc-400">Proposer: {prop.proposer}</span>
                      <span className={`text-[8px] font-mono font-black px-2 py-0.5 rounded border uppercase ${
                        prop.status === 'PASSED'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : prop.status === 'REJECTED'
                          ? 'bg-red-50 text-red-700 border-red-200'
                          : prop.status === 'VOTING'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-zinc-100 text-zinc-650 border-zinc-200'
                      }`}>
                        {prop.status}
                      </span>
                    </div>
                  </div>

                  {/* Description & Target */}
                  <div className="space-y-1.5 text-xs">
                    <p className="text-zinc-600 font-medium">
                      {prop.description}
                    </p>
                    <div className="p-2.5 bg-zinc-50 border border-zinc-150 rounded-lg text-[10.5px] text-zinc-500 font-sans">
                      <strong className="text-zinc-700 font-mono">Justification:</strong> "{prop.justification}"
                    </div>
                    <div className="text-[10px] font-mono text-zinc-400">
                      Targeting Invariant: <Link to="/constitution" className="text-zinc-600 font-bold hover:underline">{prop.targetInvariantId}</Link>
                    </div>
                  </div>

                  {/* LIFECYCLE TRACKER BAR */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[8px] font-mono font-black text-zinc-400 uppercase tracking-widest">
                      <span>DRAFT</span>
                      <span>OBSERVATION</span>
                      <span>VOTING</span>
                      <span>RATIFIED</span>
                    </div>
                    <div className="w-full bg-zinc-100 rounded-full h-1.5 flex overflow-hidden shadow-inner border border-zinc-150">
                      <div className={`h-full ${
                        prop.status === 'PASSED' 
                          ? 'bg-emerald-500 w-full' 
                          : prop.status === 'REJECTED'
                          ? 'bg-red-400 w-3/4'
                          : prop.status === 'VOTING'
                          ? 'bg-blue-500 w-3/4'
                          : 'bg-zinc-500 w-2/5'
                      }`}></div>
                    </div>
                  </div>

                  {/* INTERACTIVE VOTING SYSTEM (For VOTING status) */}
                  {prop.status === 'VOTING' && (
                    <div className="p-3 bg-zinc-50 border border-zinc-150 rounded-xl space-y-3 shadow-inner">
                      <div className="flex items-center justify-between gap-2 border-b border-zinc-200/60 pb-1.5">
                        <span className="text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1">
                          <Vote className="w-3.5 h-3.5 text-zinc-600" />
                          Sovereign Council Voting Enclave
                        </span>
                        <span className="text-[9px] font-mono text-zinc-500 font-black">
                          {prop.votes.filter(v => v.vote === 'YES').length} / 10 YES Votes Required
                        </span>
                      </div>

                      {/* COUNCIL MEMBER VOTE MATRIX */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {['Sovereign-CEO', 'Sovereign-CTO', 'Sovereign-COO', 'Sovereign-CFO', 'Sovereign-Advisor', 'Invariant-Auditor', 'Mining-Analyst'].map(member => {
                          const castVote = prop.votes.find(v => v.name === member);
                          return (
                            <div key={member} className="p-2 border border-zinc-200/80 bg-white rounded-lg flex items-center justify-between gap-1 shadow-2xs">
                              <div className="min-w-0">
                                <span className="text-[10px] font-sans font-bold text-zinc-800 truncate block">{member.replace('Sovereign-', '')}</span>
                                <span className={`text-[8px] font-mono font-bold block ${
                                  castVote?.vote === 'YES' ? 'text-emerald-500' : castVote?.vote === 'NO' ? 'text-red-500' : 'text-zinc-400'
                                }`}>
                                  {castVote ? castVote.vote : 'AWAITING'}
                                </span>
                              </div>

                              {/* Voting Controls */}
                              {!castVote && (
                                <div className="flex gap-1">
                                  <button
                                    type="button"
                                    onClick={() => castSimulatedVote(prop.id, member, 'YES')}
                                    className="p-1 hover:bg-emerald-50 rounded text-emerald-600 transition-colors cursor-pointer"
                                    title="Vote YES"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => castSimulatedVote(prop.id, member, 'NO')}
                                    className="p-1 hover:bg-red-50 rounded text-red-600 transition-colors cursor-pointer"
                                    title="Vote NO"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                    </div>
                  )}

                  {/* ACTIVATE VOTING (For DRAFT/OBSERVATION proposals) */}
                  {prop.status === 'OBSERVATION' && (
                    <div className="flex justify-end gap-2 pt-1">
                      <span className="text-[9.5px] font-mono text-zinc-400 flex items-center gap-1 mr-auto py-1">
                        <Clock className="w-3.5 h-3.5" /> {prop.daysRemaining} days remaining in Observation Stage
                      </span>
                      <button
                        type="button"
                        onClick={() => transitionProposalToVoting(prop.id)}
                        className="px-3 py-1 bg-zinc-950 text-white font-sans font-bold text-[9px] uppercase tracking-wider rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer shadow-2xs"
                      >
                        Force voting transition
                      </button>
                    </div>
                  )}

                </div>
              ))}
            </div>

          </div>

          {/* RIGHT: PARLIAMENTARY CHECKS & COUNCIL */}
          <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl p-4 md:p-5 shadow-2xs space-y-4">
            
            <div className="flex items-center gap-2">
              <User className="w-4.5 h-4.5 text-zinc-500" />
              <h2 className="text-xs font-mono font-black uppercase text-zinc-400 tracking-wider">
                Sovereign Council Members
              </h2>
            </div>

            <p className="text-[10.5px] font-sans text-zinc-500 leading-relaxed">
              Consensus requires 6 out of 10 executive swarm signatures. Human founder Ali Subhan retains visual veto overrides to prevent rogue multi-agent alignment drifts.
            </p>

            <div className="divide-y divide-zinc-150">
              {[
                { name: 'Sovereign-CEO', role: 'Executive Officer', icon: '💼', trust: '99.8%' },
                { name: 'Sovereign-CTO', role: 'Technology Orchestration', icon: '⚙️', trust: '98.5%' },
                { name: 'Sovereign-COO', role: 'System Operations Manager', icon: '📡', trust: '99.1%' },
                { name: 'Sovereign-CFO', role: 'Economic Allocation Broker', icon: '🪙', trust: '98.2%' },
                { name: 'Invariant-Auditor', role: 'Continuous Drift Scanning', icon: '🛡️', trust: '100%' }
              ].map((member, mIdx) => (
                <div key={mIdx} className="flex items-center justify-between py-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-sm border border-zinc-200">
                      {member.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-sans font-bold text-zinc-900 block">{member.name}</h4>
                      <span className="text-[10px] font-mono text-zinc-400">{member.role}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] font-mono font-bold text-zinc-700 block">{member.trust}</span>
                    <span className="text-[8px] font-mono text-zinc-400 uppercase">Trust Index</span>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      )}

      {/* CRISIS OVERRIDE MODAL */}
      {showCrisisModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white border-2 border-red-500 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl animate-zoom-in">
            <div className="flex items-center gap-3 text-red-600">
              <ShieldAlert className="w-8 h-8 animate-bounce" />
              <div>
                <h3 className="font-sans font-black text-sm uppercase tracking-wide">
                  Constitutional Override Request
                </h3>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                  Emergency Protocol: DIR-401
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-600 font-sans leading-relaxed">
              <strong>WARNING:</strong> Triggering a founder override completely suspends ontological boundary checking. This action overrides active security locks and airgap constraints. Only engage if physical transceiver fail-safes are active.
            </p>

            <div className="space-y-1.5 p-3 bg-red-50 rounded-xl border border-red-100">
              <label className="text-[9px] font-mono text-red-700 uppercase tracking-wider block font-bold">
                Enter Founder Passcode to Authorise
              </label>
              <input
                type="password"
                value={crisisConfirmInput}
                onChange={e => setCrisisConfirmInput(e.target.value)}
                placeholder="Passcode / Root Key Signature"
                className="w-full px-3 py-2 border border-red-200 bg-white rounded-xl text-xs text-zinc-800 focus:outline-hidden focus:border-red-500"
              />
            </div>

            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setShowCrisisModal(false);
                  setCrisisConfirmInput('');
                }}
                className="px-3.5 py-1.5 border border-zinc-200 bg-white text-zinc-700 font-sans font-bold text-[10px] uppercase rounded-lg hover:bg-zinc-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={enableFounderOverride}
                disabled={!crisisConfirmInput.trim()}
                className="px-4 py-1.5 bg-red-650 hover:bg-red-700 disabled:bg-zinc-200 disabled:text-zinc-400 text-white font-sans font-bold text-[10px] uppercase rounded-lg transition-colors cursor-pointer"
              >
                Approve Emergency Override
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
