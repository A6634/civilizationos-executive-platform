import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { 
  Volume, 
  Project, 
  Milestone, 
  Organization, 
  Opportunity, 
  Decision, 
  EvidenceItem, 
  AuditLog 
} from './types';
import { ALL_51_VOLUMES } from './data/extendedVolumes';
import { 
  INITIAL_PROJECTS, 
  INITIAL_MILESTONES 
} from './data/volumesData';
import { 
  INITIAL_ORGANIZATIONS, 
  INITIAL_OPPORTUNITIES, 
  INITIAL_DECISIONS, 
  INITIAL_EVIDENCE_ITEMS, 
  INITIAL_AUDIT_LOGS 
} from './data/workflowSeeds';

// Context Providers
import { ModeProvider } from './context/ModeContext';
import { NavigationProvider, useNavigation } from './context/NavigationContext';

// Sovereign Core Components & Workspaces
import SovereignShell from './components/SovereignShell';
import BraqMindOS from './components/BraqMindOS';
import ExecutiveOperatingCycleView from './components/ExecutiveOperatingCycleView';
import KnowledgeGraphStudio from './components/KnowledgeGraphStudio';
import DecisionIntelligenceStudio from './components/DecisionIntelligenceStudio';
import LearningCenterStudio from './components/LearningCenterStudio';
import ApprovalCenterStudio from './components/ApprovalCenterStudio';
import ExecutiveBriefingStudio from './components/ExecutiveBriefingStudio';
import OrganizationExplorerStudio from './components/OrganizationExplorerStudio';
import PlanningStudio from './components/PlanningStudio';

import SovereignSwarmCommand from './components/SovereignSwarmCommand';
import SovereignDigitalTwin from './components/SovereignDigitalTwin';
import SovereignPrimitiveInspector from './components/SovereignPrimitiveInspector';
import CognitiveReasoningPanel from './components/CognitiveReasoningPanel';
import TacticalEconomicLedger from './components/SovereignEconomicLedger';
import AICopilot from './components/AICopilot';
import ConstitutionEngine from './components/ConstitutionEngine';
import ScorecardDashboard from './components/ScorecardDashboard';
import EventBusExplorer from './components/EventBusExplorer';
import AccordanceProtocols from './components/AccordanceProtocols';
import KernelDataViewer from './components/KernelDataViewer';
import BraqMindInsightsHub from './components/BraqMindInsightsHub';
import OrganizationalMemoryViewer from './components/OrganizationalMemoryViewer';
import BraqMindL35Hub from './components/BraqMindL35Hub';

