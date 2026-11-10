import React, { createContext, useContext, useRef, useState, useCallback } from 'react';

export interface SharedQueenRefs {
  wrapper: HTMLDivElement | null;
  img: HTMLImageElement | null;
  container: HTMLDivElement | null;
  solidLayer: HTMLDivElement | null;
  maskContainer: HTMLDivElement | null;
  setIdleWeight: (weight: number) => void;
}

interface SharedQueenContextValue {
  queenRefs: React.MutableRefObject<SharedQueenRefs>;
  registerQueenRefs: (refs: Partial<SharedQueenRefs>) => void;
  isEntranceComplete: boolean;
  setIsEntranceComplete: (complete: boolean) => void;
}

const SharedQueenContext = createContext<SharedQueenContextValue | null>(null);

export function SharedQueenProvider({ children }: { children: React.ReactNode }) {
  const queenRefs = useRef<SharedQueenRefs>({
    wrapper: null,
    img: null,
    container: null,
    solidLayer: null,
    maskContainer: null,
    setIdleWeight: () => {},
  });

  const [isEntranceComplete, setIsEntranceComplete] = useState(false);

  const registerQueenRefs = useCallback((refs: Partial<SharedQueenRefs>) => {
    Object.assign(queenRefs.current, refs);
  }, []);

  return (
    <SharedQueenContext.Provider
      value={{
        queenRefs,
        registerQueenRefs,
        isEntranceComplete,
        setIsEntranceComplete,
      }}
    >
      {children}
    </SharedQueenContext.Provider>
  );
}

export function useSharedQueen() {
  const ctx = useContext(SharedQueenContext);
  if (!ctx) {
    throw new Error('useSharedQueen must be used within a SharedQueenProvider');
  }
  return ctx;
}
