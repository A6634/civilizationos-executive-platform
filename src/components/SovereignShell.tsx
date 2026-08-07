import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Brain, 
  Network, 
  Users, 
  Dna, 
  Database, 
  Activity, 
  Scale, 
  ShieldCheck,
  Coins, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown, 
  Search, 
  Menu,
  X,
  Zap,
  FileText,
  Bell,
  Sliders,
  CheckCircle2,
  Terminal,
  Layers,
  Building2,
  Command
} from 'lucide-react';
import { useMode, Mode } from '../context/ModeContext';
import ExecutiveCommandPalette from './ExecutiveCommandPalette';
import ExecutiveCopilot from './ExecutiveCopilot';

export default function SovereignShell() {
  const { mode, setMode } = useMode();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Command palette & Copilot state
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);

  // Route labels for breadcrumbs and tabs
  const ROUTE_LABELS: Record<string, { label: string; group: string }> = {
    '/': { label: 'Command Center', group: 'L1 • Executive Desktop' },
    '/eoc': { label: 'Operating Cycle (EOC)', group: 'L1 • Executive Desktop' },
    '/briefing': { label: 'Executive Briefing', group: 'L1 • Executive Desktop' },
    '/copilot': { label: 'AI Copilot', group: 'L1 • Executive Desktop' },
    '/graph': { label: 'Knowledge Graph', group: 'L2 • Intelligence Core' },
    '/decisions': { label: 'Decision Intelligence', group: 'L2 • Intelligence Core' },
    '/learning': { label: 'Learning & Patterns', group: 'L2 • Intelligence Core' },
    '/memory': { label: 'Institutional Memory', group: 'L2 • Intelligence Core' },
    '/insights': { label: 'Insights Hub', group: 'L2 • Intelligence Core' },
    '/planning': { label: 'Planning Studio', group: 'L3 • Operations Studio' },
    '/planner': { label: 'Planning Studio', group: 'L3 • Operations Studio' },
    '/orgs': { label: 'Organization Enclaves', group: 'L3 • Operations Studio' },
    '/economics': { label: 'Economic Ledger', group: 'L3 • Operations Studio' },
    '/scorecard': { label: 'Scorecard & Health', group: 'L3 • Operations Studio' },
    '/approvals': { label: 'Approval Governance', group: 'L4 • Governance & Policies' },
    '/constitution': { label: 'Constitution Engine', group: 'L4 • Governance & Policies' },
    '/accordance': { label: 'Accordance Protocols', group: 'L4 • Governance & Policies' },
    '/kernel': { label: 'Kernel Inspector', group: 'L5 • System & Runtime' },
    '/primitives': { label: 'Primitive Inspector', group: 'L5 • System & Runtime' },
    '/twin': { label: 'Digital Twin', group: 'L5 • System & Runtime' },
    '/swarm': { label: 'Swarm Command', group: 'L5 • System & Runtime' },
    '/gates': { label: 'Cognitive Reasoning', group: 'L5 • System & Runtime' },
    '/execution': { label: 'Execution & Events', group: 'L5 • System & Runtime' },
    '/l35': { label: 'L35 Sovereign Hub', group: 'L5 • System & Runtime' },
  };

  // Tabbed Workspaces State
  const [openTabs, setOpenTabs] = useState<Array<{ path: string; label: string }>>(() => {
    const saved = localStorage.getItem('braqmind_open_tabs');
    return saved ? JSON.parse(saved) : [{ path: '/', label: 'Command Center' }];
  });

  useEffect(() => {
    const routeInfo = ROUTE_LABELS[location.pathname] || { 
      label: location.pathname.substring(1).toUpperCase() || 'Command Center', 
      group: 'Workspace' 
    };
    setOpenTabs(prev => {
      if (prev.some(t => t.path === location.pathname)) return prev;
      const updated = [...prev, { path: location.pathname, label: routeInfo.label }];
      localStorage.setItem('braqmind_open_tabs', JSON.stringify(updated));
      return updated;
    });
  }, [location.pathname]);

  const closeTab = (path: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (openTabs.length <= 1) return;
    const updated = openTabs.filter(t => t.path !== path);
    setOpenTabs(updated);
    localStorage.setItem('braqmind_open_tabs', JSON.stringify(updated));
    if (location.pathname === path) {
      const nextTab = updated[updated.length - 1];
      navigate(nextTab.path);
    }
  };

  // Global key listener for Cmd+K and Cmd+/
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsPaletteOpen(prev => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key === '/') {
        e.preventDefault();
        setIsCopilotOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Active state checker
  const isActive = (path: string) => location.pathname === path;

  // Sidebar link item renderer
  const renderSidebarItem = (path: string, label: string, IconComponent: any, badge?: string | number) => {
    const active = isActive(path);
    return (
      <Link
        to={path}
        onClick={() => setIsMobileMenuOpen(false)}
        className={`flex items-center justify-between py-2 px-3.5 mx-2 rounded-lg transition-all duration-150 ${
          active 
            ? 'bg-cyan-500/15 text-white font-bold border border-cyan-500/30 text-xs' 
            : 'text-slate-300 hover:bg-slate-800/80 hover:text-white border border-transparent text-xs'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <IconComponent className={`w-4 h-4 shrink-0 ${active ? 'text-cyan-400' : 'text-slate-400'}`} />
          {(!isSidebarCollapsed || isMobileMenuOpen) && (
            <span className="tracking-tight">{label}</span>
          )}
        </div>
        {(!isSidebarCollapsed || isMobileMenuOpen) && badge !== undefined && (
          <span className="px-1.5 py-0.2 text-[9px] font-mono font-bold rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            {badge}
          </span>
        )}
      </Link>
    );
  };

  return (
    <div id="sovereign-shell" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans select-none antialiased">
      
      {/* ┌─────────────────────────────────────────────────────────────────────────┐ */}
      {/* │ HEADER (fixed, h-14, bg-slate-900, border-b border-slate-800)           │ */}
      {/* └─────────────────────────────────────────────────────────────────────────┘ */}
      <header className="fixed top-0 left-0 right-0 h-14 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 z-40">
        
        {/* Logo Frame */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="md:hidden p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Link to="/" className="flex items-center gap-2 hover:opacity-90">
            <div className="w-6 h-6 rounded-md bg-cyan-600 border border-cyan-400 flex items-center justify-center font-black text-white text-xs shadow-sm">
              B
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-black text-xs tracking-widest text-white uppercase leading-none">
                BRAQMIND
              </span>
              <span className="text-[9px] font-mono text-cyan-400 font-bold uppercase tracking-wider leading-none mt-0.5">
                Executive OS v5.0
              </span>
            </div>
          </Link>
        </div>

        {/* Global Command Palette Trigger Button */}
        <button
          onClick={() => setIsPaletteOpen(true)}
          className="hidden md:flex items-center justify-between bg-slate-950/80 border border-slate-800 hover:border-cyan-500/50 rounded-lg px-3 py-1.5 text-xs text-slate-400 hover:text-slate-200 w-80 lg:w-96 transition-all cursor-pointer shadow-inner"
        >
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-sans">Search entities, decisions, patterns...</span>
          </div>
          <div className="flex items-center gap-1 font-mono text-[10px] bg-slate-800/80 px-1.5 py-0.5 rounded text-slate-300 border border-slate-700">
            <Command className="w-3 h-3" />
            <span>K</span>
          </div>
        </button>

        {/* Header Right Controls */}
        <div className="flex items-center gap-3">
          
          {/* Health Index Badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-[10px] font-mono font-bold text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Health 98/100
          </div>

          {/* Mode Pill Selector */}
          <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-[10px] font-mono">
            <button
              onClick={() => setMode('alpha')}
              className={`px-2 py-1 rounded font-bold transition-all ${
                mode === 'alpha'
                  ? 'bg-cyan-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              α Design
            </button>
            <button
              onClick={() => setMode('beta')}
              className={`px-2 py-1 rounded font-bold transition-all ${
                mode === 'beta'
                  ? 'bg-cyan-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              β Analyze
            </button>
            <button
              onClick={() => setMode('gamma')}
              className={`px-2 py-1 rounded font-bold transition-all ${
                mode === 'gamma'
                  ? 'bg-cyan-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              γ Directive
            </button>
          </div>

          {/* Executive Copilot Toggle Button */}
          <button
            onClick={() => setIsCopilotOpen(prev => !prev)}
            className={`p-1.5 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
              isCopilotOpen 
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md' 
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white hover:border-slate-600'
            }`}
            title="Toggle Executive Copilot (Cmd+/)"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline text-xs font-mono font-bold">Copilot</span>
          </button>

          {/* Profile Badge */}
          <div 
            className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-white shadow-xs cursor-pointer hover:border-cyan-400 transition-all font-mono"
            title="User Profile: Ali Subhan (Founder & Executive Operator)"
          >
            AS
          </div>

        </div>
      </header>

      {/* Outer Flex Core Container */}
      <div className="flex flex-1 pt-14">
        
        {/* ┌─────────────────────────────────────────────────────────────────────────┐ */}
        {/* │ SIDEBAR NAVIGATION                                                      │ */}
        {/* └─────────────────────────────────────────────────────────────────────────┘ */}
        <aside 
          className={`fixed left-0 top-14 bottom-0 bg-slate-900 border-r border-slate-800 flex flex-col justify-between transition-all duration-300 z-30 ${
            isSidebarCollapsed ? 'w-16' : 'w-64'
          } ${isMobileMenuOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0'}`}
        >
          {/* Scrollable Navigation Groups */}
          <div className="flex-1 overflow-y-auto py-3 space-y-4">
            
            {/* Layer 1: Executive Desktop */}
            <div className="space-y-1">
              {(!isSidebarCollapsed || isMobileMenuOpen) && (
                <div className="px-4 py-1 text-[9px] font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center justify-between">
                  <span>L1 • Executive Desktop</span>
                </div>
              )}
              {renderSidebarItem('/', 'Command Center', LayoutDashboard)}
              {renderSidebarItem('/eoc', 'Operating Cycle (EOC)', Zap, '14-Stage')}
              {renderSidebarItem('/briefing', 'Executive Briefing', FileText)}
              {renderSidebarItem('/copilot', 'AI Copilot Assistant', Sparkles)}
            </div>

            {/* Layer 2: Intelligence */}
            <div className="space-y-1">
              {(!isSidebarCollapsed || isMobileMenuOpen) && (
                <div className="px-4 py-1 text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest flex items-center justify-between">
                  <span>L2 • Intelligence Core</span>
                </div>
              )}
              {renderSidebarItem('/graph', 'Knowledge Graph', Network)}
              {renderSidebarItem('/decisions', 'Decision Intelligence', Brain)}
              {renderSidebarItem('/learning', 'Learning & Patterns', Sparkles)}
              {renderSidebarItem('/memory', 'Institutional Memory', Database)}
              {renderSidebarItem('/insights', 'Insights Hub', Activity)}
            </div>

            {/* Layer 3: Operations */}
            <div className="space-y-1">
              {(!isSidebarCollapsed || isMobileMenuOpen) && (
                <div className="px-4 py-1 text-[9px] font-mono font-bold text-amber-400 uppercase tracking-widest flex items-center justify-between">
                  <span>L3 • Operations Studio</span>
                </div>
              )}
              {renderSidebarItem('/planning', 'Planning Studio', Layers)}
              {renderSidebarItem('/orgs', 'Organization Enclaves', Building2)}
              {renderSidebarItem('/economics', 'Economic Ledger', Coins)}
              {renderSidebarItem('/scorecard', 'Scorecard & Health', CheckCircle2)}
            </div>

            {/* Layer 4: Governance */}
            <div className="space-y-1">
              {(!isSidebarCollapsed || isMobileMenuOpen) && (
                <div className="px-4 py-1 text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center justify-between">
                  <span>L4 • Governance & Policies</span>
                </div>
              )}
              {renderSidebarItem('/approvals', 'Approval Governance', ShieldCheck)}
              {renderSidebarItem('/constitution', 'Constitution Engine', Scale)}
              {renderSidebarItem('/accordance', 'Accordance Protocols', Sliders)}
            </div>

            {/* Layer 5: System Architecture */}
            <div className="space-y-1">
              {(!isSidebarCollapsed || isMobileMenuOpen) && (
                <div className="px-4 py-1 text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center justify-between">
                  <span>L5 • System & Runtime</span>
                </div>
              )}
              {renderSidebarItem('/kernel', 'Kernel Inspector', Database)}
              {renderSidebarItem('/primitives', 'Primitive Inspector', Dna)}
              {renderSidebarItem('/twin', 'Digital Twin', Activity)}
              {renderSidebarItem('/swarm', 'Swarm Command', Users)}
              {renderSidebarItem('/gates', 'Reasoning Gates', Brain)}
              {renderSidebarItem('/execution', 'Execution & Events', Terminal)}
              {renderSidebarItem('/l35', 'L35 Sovereign Hub', Zap)}
            </div>

          </div>

          {/* Bottom Sidebar Controls / Status */}
          <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
            {(!isSidebarCollapsed || isMobileMenuOpen) && (
              <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5 font-bold uppercase tracking-widest pl-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Node Active
              </span>
            )}
            <button
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="hidden md:block p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors cursor-pointer ml-auto"
              title={isSidebarCollapsed ? 'Expand navigation rail' : 'Collapse navigation rail'}
            >
              {isSidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </div>
        </aside>

        {/* Mobile menu backdrop */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/70 z-20 md:hidden backdrop-blur-xs"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* MAIN Content Viewport */}
        <main 
          className={`flex-1 min-h-screen p-4 sm:p-6 bg-slate-950 transition-all duration-300 ${
            isSidebarCollapsed ? 'md:ml-16' : 'md:ml-64'
          } ${isCopilotOpen ? 'mr-0 lg:mr-80' : 'mr-0'}`}
        >
          {/* Workspace Tabs & Breadcrumb Bar */}
          <div className="flex flex-col gap-2 mb-4">
            {/* Tabbed Workspaces Bar */}
            <div className="flex items-center gap-1.5 overflow-x-auto bg-slate-900 border border-slate-800 p-1 rounded-xl scrollbar-none">
              {openTabs.map((tab) => {
                const active = location.pathname === tab.path;
                return (
                  <div
                    key={tab.path}
                    onClick={() => navigate(tab.path)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap border ${
                      active
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-xs'
                        : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-cyan-400 animate-pulse' : 'bg-slate-600'}`} />
                    <span>{tab.label}</span>
                    {openTabs.length > 1 && (
                      <button
                        onClick={(e) => closeTab(tab.path, e)}
                        className="p-0.5 hover:bg-slate-700/80 rounded text-slate-500 hover:text-red-400 transition-colors ml-1 cursor-pointer"
                        title="Close tab"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Breadcrumbs Bar */}
            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 px-1">
              <span className="text-slate-300 font-bold uppercase tracking-widest">BRAQMIND OS</span>
              <ChevronRight className="w-3 h-3 text-slate-600" />
              <span className="text-slate-400">{ROUTE_LABELS[location.pathname]?.group || 'Workspace'}</span>
              <ChevronRight className="w-3 h-3 text-slate-600" />
              <span className="text-cyan-400 font-bold">{ROUTE_LABELS[location.pathname]?.label || 'Active View'}</span>
            </div>
          </div>

          <Outlet />
        </main>

      </div>

      {/* Command Palette Modal */}
      <ExecutiveCommandPalette 
        isOpen={isPaletteOpen} 
        onClose={() => setIsPaletteOpen(false)} 
      />

      {/* Persistent Executive Copilot Drawer */}
      <ExecutiveCopilot 
        isOpen={isCopilotOpen} 
        onClose={() => setIsCopilotOpen(false)} 
      />
    </div>
  );
}
