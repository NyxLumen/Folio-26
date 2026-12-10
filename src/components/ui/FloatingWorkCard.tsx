import type { SelectedWorkCardItem } from '@/data/works/types';
import WorkMedia from './WorkMedia';

interface FloatingWorkCardProps {
  card: SelectedWorkCardItem;
  innerRef: (el: HTMLDivElement | null) => void;
}

export default function FloatingWorkCard({
  card,
  innerRef,
}: FloatingWorkCardProps) {
  const aspectClass = card.cover?.aspectClass ?? card.previewAspectClass;

  return (
    <div
      ref={innerRef}
      className={`w-full ${aspectClass} relative overflow-hidden shadow-[0_24px_60px_rgba(9,9,9,0.24)] will-change-transform`}
    >
      <WorkMedia
        media={card.cover}
        fallbackGradient={card.accentGradient}
        altFallback={card.title}
        gridSize={28}
      />
    </div>
  );
}
