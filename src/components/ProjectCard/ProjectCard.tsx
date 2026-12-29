import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { DoodleStar, PushPin } from '../Doodle/Doodles';
import type { ProjectItem } from '../../data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  pinColor: string;
}

export function ProjectCard({ project, onSelect, pinColor }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className={`group relative bg-[#fffdf8] border border-[#382e2e]/22 rounded-2xl p-3 pb-4 shadow-[0_6px_16px_rgba(56,46,46,0.06),3px_4px_0_rgba(56,46,46,0.06)] transition-all duration-200 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[0_12px_24px_rgba(56,46,46,0.09),4px_6px_0_rgba(56,46,46,0.08)] flex flex-col h-full ${project.tiltClass}`}
    >
      {/* Subtle Pushpin & Washi Tape */}
      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <PushPin color={pinColor} className="w-6 h-6" />
      </div>
      <span
        aria-hidden="true"
        className={`${project.tapeClass} w-12 h-3 absolute -top-1.5 right-5 rotate-6 rounded-[2px] z-10`}
      />

      {/* Tiny Hover Star */}
      <div
        aria-hidden="true"
        className="absolute -right-2 top-7 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 pointer-events-none z-20"
      >
        <DoodleStar className="w-5 h-5" color="#f6e7b2" />
      </div>

      {/* Poster Preview & Details */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="w-full text-left flex flex-col flex-1 focus-visible:outline-offset-4"
        aria-label={`Open details for ${project.title}`}
      >
        <div
          className="relative w-full aspect-[4/3] overflow-hidden border border-[#382e2e]/18 rounded-xl mb-3.5"
          style={{ backgroundColor: project.accentBg }}
        >
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
              <span className="text-xl font-bold text-[#382e2e]">{project.title}</span>
              <span className="text-xs text-[#665858] mt-1">Illustrated preview</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 mb-1 px-1">
          <h3 className="text-[19px] font-bold tracking-tight text-[#382e2e] group-hover:text-[#c96f88] transition-colors">
            {project.title}
          </h3>
          <ArrowUpRight className="w-4 h-4 text-[#857672] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        <p className="text-[13.5px] text-[#5c4e4e] leading-snug px-1 mb-2.5">
          {project.tagline}
        </p>

        <p className="text-[12px] font-medium text-[#7b6c6c] px-1 mt-auto">
          {project.techStack.join(' · ')}
        </p>
      </button>

      {/* Clean Compact Card Actions */}
      <div className="flex items-center gap-2 pt-3 mt-3 px-1 border-t border-dashed border-[#382e2e]/14">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#f5eee2] hover:bg-[#e9dfd0] text-[#382e2e] rounded-lg border border-[#382e2e]/20 transition-colors whitespace-nowrap shrink-0"
        >
          <Github className="w-3.5 h-3.5" />
          <span>GitHub</span>
        </a>
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#fbe9ee] hover:bg-[#f3c8d4] text-[#382e2e] rounded-lg border border-[#382e2e]/18 transition-colors whitespace-nowrap shrink-0"
        >
          <span>Details</span>
        </button>
      </div>
    </article>
  );
}
