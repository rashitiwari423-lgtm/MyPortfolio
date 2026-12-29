import { useRef, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Braces,
  Code2,
  Database,
  FileSpreadsheet,
  FileText,
  GitBranch,
  Github,
  Layers,
  Layout,
  Palette,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  easeOutCubic,
  lerp,
  segment,
  useScrollProgress,
} from '../../animations/scrollAnimations';
import { RashiCharacter, type RashiPose } from '../../components/Character/RashiCharacter';
import { DoodleStar } from '../../components/Doodle/Doodles';
import { SKILL_CATEGORIES, type SkillCategoryData, type SkillItem } from '../../data/portfolio';
import { playSoftClick } from '../../utils/sound';

interface SkillsSectionProps {
  soundEnabled: boolean;
}

function SkillIcon({ name }: { name: string }) {
  const cls = 'w-3.5 h-3.5 shrink-0 text-[#382e2e]/80';
  switch (name) {
    case 'Java':
    case 'C':
    case 'Python':
    case 'JavaScript':
      return <Braces className={cls} />;
    case 'SQL':
    case 'MySQL':
    case 'MongoDB':
    case 'Supabase':
      return <Database className={cls} />;
    case 'HTML':
    case 'CSS':
    case 'Bootstrap':
    case 'Tailwind CSS':
    case 'React.js':
      return <Layout className={cls} />;
    case 'Node.js':
    case 'Next.js':
    case 'Spring Boot':
    case 'Hibernate':
      return <Server className={cls} />;
    case 'Git':
      return <GitBranch className={cls} />;
    case 'GitHub':
      return <Github className={cls} />;
    case 'Excel':
    case 'Google Sheets':
      return <FileSpreadsheet className={cls} />;
    case 'Tableau':
      return <BarChart3 className={cls} />;
    case 'Canva':
      return <Palette className={cls} />;
    case 'Google Docs':
      return <FileText className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

function CategoryIcon({ id }: { id: SkillCategoryData['id'] }) {
  const cls = 'w-4 h-4 shrink-0 text-[#382e2e]/75';
  switch (id) {
    case 'programming':
      return <Terminal className={cls} />;
    case 'frontend':
      return <Layers className={cls} />;
    case 'backend':
      return <BookOpen className={cls} />;
    case 'databases':
      return <Database className={cls} />;
    case 'tools':
      return <Wrench className={cls} />;
  }
}

function SkillChip({
  skill,
  objectStyle,
  bgColor,
  onSelect,
}: {
  skill: SkillItem;
  objectStyle: SkillCategoryData['objectStyle'];
  bgColor: string;
  onSelect: (skill: SkillItem) => void;
}) {
  const styleClass =
    objectStyle === 'sticky'
      ? 'rounded-[4px] border border-[#382e2e]/25 shadow-[2px_3px_0_rgba(56,46,46,0.08)] hover:-rotate-2'
      : objectStyle === 'books'
        ? 'rounded-r-md rounded-l-[2px] border border-[#382e2e]/30 border-l-[4px] border-l-[#382e2e]/45 shadow-[2px_2px_0_rgba(56,46,46,0.07)]'
        : objectStyle === 'discs'
          ? 'rounded-full border border-[#382e2e]/28 shadow-[0_2px_0_rgba(56,46,46,0.08)]'
          : objectStyle === 'desk'
            ? 'rounded-lg border border-[#382e2e]/20 bg-[#fffdf8]'
            : 'rounded-md border border-[#382e2e]/26 shadow-[1px_2px_0_rgba(56,46,46,0.07)]';

  return (
    <button
      type="button"
      onClick={() => onSelect(skill)}
      title={`${skill.name} — ${skill.category}: ${skill.note}`}
      style={objectStyle === 'desk' ? undefined : { backgroundColor: bgColor }}
      className={`group relative inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12.5px] font-semibold text-[#382e2e] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 ${styleClass}`}
    >
      <SkillIcon name={skill.name} />
      <span className="whitespace-nowrap">{skill.name}</span>
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#382e2e] text-[#fffdf8] text-[10.5px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-30 shadow-sm"
      >
        {skill.category}
      </span>
    </button>
  );
}

/**
 * ROOM 3: Coding Workspace + Scroll-Driven Departure into Project Wall
 * 0.00..0.68: Laptop wakes up, skills reveal progressively as physical objects
 * 0.68..0.80: Rashi stops typing, laptop dims gently
 * 0.80..1.00: Rashi stands up & walks right while the desk drifts into the background
 */
export function SkillsSection({ soundEnabled }: SkillsSectionProps) {
  const trackRef = useRef<HTMLElement>(null);
  const { progress, reducedMotion, isDesktop } = useScrollProgress(trackRef);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [manualCategory, setManualCategory] = useState<SkillCategoryData['id'] | null>(null);

  const animate = !reducedMotion && isDesktop;
  const p = animate ? progress : 0.6;

  // Skill reveal progression
  const visibleCount =
    !animate
      ? 5
      : p < 0.1
        ? 1
        : p < 0.23
          ? 2
          : p < 0.36
            ? 3
            : p < 0.49
              ? 4
              : 5;

  // Departure choreography (fully reversible on scroll up)
  const laptopDim = animate ? segment(p, 0.68, 0.78) : 0;
  const standT = animate ? easeOutCubic(segment(p, 0.74, 0.84)) : 0;
  const walkT = animate ? easeOutCubic(segment(p, 0.8, 0.98)) : 0;
  const deskRecede = animate ? easeOutCubic(segment(p, 0.76, 1.0)) : 0;

  const laptopAwake = !animate || (p >= 0.03 && p < 0.76);
  const rashiPose: RashiPose = !animate
    ? 'typing'
    : p >= 0.82
      ? 'walk'
      : p >= 0.72
        ? 'noticed'
        : 'typing';

  const handleSkillClick = (skill: SkillItem) => {
    playSoftClick(soundEnabled);
    setSelectedSkill(skill);
  };

  return (
    <section
      id="skills"
      ref={trackRef}
      className="relative md:h-[205vh] py-12 md:py-0 px-5 sm:px-8"
    >
      <div className="md:sticky md:top-16 md:min-h-[calc(100vh-4.5rem)] flex flex-col justify-center max-w-6xl mx-auto py-4 overflow-hidden">
        <div
          className="flex flex-col items-center text-center mb-4 will-change-transform"
          style={
            animate
              ? {
                  opacity: lerp(1, 0.4, deskRecede),
                  transform: `translate3d(0, ${-deskRecede * 14}px, 0)`,
                }
              : undefined
          }
        >
          <span className="font-hand text-[22px] text-[#4b7ea6] leading-none mb-1">
            let&apos;s see what&apos;s on my desk ✦
          </span>
          <h2 className="text-3xl sm:text-[40px] font-bold tracking-tight text-[#382e2e] leading-tight">
            Coding workspace
          </h2>
        </div>

        {/* Desk Camera Layer — drifts subtly back as Rashi walks toward Project Wall */}
        <div className="relative">
          <div
            className="relative bg-[#f2e4d1] sketch-border sketch-shadow-lg p-4 sm:p-6 overflow-hidden will-change-transform"
            style={
              animate
                ? {
                    transform: `translate3d(${-deskRecede * 46}px, ${-deskRecede * 10}px, 0) scale(${lerp(1, 0.91, deskRecede)})`,
                    opacity: lerp(1, 0.55, deskRecede),
                  }
                : undefined
            }
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center pb-5 border-b border-dashed border-[#382e2e]/20">
              {/* Left Props: Desk Lamp + Rashi sitting/standing/walking */}
              <div className="hidden lg:flex lg:col-span-3 flex-col items-center justify-end relative pt-4">
                <div className="absolute -top-1 left-3 flex flex-col items-center pointer-events-none">
                  <div
                    className="w-10 h-6 bg-[#f6e7b2] border border-[#382e2e]/65 rounded-t-full -rotate-12 transition-opacity duration-200"
                    style={{
                      opacity: lerp(1, 0.45, laptopDim),
                      boxShadow: `0 10px 24px rgba(246,231,178,${lerp(0.85, 0.15, laptopDim)})`,
                    }}
                  />
                  <div className="w-1.5 h-12 bg-[#382e2e]/75 -mt-1 rotate-12" />
                  <div className="w-8 h-2.5 bg-[#d8ba9a] border border-[#382e2e]/65 rounded-sm" />
                </div>

                {/* Note: Rashi moves smoothly upward & rightward during departure */}
                <div className="w-28 ml-8 relative h-[126px] flex items-end justify-center">
                  {p >= 0.72 && animate && (
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#fffdf8] border border-[#382e2e]/45 rounded-lg px-2 py-0.5 font-hand text-[16px] text-[#382e2e] whitespace-nowrap z-30 shadow-xs">
                      {p >= 0.84 ? 'To the project wall →' : 'Break time!'}
                    </span>
                  )}
                  <div
                    className="w-28 will-change-transform z-20"
                    style={
                      animate
                        ? {
                            transform: `translate3d(${walkT * 210}px, ${-standT * 10}px, 0)`,
                          }
                        : undefined
                    }
                  >
                    <RashiCharacter
                      pose={rashiPose}
                      className="w-full h-auto"
                      title="Rashi coding at her desk"
                    />
                  </div>
                </div>
                <p className="text-[11px] font-medium text-[#665858] -mt-1">
                  {selectedSkill
                    ? `${selectedSkill.name}: ${selectedSkill.note}`
                    : 'Hover or click any skill!'}
                </p>
              </div>

              {/* Center: Interactive Laptop Terminal */}
              <div className="lg:col-span-6 w-full">
                <div className="bg-[#3f3434] p-2 rounded-t-2xl border border-[#382e2e]/80 shadow-sm">
                  <div
                    className={`rounded-lg overflow-hidden border border-[#382e2e]/15 transition-colors duration-300 ${
                      laptopAwake ? 'bg-[#fffdf8]' : 'bg-[#2c2525]'
                    }`}
                    style={animate ? { opacity: lerp(1, 0.55, laptopDim) } : undefined}
                  >
                    <div className="flex items-center justify-between px-3 py-1.5 bg-[#f5eee2] border-b border-[#382e2e]/10">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2 h-2 rounded-full bg-[#e9a3b5]" />
                        <span className="w-2 h-2 rounded-full bg-[#f0d88b]" />
                        <span className="w-2 h-2 rounded-full bg-[#acd3b2]" />
                      </div>
                      <span className="font-mono text-[11px] text-[#665858]">
                        $ rashi.skills
                      </span>
                      <span className="w-6" aria-hidden="true" />
                    </div>

                    <div
                      className={`font-mono text-[12px] sm:text-[12.5px] leading-relaxed p-3.5 transition-colors ${
                        laptopAwake ? 'text-[#382e2e]' : 'text-[#c8bdbd]'
                      }`}
                    >
                      <p className="text-[#6f60ab] font-medium">$ rashi.skills</p>
                      <p className="text-[#665858] text-[11.5px] mb-1.5">
                        {laptopAwake ? '> loading skills...' : '> sleeping — heading to project wall'}
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1">
                        {SKILL_CATEGORIES.map((cat, idx) => {
                          const loaded = idx < visibleCount || manualCategory === cat.id;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => {
                                playSoftClick(soundEnabled);
                                setManualCategory((prev) => (prev === cat.id ? null : cat.id));
                              }}
                              className={`text-left transition-all duration-200 ${
                                loaded
                                  ? 'font-medium opacity-100'
                                  : 'opacity-50'
                              } ${manualCategory === cat.id ? 'underline decoration-[#c96f88] decoration-2' : ''}`}
                            >
                              &gt; {loaded ? cat.terminalText : cat.shortLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-3 w-[104%] -ml-[2%] bg-[#e6dac9] border border-[#382e2e]/70 rounded-b-xl flex justify-center items-center">
                  <span className="w-10 h-0.5 bg-[#382e2e]/25 rounded-full" />
                </div>
              </div>

              {/* Right Props: Coffee Mug + Potted Plant */}
              <div className="hidden lg:flex lg:col-span-3 flex-col items-center justify-center gap-3">
                <div className="flex items-end gap-5">
                  <div className="flex flex-col items-center">
                    <div className="flex gap-1 -mb-1">
                      <span className="w-0.5 h-3 bg-[#857672]/60 rounded-full anim-steam" />
                      <span className="w-0.5 h-2.5 bg-[#857672]/50 rounded-full anim-steam" style={{ animationDelay: '0.7s' }} />
                    </div>
                    <div className="relative w-8 h-8 bg-[#f6e7b2] border border-[#382e2e]/65 rounded-b-xl rounded-t-sm">
                      <span className="absolute -right-2.5 top-1.5 w-3 h-3.5 border border-[#382e2e]/65 rounded-r-full" />
                    </div>
                  </div>
                  <div className="flex flex-col items-center anim-sway">
                    <svg viewBox="0 0 36 32" className="w-9 h-8 -mb-1" fill="none" aria-hidden="true">
                      <path d="M18 26c-8-2-12-9-10-15 6 0 10 5 10 15ZM18 26c8-2 12-9 10-15-6 0-10 5-10 15Z" fill="#b4dbb9" stroke="#382e2e" strokeWidth="1.4" strokeLinejoin="round" />
                      <path d="M18 26c0-10 0-16 0-20" stroke="#382e2e" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                    <div className="w-7 h-6 bg-[#e4b99e] border border-[#382e2e]/65 rounded-b-md" />
                  </div>
                </div>
                <div className="bg-[#fcf4d9] border border-[#382e2e]/25 rounded-md px-3 py-1 rotate-1 shadow-xs">
                  <span className="font-hand text-[19px] text-[#382e2e] leading-none">
                    24 skills &amp; tools
                  </span>
                </div>
              </div>
            </div>

            {selectedSkill && (
              <div className="lg:hidden mt-3 px-3 py-1.5 bg-[#fffdf8] border border-[#382e2e]/18 rounded-lg text-center text-xs font-medium text-[#382e2e]">
                <span className="font-bold">{selectedSkill.name}</span> ({selectedSkill.category}) — {selectedSkill.note}
              </div>
            )}

            {/* Complete 5-Group Physical Desk Objects */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 pt-5">
              {SKILL_CATEGORIES.map((cat, idx) => {
                const revealed = idx < visibleCount || manualCategory === cat.id;
                const gridSpan =
                  cat.id === 'tools' ? 'sm:col-span-2 lg:col-span-12' : 'lg:col-span-3';

                return (
                  <div
                    key={cat.id}
                    className={`${gridSpan} transition-all duration-300 ${
                      revealed ? 'opacity-100 translate-y-0' : 'opacity-40 translate-y-1.5'
                    } ${manualCategory === cat.id ? 'ring-1 ring-[#c96f88] rounded-xl p-1 -m-1 bg-[#fffdf8]/45' : ''}`}
                  >
                    <div className="flex items-center gap-1.5 mb-2">
                      <CategoryIcon id={cat.id} />
                      <h3 className="text-[13px] font-bold text-[#382e2e] tracking-tight">
                        {cat.label}
                      </h3>
                      {revealed && (
                        <DoodleStar className="w-3 h-3 ml-auto opacity-80" color="#f6e7b2" />
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.skills.map((skill) => (
                        <SkillChip
                          key={skill.name}
                          skill={skill}
                          objectStyle={cat.objectStyle}
                          bgColor={cat.color}
                          onSelect={handleSkillClick}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Subtle incoming cue as desk recedes */}
          {animate && deskRecede > 0.35 && (
            <div
              className="hidden md:flex items-center gap-2 absolute bottom-4 right-6 bg-[#fffdf8] border border-[#382e2e]/30 rounded-full px-4 py-1.5 shadow-sm"
              style={{ opacity: segment(deskRecede, 0.35, 0.85) }}
            >
              <span className="font-hand text-[20px] text-[#c96f88] leading-none">
                approaching the project wall →
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
