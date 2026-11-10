import { Signature } from '@/components/ui/signature';

interface SignatureLoaderProps {
  onSignatureDone?: () => void;
}

export default function SignatureLoader({ onSignatureDone }: SignatureLoaderProps) {
  return (
    <div className="flex items-center justify-center select-none pointer-events-none">
      {/* 
        Subtle centerpiece: approximately 180-220px wide on desktop,
        proportionally scaled on mobile, centered horizontally & vertically
      */}
      <div className="w-[170px] sm:w-[195px] md:w-[215px] flex items-center justify-center overflow-visible">
        <Signature
          text="Aditya Sharma"
          fontUrl="/fonts/Lastoria/LastoriaBoldRegular.otf"
          color="#FFFFFF"
          fontSize={24}
          duration={1.2}
          delay={0.15}
          onComplete={onSignatureDone}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}
