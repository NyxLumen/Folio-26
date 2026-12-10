import { lazy, Suspense, useState } from 'react';
import Navigation from '@/components/navigation/Navigation';
import MinimalScrollbar from '@/components/ui/MinimalScrollbar';
import HeroShowcaseTransition from '@/sections/HeroShowcaseTransition';
import { SharedQueenProvider } from '@/context/SharedQueenContext';

const CircleReveal = lazy(() => import('@/components/loader/CircleReveal'));

export default function App() {
  const [loaderComplete, setLoaderComplete] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).has('skipLoader');
    }
    return false;
  });

  return (
    <SharedQueenProvider>
      <div className="relative min-h-screen bg-background text-foreground selection:bg-accent selection:text-foreground">
        {/* Fixed Full-Scale Top Navigation */}
        <div
          className={`fixed top-0 left-0 right-0 z-40 transition-opacity duration-500 ${
            loaderComplete ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <Navigation />
        </div>

        {/* LAYER 1: Unified Pinned Hero -> Card Stage -> Manifesto -> About -> Selected Work -> Other Works -> Skills */}
        <main id="main-content">
          <HeroShowcaseTransition loaderComplete={loaderComplete} />
        </main>

        {/* Custom Minimal Auto-Hiding Scrollbar Pill */}
        {loaderComplete && <MinimalScrollbar />}

        {/* OPENING SEQUENCE: Two-Circle Reveal & Handwritten Signature Loader */}
        {!loaderComplete && (
          <Suspense fallback={null}>
            <CircleReveal onComplete={() => setLoaderComplete(true)} />
          </Suspense>
        )}
      </div>
    </SharedQueenProvider>
  );
}
