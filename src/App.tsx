import { useState } from 'react';
import Hero from '@/sections/Hero';
import CircleReveal from '@/components/loader/CircleReveal';

export default function App() {
  const [loaderComplete, setLoaderComplete] = useState(false);

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-accent selection:text-foreground">
      {/* LAYER 1: Actual Homepage mounted beneath the loader */}
      <main id="main-content">
        <Hero loaderComplete={loaderComplete} />
      </main>

      {/* OPENING SEQUENCE: Two-Circle Reveal & Handwritten Signature Loader */}
      {!loaderComplete && (
        <CircleReveal onComplete={() => setLoaderComplete(true)} />
      )}
    </div>
  );
}
