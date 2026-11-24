import { useState } from 'react';
import Hero from '@/sections/Hero';
import CreativeInterlude from '@/sections/CreativeInterlude';
import AboutPlaceholder from '@/sections/AboutPlaceholder';
import SelectedWorkPlaceholder from '@/sections/SelectedWorkPlaceholder';
import OtherWorksPlaceholder from '@/sections/OtherWorksPlaceholder';
import SkillsetPlaceholder from '@/sections/SkillsetPlaceholder';
import ContactPlaceholder from '@/sections/ContactPlaceholder';
import CircleReveal from '@/components/loader/CircleReveal';
import { SharedQueenProvider } from '@/context/SharedQueenContext';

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
        {/* LAYER 1: Actual Homepage mounted beneath the loader */}
        <main id="main-content">
          <Hero loaderComplete={loaderComplete} />
          <CreativeInterlude />
          <AboutPlaceholder />
          <SelectedWorkPlaceholder />
          <OtherWorksPlaceholder />
          <SkillsetPlaceholder />
          <ContactPlaceholder />
        </main>

        {/* OPENING SEQUENCE: Two-Circle Reveal & Handwritten Signature Loader */}
        {!loaderComplete && (
          <CircleReveal onComplete={() => setLoaderComplete(true)} />
        )}
      </div>
    </SharedQueenProvider>
  );
}
