import { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from '@/lib/gsap';
import SignatureLoader from './SignatureLoader';

interface CircleRevealProps {
  onComplete?: () => void;
}

export default function CircleReveal({ onComplete }: CircleRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const whiteLayerRef = useRef<HTMLDivElement>(null);
  const blackLayerRef = useRef<HTMLDivElement>(null);
  const signatureWrapRef = useRef<HTMLDivElement>(null);

  const [isFinished, setIsFinished] = useState(false);
  const animationTriggeredRef = useRef(false);

  // Store circle radius & anchor points
  const geometryRef = useRef({
    initialRadius: 2800,
    blX: 0,
    blY: 0,
    brX: 0,
    brY: 0,
  });

  const updateGeometry = useCallback(() => {
    if (typeof window === 'undefined') return;
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Bottom-Left anchor (5% w, 105% h)
    const blX = 0.05 * w;
    const blY = 1.05 * h;

    // Bottom-Right anchor (95% w, 105% h)
    const brX = 0.95 * w;
    const brY = 1.05 * h;

    // Farthest distance from bottom corner to opposite top corner
    const dx = 0.95 * w;
    const dy = 1.05 * h;
    const radius = Math.ceil(Math.sqrt(dx * dx + dy * dy) * 1.25);

    geometryRef.current = {
      initialRadius: radius,
      blX,
      blY,
      brX,
      brY,
    };

    if (!animationTriggeredRef.current) {
      if (blackLayerRef.current) {
        const blClip = `circle(${radius}px at ${blX}px ${blY}px)`;
        blackLayerRef.current.style.clipPath = blClip;
        (blackLayerRef.current.style as any).webkitClipPath = blClip;
      }
      if (whiteLayerRef.current) {
        const brClip = `circle(${radius}px at ${brX}px ${brY}px)`;
        whiteLayerRef.current.style.clipPath = brClip;
        (whiteLayerRef.current.style as any).webkitClipPath = brClip;
      }
    }
  }, []);

  useEffect(() => {
    updateGeometry();
    window.addEventListener('resize', updateGeometry);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('resize', updateGeometry);
      document.body.style.overflow = '';
    };
  }, [updateGeometry]);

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

    const whiteLayer = whiteLayerRef.current;
    const blackLayer = blackLayerRef.current;
    const signature = signatureWrapRef.current;
    const container = containerRef.current;

    if (!whiteLayer || !blackLayer || !signature || !container) {
      document.body.style.overflow = '';
      setIsFinished(true);
      onComplete?.();
      return;
    }

    const { initialRadius, blX, blY, brX, brY } = geometryRef.current;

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

      // 2. The signature stays in the exact same place and simply fades out
      tl.to(
        signature,
        {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
        },
        'contract-bl'
      );

      // 3. Black circle contracts towards bottom-left anchor (revealing white layer underneath)
      // Because the signature is inside the black layer, the contracting circle boundary
      // physically cuts off the signature as it fades
      const blackCircleState = { r: initialRadius };
      tl.to(
        blackCircleState,
        {
          r: 0,
          duration: 0.92,
          ease: 'power3.inOut',
          onUpdate: () => {
            if (blackLayer) {
              const clip = `circle(${blackCircleState.r}px at ${blX}px ${blY}px)`;
              blackLayer.style.clipPath = clip;
              (blackLayer.style as any).webkitClipPath = clip;
            }
          },
        },
        'contract-bl'
      );

      // 4. White circle contracts towards bottom-right anchor (revealing the dark homepage beneath)
      const whiteCircleState = { r: initialRadius };
      tl.to(
        whiteCircleState,
        {
          r: 0,
          duration: 0.96,
          ease: 'expo.inOut',
          onUpdate: () => {
            if (whiteLayer) {
              const clip = `circle(${whiteCircleState.r}px at ${brX}px ${brY}px)`;
              whiteLayer.style.clipPath = clip;
              (whiteLayer.style as any).webkitClipPath = clip;
            }
          },
        },
        '-=0.48'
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
      {/* LAYER 2: Oversized Bright Red Circle matching Queen (#E40804) positioned toward Bottom-Right */}
      <div
        ref={whiteLayerRef}
        className="absolute inset-0 bg-[#E40804] pointer-events-none will-change-[clip-path]"
      />

      {/* 
        LAYER 3 & 4: Oversized Black Circle positioned toward Bottom-Left
        The signature is placed inside this black layer so that as the circle contracts,
        the circle physically cuts off the signature while it fades in place.
      */}
      <div
        ref={blackLayerRef}
        className="absolute inset-0 bg-[#000000] pointer-events-none will-change-[clip-path]"
      >
        <div
          ref={signatureWrapRef}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <SignatureLoader onSignatureDone={handleSignatureDone} />
        </div>
      </div>
    </div>
  );
}
