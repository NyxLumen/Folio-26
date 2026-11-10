import { useEffect, useRef } from 'react';

export default function FlowingGrainCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let time = 0;
    let isVisible = true;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Generate static procedural grain pattern tile to avoid per-frame pixel allocations
    const grainCanvas = document.createElement('canvas');
    const grainSize = 128;
    grainCanvas.width = grainSize;
    grainCanvas.height = grainSize;
    const grainCtx = grainCanvas.getContext('2d');
    
    if (grainCtx) {
      const imgData = grainCtx.createImageData(grainSize, grainSize);
      const data = imgData.data;
      for (let i = 0; i < data.length; i += 4) {
        const val = Math.random() * 255;
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = Math.floor(Math.random() * 18); // very subtle grain opacity (~7%)
      }
      grainCtx.putImageData(imgData, 0, 0);
    }

    const grainPattern = ctx.createPattern(grainCanvas, 'repeat');

    // Resize handler (internal low-res canvas for fluid performance, CSS scales it full-screen)
    const handleResize = () => {
      // Use 0.5x internal resolution on mobile, 0.75x on desktop for optimal 60fps performance
      const scale = window.innerWidth < 768 ? 0.5 : 0.75;
      width = Math.floor(window.innerWidth * scale);
      height = Math.floor(window.innerHeight * scale);
      canvas.width = width;
      canvas.height = height;

      if (prefersReducedMotion) {
        renderFrame(0);
      }
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);
    handleResize();

    // Render single frame
    const renderFrame = (t: number) => {
      // Background base
      ctx.fillStyle = '#090909';
      ctx.fillRect(0, 0, width, height);

      // Procedural ink waves (curling monochromatic luminance drifts)
      const grad1 = ctx.createRadialGradient(
        width * (0.35 + Math.sin(t * 0.0004) * 0.15),
        height * (0.4 + Math.cos(t * 0.0003) * 0.15),
        width * 0.05,
        width * 0.4,
        height * 0.45,
        width * 0.75
      );
      grad1.addColorStop(0, 'rgba(28, 28, 30, 0.55)');
      grad1.addColorStop(0.5, 'rgba(18, 18, 20, 0.25)');
      grad1.addColorStop(1, 'rgba(9, 9, 9, 0)');

      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const grad2 = ctx.createRadialGradient(
        width * (0.75 + Math.cos(t * 0.0005) * 0.12),
        height * (0.65 + Math.sin(t * 0.0004) * 0.12),
        width * 0.05,
        width * 0.7,
        height * 0.6,
        width * 0.65
      );
      grad2.addColorStop(0, 'rgba(25, 25, 27, 0.45)');
      grad2.addColorStop(0.6, 'rgba(15, 15, 16, 0.18)');
      grad2.addColorStop(1, 'rgba(9, 9, 9, 0)');

      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Grain overlay with slight organic jitter
      if (grainPattern) {
        ctx.save();
        const offsetX = Math.floor(Math.sin(t * 0.002) * 32);
        const offsetY = Math.floor(Math.cos(t * 0.002) * 32);
        ctx.translate(offsetX, offsetY);
        ctx.fillStyle = grainPattern;
        ctx.fillRect(-offsetX, -offsetY, width + 64, height + 64);
        ctx.restore();
      }
    };

    // Animation loop
    const animate = (timestamp: number) => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }

      time = timestamp;
      renderFrame(time);
      animationFrameId = requestAnimationFrame(animate);
    };

    if (!prefersReducedMotion) {
      animationFrameId = requestAnimationFrame(animate);
    } else {
      renderFrame(0);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 object-cover"
      aria-hidden="true"
    />
  );
}
