import type { RefObject } from 'react';
import TopographicShaderBackground from '@/components/ui/TopographicShaderBackground';

interface SkillsetSectionProps {
  stageRef?: RefObject<HTMLDivElement | null>;
}

export default function SkillsetSection({ stageRef }: SkillsetSectionProps) {
  return (
    <div
      id="skillset"
      ref={stageRef}
      data-section="skillset"
      aria-label="Skills"
      className="absolute inset-0 z-[35] w-full h-full bg-transparent text-white pointer-events-none flex items-center justify-center overflow-hidden"
    >
      {/* Black obsidian topographic shader eating the white Other Works shader and carving SKILLS */}
      <TopographicShaderBackground id="skills-dissolve-bg" variant="obsidian-dissolve" />

      <h2 className="sr-only">Skills</h2>
    </div>
  );
}
