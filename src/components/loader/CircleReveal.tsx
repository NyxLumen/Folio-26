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
  const signatureWrapRef = useRef<HTMLDivElement>(null);

  const [circleDiameter, setCircleDiameter] = useState(3600);
  const [isFinished, setIsFinished] = useState(false);
  const animationTriggeredRef = useRef(false);

  // Calculate oversized circle diameter anchored at bottom corners
  // Must reach the diagonally opposite corner with ample margin
  const updateCircleGeometry = useCallback(() => {
    if (typeof window === 'undefined') return;
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Farthest distance from bottom corners to top opposite corners
    const dx = 0.95 * w;
    const dy = 1.05 * h;
    const radius = Math.sqrt(dx * dx + dy * dy);
    // Diameter = 2 * radius with 25% safety margin so circle edges stay completely out of view initially
    const diameter = Math.ceil(radius * 2.5);
    setCircleDiameter(diameter);
  }, []);

  useEffect(() => {
    updateCircleGeometry();
    window.addEventListener('resize', updateCircleGeometry);

    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('resize', updateCircleGeometry);
      document.body.style.overflow = '';
    };
  }, [updateCircleGeometry]);

  // Invoked when handwritten signature concludes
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
    const signature = signatureWrapRef.current;
    const container = containerRef.current;

    if (!whiteCircle || !blackCircle || !signature || !container) {
      document.body.style.overflow = '';
      setIsFinished(true);
      onComplete?.();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = '';
          setIsFinished(true);
          onComplete?.();
        },
      });

      // 1. Brief holding beat on complete signature
      tl.to({}, { duration: 0.35 });

      // 2. Black circle contracts towards bottom-left anchor (revealing white surface underneath)
      // The signature is carried into the collapsing bottom-left motion naturally
      tl.to(
        signature,
        {
          x: -60,
          y: 40,
          scale: 0.9,
          opacity: 0,
          duration: 0.48,
          ease: 'power2.in',
        },
        'contract-bl'
      );

      tl.to(
        blackCircle,
        {
          scale: 0,
          duration: 0.92,
          ease: 'power3.inOut',
          transformOrigin: '50% 50%',
        },
        'contract-bl'
      );

      // Fade out black circle at the tail end to avoid subpixel edges
      tl.to(
        blackCircle,
        {
          opacity: 0,
          duration: 0.1,
        },
        'contract-bl+=0.85'
      );

      // 3. White circle contracts towards bottom-right anchor (revealing the dark homepage beneath)
      tl.to(
        whiteCircle,
        {
          scale: 0,
          duration: 0.96,
          ease: 'expo.inOut',
          transformOrigin: '50% 50%',
        },
        '-=0.48'
      );

      // Fade out white circle at the tail end to avoid subpixel edges
      tl.to(
        whiteCircle,
        {
          opacity: 0,
          duration: 0.1,
        },
        '-=0.1'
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
      {/* LAYER 2: Oversized White Circle positioned toward Bottom-Right */}
      <div
        ref={whiteCircleRef}
        className="absolute rounded-full bg-white will-change-transform pointer-events-none"
        style={{
          width: `${circleDiameter}px`,
          height: `${circleDiameter}px`,
          right: '5%',
          bottom: '-5%',
          transform: 'translate(50%, 50%) scale(1)',
        }}
      />

      {/* LAYER 3: Oversized Black Circle positioned toward Bottom-Left */}
      <div
        ref={blackCircleRef}
        className="absolute rounded-full bg-[#090909] will-change-transform pointer-events-none"
        style={{
          width: `${circleDiameter}px`,
          height: `${circleDiameter}px`,
          left: '5%',
          bottom: '-5%',
          transform: 'translate(-50%, 50%) scale(1)',
        }}
      />

      {/* LAYER 4: Signature positioned on top of the black circle */}
      <div
        ref={signatureWrapRef}
        className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none will-change-transform"
      >
        <SignatureLoader onSignatureDone={handleSignatureDone} />
      </div>
    </div>
  );
}
