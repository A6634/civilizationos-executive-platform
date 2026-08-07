export interface Volume {
  id: string;
  title: string;
  subtitle: string;
  content: string; // Markdown formatted string
  category: 'core' | 'pattern';
  description: string;
  tags: string[];
  crossReferences: string[];
  
  // Blocker 1: Pattern and Navigator extensions
  semver?: string;
  status?: 'active' | 'deprecated' | 'experimental' | 'draft';
  author?: string;
  date?: string;
  analysisLayer?: 'verified' | 'inferred' | 'future';
  sourceTier?: 1 | 2 | 3 | 4 | 5 | 6;
  
  // 8-Field Pattern Template
  philosophy?: string;
  principle?: string;
  design?: string;
  why?: string;
  constraints?: string;
  tradeoffs?: string;
  reusableArch?: string;
  crossDomain?: string;
  usageCount?: number;
}

export interface Project {
  id: string;
  name: string;
  vision: string;
  status: 'planning' | 'active' | 'paused' | 'completed';
  completedWork: string[];
  pendingWork: string[];
  priority: 'low' | 'medium' | 'high' | 'critical';
  timeline: string;
  risks: string[];
  nextActions: string[];
}

export interface Milestone {
  id: string;
  title: string;
  date: string;
  status: 'completed' | 'ongoing' | 'blocked';
  details: string;
  version: string;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  mode?: 'alpha' | 'beta' | 'gamma';
}

export interface Organization {
  id: string;
  name: string;
  domain: string;
  description: string;
  createdAt: string;
}

export interface Opportunity {
  id: string;
  orgId: string;
  title: string;
  description: string;
  location: string;
  economics: string;
  risks: string;
  status: 'pending' | 'analyzing' | 'decided';
  createdAt: string;
}

export interface AIAnalysis {
  opportunityId: string;
  analysisText: string;
  recommendations: string[];
  citations: string[];
  timestamp: string;
}

export interface Decision {
  id: string;
  opportunityId: string;
  problem: string;
  context: string;
  evidence: string;
  alternatives: string;
  reasoning: string;
  decision: 'Go' | 'No-Go' | 'Hold';
  outcome: string;
  owner: string;
  timestamp: string;
  confidence: number;
  futureReviewDate: string;
  hash: string;
}

export interface EvidenceItem {
  id: string;
  opportunityId: string;
  name: string;
  link: string;
  verificationHash: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  details: string;
}
