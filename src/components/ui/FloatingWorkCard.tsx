import type { WorkCardItem } from './WorkDetailModal';

interface FloatingWorkCardProps {
  card: WorkCardItem;
  innerRef: (el: HTMLDivElement | null) => void;
}

export default function FloatingWorkCard({
  card,
  innerRef,
}: FloatingWorkCardProps) {
  return (
    <div
      ref={innerRef}
      className={`w-full ${card.previewAspectClass} relative p-[5px] sm:p-[6px] bg-white/18 backdrop-blur-md border border-[#090909]/12 shadow-[0_26px_68px_rgba(9,9,9,0.22),inset_0_1px_0_rgba(255,255,255,0.42),inset_0_-1px_0_rgba(9,9,9,0.12)] will-change-transform`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Subtle rear acrylic depth plate */}
      <div
        className="absolute inset-0 bg-[#090909]/[0.06] pointer-events-none"
        style={{ transform: 'translateZ(-10px)' }}
        aria-hidden="true"
      />

      {/* Inner artwork sitting forward inside the thin acrylic frame */}
      <div
        className="relative w-full h-full overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.32)]"
        style={{
          background: card.accentGradient,
          transform: 'translateZ(10px)',
        }}
      >
        <div
          className="absolute inset-0 opacity-20 mix-blend-overlay"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      {/* Per-card specular acrylic glare tracking local cursor position */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(circle 220px at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,0.48), transparent 70%)',
          transform: 'translateZ(14px)',
        }}
        aria-hidden="true"
      />
    </div>
  );
}
