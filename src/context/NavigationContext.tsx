import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export type ProtocolMode = 'alpha' | 'beta' | 'gamma';

interface NavigationContextType {
  currentPath: string;
  protocolMode: ProtocolMode;
  setProtocolMode: (mode: ProtocolMode) => void;
  focusId: string | null;
  filters: any;
  navigateTo: (path: string, focusId?: string | null, filters?: any) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  const [protocolMode, setProtocolMode] = useState<ProtocolMode>(() => {
    const saved = localStorage.getItem('braqmind_protocol_mode');
    return (saved as ProtocolMode) || 'alpha';
  });
  const [focusId, setFocusId] = useState<string | null>(null);
  const [filters, setFilters] = useState<any>(null);

  useEffect(() => {
    localStorage.setItem('braqmind_protocol_mode', protocolMode);
  }, [protocolMode]);

  const navigateTo = (path: string, nextFocusId: string | null = null, nextFilters: any = null) => {
    navigate(path);
    setFocusId(nextFocusId);
    setFilters(nextFilters);

    // Scroll main content area back to top on path change
    const mainArea = document.getElementById('main-workspace-scroll-container');
    if (mainArea) {
      mainArea.scrollTop = 0;
    }
  };

  return (
    <NavigationContext.Provider
      value={{
        currentPath,
        protocolMode,
        setProtocolMode,
        focusId,
        filters,
        navigateTo,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}

