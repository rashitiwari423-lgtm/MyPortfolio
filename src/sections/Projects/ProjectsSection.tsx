import { useRef, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import {
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  focusWeight,
  lerp,
  segment,
  useScrollProgress,
} from '../../animations/scrollAnimations';
import { RashiCharacter } from '../../components/Character/RashiCharacter';
import { DoodleStar, PushPin } from '../../components/Doodle/Doodles';
import { ProjectDetailModal } from '../../components/ProjectCard/ProjectDetailModal';
import { PROJECTS, type ProjectItem } from '../../data/portfolio';
import { playSoftClick } from '../../utils/sound';

interface ProjectsSectionProps {
  soundEnabled: boolean;
}

const PIN_COLORS = ['#c96f88', '#6f60ab', '#4b7ea6', '#b0882e', '#4f8058', '#c96f88'];

function WallPoster({
  project,
  pinColor,
  focus,
  onSelect,
  index,
  animate,
}: {
  project: ProjectItem;
  pinColor: string;
  focus: number;
  onSelect: (p: ProjectItem) => void;
  index: number;
  animate: boolean;
}) {
  const [imgError, setImgError] = useState(false);

  const scale = animate ? lerp(0.9, 1.03, focus) : 1;
  const opacity = animate ? lerp(0.62, 1, focus) : 1;
  const liftY = animate ? lerp(18, -6, focus) : 0;
  const pinTilt = animate ? (focus - 0.5) * 14 : 0;

  return (
    <article
      style={
        animate
          ? {
              transform: `translate3d(0, ${liftY}px, 0) scale(${scale})`,
              opacity,
            }
          : undefined
      }
      className={`group relative bg-[#fffdf8] border border-[#382e2e]/26 rounded-2xl p-3 pb-4 shadow-[0_10px_24px_rgba(56,46,46,0.08),4px_5px_0_rgba(56,46,46,0.07)] transition-shadow duration-200 hover:shadow-[0_16px_30px_rgba(56,46,46,0.12),5px_7px_0_rgba(56,46,46,0.09)] flex flex-col shrink-0 w-full md:w-[330px] lg:w-[356px] will-change-transform ${project.tiltClass}`}
    >
      {/* Animated Pushpin & Washi Tape */}
      <div
        className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none will-change-transform"
        style={animate ? { transform: `translateX(-50%) rotate(${pinTilt}deg)` } : undefined}
      >
        <PushPin color={pinColor} className="w-6 h-6" />
      </div>
      <span
        aria-hidden="true"
        className={`${project.tapeClass} w-12 h-3 absolute -top-1.5 right-5 rotate-6 rounded-[2px] z-10`}
      />

      {/* Tiny Handwritten Annotation above alternating cards */}
      <span
        aria-hidden="true"
        className="hidden md:inline-block font-hand text-[19px] text-[#6f60ab] absolute -top-8 left-4 whitespace-nowrap opacity-90"
      >
        {String(index + 1).padStart(2, '0')}. {project.wallNote}
      </span>

      <button
        type="button"
        onClick={() => onSelect(project)}
        className="w-full text-left flex flex-col flex-1 focus-visible:outline-offset-4"
        aria-label={`Open ${project.title} project notebook`}
      >
        <div
          className="relative w-full aspect-[4/3] overflow-hidden border border-[#382e2e]/18 rounded-xl mb-3"
          style={{ backgroundColor: project.accentBg }}
        >
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
              <span className="text-xl font-bold text-[#382e2e]">{project.title}</span>
              <span className="text-xs text-[#665858] mt-1">Illustrated preview</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 mb-1 px-0.5">
          <h3 className="text-[18.5px] font-bold tracking-tight text-[#382e2e] group-hover:text-[#c96f88] transition-colors">
            {project.title}
          </h3>
          <ArrowUpRight className="w-4 h-4 text-[#857672] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        <p className="text-[13px] text-[#5c4e4e] leading-snug px-0.5 mb-2.5">
          {project.tagline}
        </p>

        {/* Clean rounded tech pills */}
        <div className="flex flex-wrap gap-1 px-0.5 mt-auto">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-[11px] font-semibold text-[#382e2e]/85 bg-[#f5eee2] border border-[#382e2e]/14 rounded-full whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
        </div>
      </button>

      <div className="flex items-center gap-2 pt-2.5 mt-3 px-0.5 border-t border-dashed border-[#382e2e]/14">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#f5eee2] hover:bg-[#e9dfd0] text-[#382e2e] rounded-lg border border-[#382e2e]/20 transition-colors whitespace-nowrap shrink-0"
        >
          <Github className="w-3.5 h-3.5" />
          <span>{project.repoVerified ? 'Repo' : 'GitHub'}</span>
        </a>
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#fbe9ee] hover:bg-[#f3c8d4] text-[#382e2e] rounded-lg border border-[#382e2e]/18 transition-colors whitespace-nowrap shrink-0"
        >
          <span>Open notebook</span>
        </button>
      </div>
    </article>
  );
}

/**
 * ROOM 4: Cinematic Scroll-Driven Project Wall
 * SCROLL = PLAY (fully reversible when scrolling up).
 * Desktop pins the gallery wall and smoothly pans the camera from Zingo -> Hum Kisan ->
 * Wheelora -> CyberShield -> WonderPuff -> News Aggregator while Rashi walks along below.
 * Mobile gracefully displays a crisp vertical scrapbook wall.
 */
export function ProjectsSection({ soundEnabled }: ProjectsSectionProps) {
  const trackRef = useRef<HTMLElement>(null);
  const { progress, reducedMotion, isDesktop } = useScrollProgress(trackRef);
  const [filter, setFilter] = useState<'all' | 'web' | 'special'>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const animate = !reducedMotion && isDesktop;
  const p = animate ? progress : 0;

  // Camera zoom-in at entry -> horizontal pan across wall -> gentle zoom-out exit
  const enterT = easeOutCubic(segment(p, 0, 0.12));
  const panT = easeInOutCubic(segment(p, 0.08, 0.88));
  const exitT = easeOutCubic(segment(p, 0.88, 1));

  // Total horizontal pan percentage scales neatly with number of visible cards
  const maxPanVw = Math.max(0, (filtered.length - 2.3) * 26);
  const cameraScale = lerp(0.93, 1, enterT) * lerp(1, 0.95, exitT);
  const wallBgShift = -panT * 120;
  const fgShift = -panT * 165;

  // Character walks steadily left -> right across the wall floor
  const rashiX = lerp(4, 78, clamp01(segment(p, 0.02, 0.96)));
  const rashiPose = p > 0.04 && p < 0.92 ? 'walk' : p >= 0.92 ? 'noticed' : 'wave';

  // Active centered project index for subtle filmstrip indicator
  const activeIdx = Math.min(
    filtered.length - 1,
    Math.max(0, Math.round(panT * (filtered.length - 1))),
  );

  const handleSelectProject = (project: ProjectItem) => {
    playSoftClick(soundEnabled);
    setSelectedProject(project);
  };

  return (
    <section
      id="projects"
      ref={trackRef}
      className="relative md:h-[260vh] py-12 md:py-0 px-4 sm:px-6"
    >
      <div className="md:sticky md:top-16 md:h-[calc(100vh-4.5rem)] flex flex-col justify-center overflow-hidden">
        <div className="max-w-7xl w-full mx-auto flex flex-col gap-3">
          {/* Header Row with compact filters */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-2">
            <div>
              <span className="font-hand text-[22px] text-[#c96f88] leading-none block">
                here are a few things I made ✦
              </span>
              <h2 className="text-3xl sm:text-[38px] font-bold tracking-tight text-[#382e2e] leading-tight">
                Project wall
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-[#f5eee2] border border-[#382e2e]/18 rounded-full self-start sm:self-auto">
              {[
                { key: 'all' as const, label: 'All' },
                { key: 'web' as const, label: 'Web Platforms' },
                { key: 'special' as const, label: 'Security & EdTech' },
              ].map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      playSoftClick(soundEnabled);
                      setFilter(tab.key);
                    }}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#fffdf8] text-[#382e2e] shadow-xs border border-[#382e2e]/18'
                        : 'text-[#665858] hover:text-[#382e2e]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Illustrated Layered Parallax Wall Stage */}
          <div
            className="relative bg-[#f4e8d5] sketch-border sketch-shadow-lg overflow-hidden py-7 md:py-10 px-4 sm:px-6 will-change-transform"
            style={animate ? { transform: `scale(${cameraScale})` } : undefined}
          >
            {/* BACKGROUND LAYER: Fairy string lights moving slower */}
            <svg
              viewBox="0 0 1400 44"
              className="hidden md:block absolute top-3 left-0 w-[140%] h-9 pointer-events-none will-change-transform"
              style={animate ? { transform: `translate3d(${wallBgShift}px, 0, 0)` } : undefined}
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M0 10 Q180 36 360 14 T720 12 T1080 18 T1400 10"
                stroke="#382e2e"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.32"
              />
              {[130, 320, 520, 740, 960, 1180].map((cx, i) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy={i % 2 === 0 ? 22 : 14}
                  r="4.5"
                  fill={['#f6e7b2', '#f3c8d4', '#c8e0f1', '#dad2f0'][i % 4]}
                  stroke="#382e2e"
                  strokeWidth="1.1"
                />
              ))}
            </svg>

            {/* FOREGROUND PARALLAX DOODLES */}
            <div
              aria-hidden="true"
              className="hidden md:flex items-center gap-48 absolute bottom-14 left-24 pointer-events-none opacity-65 will-change-transform z-10"
              style={animate ? { transform: `translate3d(${fgShift}px, 0, 0)` } : undefined}
            >
              <DoodleStar className="w-5 h-5" color="#f6e7b2" />
              <span className="font-hand text-[20px] text-[#857672] whitespace-nowrap">
                pin &amp; tape archive
              </span>
              <DoodleStar className="w-4 h-4" color="#f3c8d4" />
            </div>

            {/* MIDGROUND LAYER: Horizontal camera pan on desktop, vertical stack on mobile */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-nowrap gap-6 md:gap-8 md:px-[6vw] md:pt-5 md:pb-8 will-change-transform"
              style={
                animate
                  ? {
                      transform: `translate3d(${-panT * maxPanVw}vw, 0, 0)`,
                    }
                  : undefined
              }
            >
              {filtered.map((project, idx) => {
                const center =
                  filtered.length <= 1 ? 0.5 : idx / (filtered.length - 1);
                const focus = animate
                  ? focusWeight(panT, center, 0.34)
                  : 1;
                return (
                  <WallPoster
                    key={project.id}
                    project={project}
                    pinColor={PIN_COLORS[idx % PIN_COLORS.length]}
                    focus={focus}
                    onSelect={handleSelectProject}
                    index={idx}
                    animate={animate}
                  />
                );
              })}
            </div>

            {/* CHARACTER WALKING ALONG THE GALLERY FLOOR (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute bottom-0 inset-x-0 h-5 bg-[#dfcab0] border-t border-[#382e2e]/30 pointer-events-none"
            />
            {animate && (
              <div
                className="hidden md:block absolute bottom-1 w-16 z-20 pointer-events-none will-change-transform"
                style={{ left: `${rashiX}%` }}
              >
                <RashiCharacter pose={rashiPose} className="w-full h-auto" />
              </div>
            )}
          </div>

          {/* Subtle Scroll Filmstrip Indicator (desktop) */}
          {animate && (
            <div className="hidden md:flex items-center justify-between px-2 text-xs text-[#665858]">
              <span className="font-hand text-[19px] text-[#665858]">
                {filtered[activeIdx] ? `Viewing: ${filtered[activeIdx].title}` : ''}
              </span>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {filtered.map((proj, idx) => (
                  <span
                    key={proj.id}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      idx === activeIdx ? 'w-6 bg-[#c96f88]' : 'w-1.5 bg-[#382e2e]/20'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11.5px] font-medium">
                {p < 0.9 ? 'Scroll to glide across the wall →' : 'Heading to the trophy shelf →'}
              </span>
            </div>
          )}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
