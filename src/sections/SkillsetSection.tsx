import type { RefObject } from 'react';
import TopographicShaderBackground from '@/components/ui/TopographicShaderBackground';

interface SkillsetSectionProps {
  stageRef?: RefObject<HTMLDivElement | null>;
  titleRef?: RefObject<HTMLHeadingElement | null>;
}

export default function SkillsetSection({ stageRef, titleRef }: SkillsetSectionProps) {
  return (
    <div
      id="skillset"
      ref={stageRef}
      data-section="skillset"
      aria-label="Skills"
      className="absolute inset-0 z-[35] w-full h-full bg-transparent text-white pointer-events-none flex items-center justify-center overflow-hidden"
    >
      {/* Black obsidian topographic shader eating the white Other Works shader */}
      <TopographicShaderBackground id="skills-dissolve-bg" variant="obsidian-dissolve" />

      {/* Centered SKILLS heading */}
      <h2
        ref={titleRef}
        className="relative z-10 text-[clamp(3.25rem,11vw,9.5rem)] leading-[0.9] tracking-[-0.035em] uppercase text-white select-none will-change-[clip-path]"
        style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
      >
        SKILLS
      </h2>
    </div>
  );
}
