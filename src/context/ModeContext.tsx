import React, { createContext, useContext, useState, useEffect } from 'react';

export type Mode = 'alpha' | 'beta' | 'gamma';

interface ModeContextType {
  mode: Mode;
  setMode: (m: Mode) => void;
}

const ModeContext = createContext<ModeContextType>({
  mode: 'alpha',
  setMode: () => {},
});

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>(() => {
    const saved = localStorage.getItem('braqmind_protocol_mode');
    return (saved as Mode) || 'alpha';
  });

  useEffect(() => {
    localStorage.setItem('braqmind_protocol_mode', mode);
  }, [mode]);

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const context = useContext(ModeContext);
  if (!context) {
    throw new Error('useMode must be used within a ModeProvider');
  }
  return context;
}
