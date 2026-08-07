import React, { useState, useMemo, useEffect } from 'react';
import { useNavigation, ProtocolMode } from '../context/NavigationContext';
import { ALL_51_VOLUMES } from '../data/extendedVolumes';
import { 
  LayoutDashboard, 
  BookOpen, 
  Cpu, 
  Network, 
  Users, 
  Dna, 
  Database, 
  Activity, 
  Scale, 
  Coins, 
  ChevronDown, 
  ChevronRight, 
  Search, 
  X, 
  ChevronLeft, 
  Menu,
  Sparkles,
  Zap,
  Brain,
  Building2,
  ShieldCheck,
  FileCheck
} from 'lucide-react';

interface SidebarProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export default function Sidebar({ isMobileOpen = false, onCloseMobile }: SidebarProps) {
  const { currentPath, protocolMode, navigateTo } = useNavigation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isKbExpanded, setIsKbExpanded] = useState(true);
  const [isCognitiveExpanded, setIsCognitiveExpanded] = useState(true);
  const [isConstitutionExpanded, setIsConstitutionExpanded] = useState(true);

  // Group volumes
  const coreVolumes = useMemo(() => {
    return ALL_51_VOLUMES.filter(v => v.category === 'core');
  }, []);

  const patternVolumes = useMemo(() => {
    return ALL_51_VOLUMES.filter(v => v.category === 'pattern');
  }, []);

  const filteredVolumes = useMemo(() => {
    if (!searchTerm.trim()) return { core: coreVolumes, patterns: patternVolumes };
    const query = searchTerm.toLowerCase();
    const match = (v: any) => 
      v.title.toLowerCase().includes(query) ||
      (v.subtitle && v.subtitle.toLowerCase().includes(query)) ||
      (v.description && v.description.toLowerCase().includes(query)) ||
      v.tags.some((t: string) => t.toLowerCase().includes(query));

    return {
      core: coreVolumes.filter(match),
      patterns: patternVolumes.filter(match)
    };
  }, [searchTerm, coreVolumes, patternVolumes]);

  // Mode-Aware Theme Config
  const theme = useMemo(() => {
    switch (protocolMode) {
      case 'alpha':
        return {
          accent: 'text-blue-500 border-blue-500 bg-blue-50/10',
          border: 'border-blue-500/30',
          badge: 'bg-blue-100 text-blue-800 border-blue-200',
          glow: 'shadow-[0_0_12px_rgba(59,130,246,0.15)]',
          dot: 'bg-blue-500'
        };
      case 'beta':
        return {
          accent: 'text-emerald-500 border-emerald-500 bg-emerald-50/10',
          border: 'border-emerald-500/30',
          badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          glow: 'shadow-[0_0_12px_rgba(16,185,129,0.15)]',
          dot: 'bg-emerald-500'
        };
      case 'gamma':
        return {
          accent: 'text-rose-500 border-rose-500 bg-rose-50/10',
          border: 'border-rose-500/30',
          badge: 'bg-rose-100 text-rose-800 border-rose-200',
          glow: 'shadow-[0_0_12px_rgba(244,63,94,0.15)]',
          dot: 'bg-rose-500'
        };
    }
  }, [protocolMode]);

  // Keyboard Shortcuts Ctrl+1 to Ctrl+9
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && !isNaN(Number(e.key))) {
        const index = Number(e.key);
        const routes = [
          '/',
          '/cognitive/gates',
          '/cognitive/twin',
          '/graph',
          '/swarm',
          '/primitives',
          '/memory',
          '/events',
          '/constitution'
        ];
        if (index >= 1 && index <= routes.length) {
          e.preventDefault();
          navigateTo(routes[index - 1]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigateTo]);

  // Check which modules are highlighted in active mode
  const isHighlighted = (module: string) => {
    if (protocolMode === 'alpha' && ['cognitive', 'primitives', 'economics'].includes(module)) return true;
    if (protocolMode === 'beta' && ['graph', 'memory', 'events', 'cognitive'].includes(module)) return true;
    if (protocolMode === 'gamma' && ['constitution', 'swarm', 'events'].includes(module)) return true;
    return false;
  };

  const menuItems = [
    {
      id: 'dashboard',
      path: '/',
      label: 'Sovereign Core OS',
      icon: LayoutDashboard,
      status: 'live',
      module: 'dashboard'
    },
    {
      id: 'kernel',
      path: '/kernel',
      label: 'Kernel Database & Entities',
      icon: Database,
      status: 'live',
      module: 'primitives'
    },
    {
      id: 'orgs',
      path: '/orgs',
      label: 'Organization Explorer',
      icon: Building2,
      status: 'live',
      module: 'swarm'
    },
    {
      id: 'approvals',
      path: '/approvals',
      label: 'Governance Approvals',
      icon: ShieldCheck,
      status: 'live',
      module: 'constitution'
    },
    {
      id: 'decisions',
      path: '/decisions',
      label: 'Decision Intelligence',
      icon: Brain,
      status: 'live',
      module: 'insights'
    },
    {
      id: 'insights',
      path: '/insights',
      label: 'Intelligence Hub',
      icon: Sparkles,
      status: 'live',
      module: 'insights'
    },
    {
      id: 'graph',
      path: '/graph',
      label: 'Knowledge & Primitive Graph',
      icon: Network,
      status: 'live',
      module: 'graph'
    },
    {
      id: 'swarm',
      path: '/swarm',
      label: 'Swarm Command & Roster',
      icon: Users,
      status: 'live',
      module: 'swarm'
    },
    {
      id: 'primitives',
      path: '/primitives',
      label: 'Primitive Inspector',
      icon: Dna,
      status: 'live',
      module: 'primitives'
    },
    {
      id: 'memory',
      path: '/memory',
      label: 'Organizational Memory',
      icon: Database,
      status: 'live',
      module: 'memory'
    },
    {
      id: 'events',
      path: '/events',
      label: 'Event Bus Explorer',
      icon: Activity,
      status: 'live',
      module: 'events'
    },
    {
      id: 'economics',
      path: '/economics',
      label: 'Sovereign Economic Ledger',
      icon: Coins,
      status: 'live',
      module: 'economics'
    }
  ];

  // Dynamic sorting: put mode-relevant items first (excluding Dashboard/KB)
  const sortedMenuItems = useMemo(() => {
    const dashboardItem = menuItems.find(item => item.id === 'dashboard')!;
    const otherItems = menuItems.filter(item => item.id !== 'dashboard');

    const sortedOthers = [...otherItems].sort((a, b) => {
      const aHigh = isHighlighted(a.module);
      const bHigh = isHighlighted(b.module);
      if (aHigh && !bHigh) return -1;
      if (!aHigh && bHigh) return 1;
      return 0;
    });

    return [dashboardItem, ...sortedOthers];
  }, [protocolMode]);

  const handleItemClick = (path: string) => {
    navigateTo(path);
    if (onCloseMobile) onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white text-zinc-900 border-r border-zinc-200">
      {/* Title Header */}
      <div className={`p-4 border-b border-zinc-200 bg-zinc-50 flex items-center justify-between shrink-0 transition-all ${theme.border}`}>
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="p-2 bg-zinc-950 rounded-lg border border-zinc-800 shrink-0">
            <Cpu className={`w-4.5 h-4.5 text-amber-400`} />
          </div>
          {!isCollapsed && (
            <div className="min-w-0">
              <h2 className="font-sans font-black text-xs tracking-tight uppercase text-zinc-950 truncate">
                BraqMind Core
              </h2>
              <p className="text-[9.5px] font-mono text-zinc-400 uppercase tracking-widest truncate">
                Civilization-OS v5.0
              </p>
            </div>
          )}
        </div>
        {!isCollapsed && onCloseMobile && (
          <button onClick={onCloseMobile} className="p-1 rounded-lg hover:bg-zinc-200 md:hidden text-zinc-400 hover:text-zinc-700">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Structured Multi-level Navigation Scroll Container */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {/* Main List */}
        <div className="space-y-1">
          {sortedMenuItems.map((item) => {
            const ItemIcon = item.icon;
            const isSel = currentPath === item.path;
            const isHigh = isHighlighted(item.module);
            
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.path)}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all border group cursor-pointer ${
                  isSel
                    ? `border-zinc-950 bg-zinc-950 text-white font-semibold ${theme.glow}`
                    : `border-transparent hover:bg-zinc-100 text-zinc-650 hover:text-zinc-950`
                }`}
                title={item.label}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`shrink-0 p-1 rounded-lg ${isSel ? 'text-amber-400 bg-zinc-800' : 'text-zinc-500 group-hover:text-zinc-800'}`}>
                    <ItemIcon className="w-4 h-4" />
                  </div>
                  {!isCollapsed && (
                    <span className="text-xs font-sans truncate font-medium">
                      {item.label}
                    </span>
                  )}
                </div>

                {!isCollapsed && (
                  <div className="flex items-center gap-1.5 shrink-0 ml-1.5">
                    {isHigh && (
                      <span className={`text-[8px] font-mono font-bold px-1 py-0.2 rounded border uppercase scale-90 ${theme.badge}`}>
                        Active
                      </span>
                    )}
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* 📚 KNOWLEDGE BASE - Collapsible */}
        {!isCollapsed ? (
          <div className="border border-zinc-200 bg-white rounded-xl overflow-hidden shadow-2xs">
            <button
              onClick={() => setIsKbExpanded(!isKbExpanded)}
              className="w-full bg-zinc-50/70 hover:bg-zinc-50 px-3 py-2.5 flex items-center justify-between text-left border-b border-zinc-150 transition-colors"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-zinc-500" />
                <span className="text-[10px] font-mono font-extrabold uppercase text-zinc-700 tracking-wider">
                  Knowledge Base (V0-V15)
                </span>
              </div>
              <div className="flex items-center gap-1">
                {isHighlighted('kb') && <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`}></span>}
                {isKbExpanded ? <ChevronDown className="w-3.5 h-3.5 text-zinc-500" /> : <ChevronRight className="w-3.5 h-3.5 text-zinc-500" />}
              </div>
            </button>

            {isKbExpanded && (
              <div className="p-2 space-y-2.5 bg-white max-h-[220px] overflow-y-auto">
                {/* Search manuals */}
                <div className="relative">
                  <Search className="absolute left-2 top-2 w-3.5 h-3.5 text-zinc-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search 51 manual volumes..."
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg pl-7 pr-6 py-1 text-[11px] focus:outline-hidden focus:border-zinc-800 text-zinc-800 transition-all"
                  />
                  {searchTerm && (
                    <button onClick={() => setSearchTerm('')} className="absolute right-1.5 top-1.5 p-0.5 text-zinc-400 hover:text-zinc-600">
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <div className="space-y-1.5">
                  {/* Core Volumes */}
                  {filteredVolumes.core.length > 0 && (
                    <div>
                      <div className="px-1.5 py-0.5 text-[8.5px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                        Core Manuals
                      </div>
                      <div className="space-y-0.5 mt-1">
                        {filteredVolumes.core.map((vol) => {
                          const isSel = currentPath === `/kb/volume/${vol.id}`;
                          return (
                            <button
                              key={vol.id}
                              onClick={() => handleItemClick(`/kb/volume/${vol.id}`)}
                              className={`w-full text-left px-2 py-1 text-[10.5px] rounded-lg transition-colors truncate font-sans block ${
                                isSel 
                                  ? 'bg-zinc-950 text-white font-bold' 
                                  : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950'
                              }`}
                            >
                              {vol.id.toUpperCase().replace('VOL-', 'V')} • {vol.subtitle}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Patterns */}
                  {filteredVolumes.patterns.length > 0 && (
                    <div className="pt-2">
                      <div className="px-1.5 py-0.5 text-[8.5px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                        Pattern Library
                      </div>
                      <div className="space-y-0.5 mt-1">
                        {filteredVolumes.patterns.map((vol) => {
                          const isSel = currentPath === `/kb/pattern/${vol.id}`;
                          return (
                            <button
                              key={vol.id}
                              onClick={() => handleItemClick(`/kb/pattern/${vol.id}`)}
                              className={`w-full text-left px-2 py-1 text-[10.5px] rounded-lg transition-colors truncate font-sans block ${
                                isSel 
                                  ? 'bg-zinc-950 text-white font-bold' 
                                  : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950'
                              }`}
                            >
                              P{vol.id.toUpperCase().replace('VOL-', '')} • {vol.subtitle}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex justify-center">
            <button
              onClick={() => handleItemClick('/kb/volume/vol-0')}
              className={`p-2.5 rounded-xl border border-transparent hover:bg-zinc-100 text-zinc-500 hover:text-zinc-800`}
              title="Knowledge Base (V0-V15)"
            >
              <BookOpen className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 🧠 COGNITIVE - Collapsible sub-navigation */}
        {!isCollapsed ? (
          <div className="border border-zinc-200 bg-white rounded-xl overflow-hidden shadow-2xs">
            <button
              onClick={() => setIsCognitiveExpanded(!isCognitiveExpanded)}
              className="w-full bg-zinc-50/70 hover:bg-zinc-50 px-3 py-2.5 flex items-center justify-between text-left border-b border-zinc-150 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-zinc-500" />
                <span className="text-[10px] font-mono font-extrabold uppercase text-zinc-700 tracking-wider">
                  Cognitive System
                </span>
              </div>
              <div className="flex items-center gap-1">
                {isHighlighted('cognitive') && <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`}></span>}
                {isCognitiveExpanded ? <ChevronDown className="w-3.5 h-3.5 text-zinc-500" /> : <ChevronRight className="w-3.5 h-3.5 text-zinc-500" />}
              </div>
            </button>

            {isCognitiveExpanded && (
              <div className="p-1.5 space-y-0.5 bg-white">
                {[
                  { path: '/cognitive/gates', label: '4-Gate Pipeline' },
                  { path: '/cognitive/twin', label: 'Digital Twin Sandbox' },
                  { path: '/cognitive/scorecard', label: '12D Outcome Scorecard' }
                ].map((sub) => {
                  const isSel = currentPath === sub.path;
                  return (
                    <button
                      key={sub.path}
                      onClick={() => handleItemClick(sub.path)}
                      className={`w-full text-left px-3 py-1.5 text-xs rounded-lg transition-colors font-sans font-medium block ${
                        isSel 
                          ? 'bg-zinc-950 text-white font-semibold' 
                          : 'text-zinc-650 hover:bg-zinc-50 hover:text-zinc-950'
                      }`}
                    >
                      {sub.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="flex justify-center">
            <button
              onClick={() => handleItemClick('/cognitive/gates')}
              className={`p-2.5 rounded-xl border border-transparent hover:bg-zinc-100 text-zinc-500 hover:text-zinc-800`}
              title="Cognitive Pipelines"
            >
              <Cpu className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ⚖️ CONSTITUTION - Collapsible sub-navigation */}
        {!isCollapsed ? (
          <div className="border border-zinc-200 bg-white rounded-xl overflow-hidden shadow-2xs">
            <button
              onClick={() => setIsConstitutionExpanded(!isConstitutionExpanded)}
              className="w-full bg-zinc-50/70 hover:bg-zinc-50 px-3 py-2.5 flex items-center justify-between text-left border-b border-zinc-150 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Scale className="w-3.5 h-3.5 text-zinc-500" />
                <span className="text-[10px] font-mono font-extrabold uppercase text-zinc-700 tracking-wider">
                  Constitution & Laws
                </span>
              </div>
              <div className="flex items-center gap-1">
                {isHighlighted('constitution') && <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`}></span>}
                {isConstitutionExpanded ? <ChevronDown className="w-3.5 h-3.5 text-zinc-500" /> : <ChevronRight className="w-3.5 h-3.5 text-zinc-500" />}
              </div>
            </button>

            {isConstitutionExpanded && (
              <div className="p-1.5 space-y-0.5 bg-white">
                {[
                  { path: '/constitution', label: 'Invariant Ledger' },
                  { path: '/constitution/amendments', label: 'Amendment Engine' },
                  { path: '/constitution/drift', label: 'Drift Scanner' }
                ].map((sub) => {
                  const isSel = currentPath === sub.path;
                  return (
                    <button
                      key={sub.path}
                      onClick={() => handleItemClick(sub.path)}
                      className={`w-full text-left px-3 py-1.5 text-xs rounded-lg transition-colors font-sans font-medium block ${
                        isSel 
                          ? 'bg-zinc-950 text-white font-semibold' 
                          : 'text-zinc-650 hover:bg-zinc-50 hover:text-zinc-950'
                      }`}
                    >
                      {sub.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="flex justify-center">
            <button
              onClick={() => handleItemClick('/constitution')}
              className={`p-2.5 rounded-xl border border-transparent hover:bg-zinc-100 text-zinc-500 hover:text-zinc-800`}
              title="Constitution & Invariants"
            >
              <Scale className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Collapse/Expand Toggle Button at Bottom */}
      <div className={`p-3 bg-zinc-50 border-t border-zinc-150 shrink-0 flex items-center justify-between transition-all ${theme.border}`}>
        {!isCollapsed && (
          <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400">
            <Zap className={`w-3.5 h-3.5 text-amber-500`} />
            <span>Node Status: ACTIVE</span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg hover:bg-zinc-200 text-zinc-500 hover:text-zinc-800 transition-colors ml-auto cursor-pointer"
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          <ChevronLeft className={`w-4.5 h-4.5 transform transition-transform ${isCollapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className={`hidden md:block h-[860px] rounded-2xl overflow-hidden border border-zinc-200 bg-white transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-72'} shrink-0`}>
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 md:hidden"
          onClick={onCloseMobile}
        >
          {/* Drawer Panel */}
          <div
            className="absolute inset-y-0 left-0 w-72 h-full shadow-2xl animate-slide-in-left"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
