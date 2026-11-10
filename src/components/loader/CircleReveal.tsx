import { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from '@/lib/gsap';
import SignatureLoader from './SignatureLoader';

interface CircleRevealProps {
  onComplete?: () => void;
}

export default function CircleReveal({ onComplete }: CircleRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const whiteCircleRef = useRef<HTMLDivElement>(null);
  const blackCircleRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);

  const [circleDiameter, setCircleDiameter] = useState(3200);
  const [isFinished, setIsFinished] = useState(false);
  const animationTriggeredRef = useRef(false);

  // Compute oversized circle diameter exceeding the viewport diagonal with 35% safety margin
  const updateCircleSize = useCallback(() => {
    if (typeof window === 'undefined') return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const diagonal = Math.sqrt(w * w + h * h);
    // Diameter guarantees edges are far outside the viewport in all aspect ratios
    const diameter = Math.ceil(diagonal * 1.35);
    setCircleDiameter(diameter);
  }, []);

  useEffect(() => {
    updateCircleSize();
    window.addEventListener('resize', updateCircleSize);

    // Prevent scrolling while loader is active
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('resize', updateCircleSize);
      document.body.style.overflow = '';
    };
  }, [updateCircleSize]);

  // Handler invoked when the handwritten signature finishes drawing
  const handleSignatureDone = useCallback(() => {
    if (animationTriggeredRef.current) return;
    animationTriggeredRef.current = true;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      document.body.style.overflow = '';
      setIsFinished(true);
      onComplete?.();
      return;
    }

    const whiteCircle = whiteCircleRef.current;
    const blackCircle = blackCircleRef.current;
    const signature = signatureRef.current;
    const container = containerRef.current;

    if (!whiteCircle || !blackCircle || !signature || !container) {
      document.body.style.overflow = '';
      setIsFinished(true);
      onComplete?.();
      return;
    }

    // GSAP context for strict cleanup and React Strict Mode safety
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = '';
          setIsFinished(true);
          onComplete?.();
        },
      });

      // STEP A: Brief hold on completed signature, then soft fade & subtle shrink
      tl.to({}, { duration: 0.35 });
      tl.to(signature, {
        opacity: 0,
        scale: 0.94,
        duration: 0.32,
        ease: 'power2.in',
      });

      // STEP B: Black circle contracts rapidly towards the center, exposing the white circle
      tl.to(
        blackCircle,
        {
          scale: 0,
          duration: 0.82,
          ease: 'power3.inOut',
          transformOrigin: '50% 50%',
        },
        '-=0.08'
      );

      // STEP C: White circle contracts immediately after, exposing the dark homepage beneath
      tl.to(
        whiteCircle,
        {
          scale: 0,
          duration: 0.84,
          ease: 'power3.inOut',
          transformOrigin: '50% 50%',
        },
        '-=0.52'
      );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (isFinished) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 overflow-hidden pointer-events-auto select-none bg-transparent"
      aria-hidden="true"
    >
      {/* LAYER 2: Oversized White Circle */}
      <div
        ref={whiteCircleRef}
        className="absolute top-1/2 left-1/2 rounded-full bg-white will-change-transform pointer-events-none"
        style={{
          width: `${circleDiameter}px`,
          height: `${circleDiameter}px`,
          transform: 'translate(-50%, -50%) scale(1)',
        }}
      />

      {/* LAYER 3: Oversized Black Circle */}
      <div
        ref={blackCircleRef}
        className="absolute top-1/2 left-1/2 rounded-full bg-[#090909] will-change-transform pointer-events-none"
        style={{
          width: `${circleDiameter}px`,
          height: `${circleDiameter}px`,
          transform: 'translate(-50%, -50%) scale(1)',
        }}
      />

      {/* LAYER 4: White Signature positioned centrally on top of black circle */}
      <div
        ref={signatureRef}
        className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none will-change-transform"
      >
        <SignatureLoader onSignatureDone={handleSignatureDone} />
      </div>
    </div>
  );
}
