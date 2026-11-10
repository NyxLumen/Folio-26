import { Signature } from '@/components/ui/signature';

interface SignatureLoaderProps {
  onSignatureDone?: () => void;
}

export default function SignatureLoader({ onSignatureDone }: SignatureLoaderProps) {
  return (
    <div className="flex items-center justify-center select-none pointer-events-none">
      {/* 
        Centerpiece: doubled from ~215px to ~430px wide on desktop,
        proportionally scaled on mobile, centered horizontally & vertically
      */}
      <div className="w-[340px] sm:w-[390px] md:w-[430px] max-w-[88vw] flex items-center justify-center overflow-visible">
        <Signature
          text="Aditya Sharma"
          fontUrl="/fonts/Lastoria/LastoriaBoldRegular.otf"
          color="#FFFFFF"
          fontSize={48}
          duration={1.2}
          delay={0.15}
          onComplete={onSignatureDone}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}