function AppContent() {
  const { currentPath, navigateTo } = useNavigation();

  useEffect(() => {
    fetch('/api/platform/boot', { method: 'POST' }).catch(err => {
      console.error('[CivilizationOS] Platform boot API error:', err);
    });
  }, []);
  const [activeVolumeId, setActiveVolumeId] = useState<string>('vol-0');

  // Persistent projects & milestones state
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('braqmind_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [milestones, setMilestones] = useState<Milestone[]>(() => {
    const saved = localStorage.getItem('braqmind_milestones');
    return saved ? JSON.parse(saved) : INITIAL_MILESTONES;
  });

  // Dynamic workflow states with LocalStorage persistence
  const [organizations, setOrganizations] = useState<Organization[]>(() => {
    const saved = localStorage.getItem('braqmind_orgs');
    return saved ? JSON.parse(saved) : INITIAL_ORGANIZATIONS;
  });

  const [opportunities, setOpportunities] = useState<Opportunity[]>(() => {
    const saved = localStorage.getItem('braqmind_opps');
    return saved ? JSON.parse(saved) : INITIAL_OPPORTUNITIES;
  });

  const [decisions, setDecisions] = useState<Decision[]>(() => {
    const saved = localStorage.getItem('braqmind_decisions');
    return saved ? JSON.parse(saved) : INITIAL_DECISIONS;
  });

  const [evidenceItems, setEvidenceItems] = useState<EvidenceItem[]>(() => {
    const saved = localStorage.getItem('braqmind_evidence');
    return saved ? JSON.parse(saved) : INITIAL_EVIDENCE_ITEMS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('braqmind_audit_logs');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  const [userRole, setUserRole] = useState<'founder' | 'analyst' | 'guest'>(() => {
    const saved = localStorage.getItem('braqmind_user_role');
    if (saved === 'founder' || saved === 'analyst' || saved === 'guest') {
      return saved;
    }
    return 'founder';
  });

  // Keep LocalStorage in sync
  useEffect(() => {
    localStorage.setItem('braqmind_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('braqmind_milestones', JSON.stringify(milestones));
  }, [milestones]);

  useEffect(() => {
    localStorage.setItem('braqmind_orgs', JSON.stringify(organizations));
  }, [organizations]);

  useEffect(() => {
    localStorage.setItem('braqmind_opps', JSON.stringify(opportunities));
  }, [opportunities]);

  useEffect(() => {
    localStorage.setItem('braqmind_decisions', JSON.stringify(decisions));
  }, [decisions]);

  useEffect(() => {
    localStorage.setItem('braqmind_evidence', JSON.stringify(evidenceItems));
  }, [evidenceItems]);

  useEffect(() => {
    localStorage.setItem('braqmind_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem('braqmind_user_role', userRole);
  }, [userRole]);

  // Sync current URL with selected Volume
  useEffect(() => {
    if (currentPath.startsWith('/kb/volume/')) {
      const volId = currentPath.substring('/kb/volume/'.length);
      setActiveVolumeId(volId);
    } else if (currentPath.startsWith('/kb/pattern/')) {
      const volId = currentPath.substring('/kb/pattern/'.length);
      setActiveVolumeId(volId);
    }
  }, [currentPath]);

  const allVolumes = ALL_51_VOLUMES;

  const activeVolume = useMemo(() => {
    return allVolumes.find((v) => v.id === activeVolumeId) || ALL_51_VOLUMES[0];
  }, [activeVolumeId, allVolumes]);

  const handleSelectVolume = (id: string) => {
    setActiveVolumeId(id);
    navigateTo(`/kb/volume/${id}`);
  };

  const handleAddAuditLog = (log: any) => {
    setAuditLogs(prev => [log, ...prev]);
  };

  return (
    <Routes>
      <Route element={<SovereignShell />}>
        
        {/* Core sovereign command center dashboard */}
        <Route 
          path="/" 
          element={
            <BraqMindOS 
              onAddAuditLog={handleAddAuditLog}
              userRole={userRole}
            />
          } 
        />
        
        {/* Modernized Specialized Workspaces */}
        <Route path="/eoc" element={<ExecutiveOperatingCycleView />} />
        <Route path="/graph text" element={<KnowledgeGraphStudio />} />
        <Route path="/graph" element={<KnowledgeGraphStudio />} />
        <Route path="/decisions" element={<DecisionIntelligenceStudio />} />
        <Route path="/learning" element={<LearningCenterStudio />} />
        <Route path="/approvals" element={<ApprovalCenterStudio />} />
        <Route path="/briefing" element={<ExecutiveBriefingStudio />} />
        <Route path="/orgs" element={<OrganizationExplorerStudio />} />
        <Route 
          path="/planning" 
          element={
            <PlanningStudio 
              projects={projects} 
              milestones={milestones} 
              onUpdateProjects={setProjects} 
              onUpdateMilestones={setMilestones} 
            />
          } 
        />
        <Route 
          path="/planner" 
          element={
            <PlanningStudio 
              projects={projects} 
              milestones={milestones} 
              onUpdateProjects={setProjects} 
              onUpdateMilestones={setMilestones} 
            />
          } 
        />
        
        {/* Multi-agent swarm orchestration */}
        <Route 
          path="/swarm" 
          element={
            <SovereignSwarmCommand 
              onAddAuditLog={handleAddAuditLog}
            />
          } 
        />
        
        {/* Digital twin simulation */}
        <Route 
          path="/twin" 
          element={
            <SovereignDigitalTwin 
              onAddAuditLog={handleAddAuditLog}
            />
          } 
        />
        <Route 
          path="/cognitive/twin" 
          element={
            <SovereignDigitalTwin 
              onAddAuditLog={handleAddAuditLog}
            />
          } 
        />
        
        {/* Primitive inspector & schema mapper */}
        <Route 
          path="/primitives" 
          element={
            <SovereignPrimitiveInspector 
              onAddAuditLog={handleAddAuditLog}
            />
          } 
        />
        
        {/* Reasoning engine pipeline */}
        <Route 
          path="/gates" 
          element={
            <CognitiveReasoningPanel 
              query="Verify sub-surface mesh transceiver airgap bounds" 
            />
          } 
        />
        <Route 
          path="/cognitive/gates" 
          element={
            <CognitiveReasoningPanel 
              query="Verify sub-surface mesh transceiver airgap bounds" 
            />
          } 
        />
        
        {/* Standing AI Copilot assistant page */}
        <Route 
          path="/copilot" 
          element={
            <AICopilot 
              activeVolume={activeVolume}
            />
          } 
        />
        
        {/* Other modules */}
        <Route path="/insights" element={<BraqMindInsightsHub />} />
        <Route path="/economics" element={<TacticalEconomicLedger />} />
        <Route path="/l35" element={<BraqMindL35Hub />} />
        
        <Route path="/scorecard" element={<ScorecardDashboard onAddAuditLog={handleAddAuditLog} />} />
        <Route path="/cognitive/scorecard" element={<ScorecardDashboard onAddAuditLog={handleAddAuditLog} />} />
        <Route path="/memory" element={<OrganizationalMemoryViewer />} />
        <Route path="/execution" element={<EventBusExplorer />} />
        <Route path="/events" element={<EventBusExplorer />} />
        <Route path="/constitution" element={<ConstitutionEngine onAddAuditLog={handleAddAuditLog} />} />
        <Route path="/constitution/:subView" element={<ConstitutionEngine onAddAuditLog={handleAddAuditLog} />} />
        <Route path="/accordance" element={<AccordanceProtocols onAddAuditLog={handleAddAuditLog} />} />
        <Route path="/kernel" element={<KernelDataViewer />} />
        <Route path="/kernel-data" element={<KernelDataViewer />} />

      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ModeProvider>
        <NavigationProvider>
          <AppContent />
        </NavigationProvider>
      </ModeProvider>
    </BrowserRouter>
  );
}
