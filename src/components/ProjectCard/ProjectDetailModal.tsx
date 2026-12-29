import { useEffect, useState } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { DoodleStar } from '../Doodle/Doodles';
import type { ProjectItem } from '../../data/portfolio';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#382e2e]/38 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      {/* Notebook-style sliding overlay */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl bg-[#fffdf8] border-[1.5px] border-[#382e2e]/40 rounded-2xl shadow-[0_20px_48px_rgba(56,46,46,0.18),6px_8px_0_rgba(56,46,46,0.08)] p-5 sm:p-7 anim-pop my-auto -rotate-[0.4deg]"
      >
        <span
          aria-hidden="true"
          className={`${project.tapeClass} w-16 h-3.5 absolute -top-2 left-8 -rotate-2 rounded-[2px]`}
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project notebook"
          className="absolute top-4 right-4 w-8 h-8 inline-flex items-center justify-center bg-[#f5eee2] hover:bg-[#fbe9ee] text-[#382e2e] rounded-lg border border-[#382e2e]/25 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 mb-0.5">
          <span className="font-hand text-[20px] text-[#c96f88] leading-none">
            {project.wallNote} ✦
          </span>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-[#382e2e]">
            {project.title}
          </h3>
          <DoodleStar className="w-4 h-4" color="#f6e7b2" />
        </div>

        {/* Technology rounded pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 text-[11.5px] font-semibold text-[#382e2e] bg-[#f5eee2] border border-[#382e2e]/18 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        <div
          className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-[#382e2e]/18 mb-4"
          style={{ backgroundColor: project.accentBg }}
        >
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-2xl font-bold text-[#382e2e]">{project.title}</span>
            </div>
          )}
        </div>

        <p className="text-[14.5px] text-[#382e2e]/90 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Problem & What I Built */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <div className="bg-[#fcf8f0] border border-[#382e2e]/15 rounded-xl p-3">
            <h4 className="font-hand text-[20px] text-[#6f60ab] leading-none mb-1">
              Problem
            </h4>
            <p className="text-[13px] text-[#5c4e4e] leading-snug">{project.problem}</p>
          </div>
          <div className="bg-[#fcf8f0] border border-[#382e2e]/15 rounded-xl p-3">
            <h4 className="font-hand text-[20px] text-[#4f8058] leading-none mb-1">
              What I built
            </h4>
            <p className="text-[13px] text-[#5c4e4e] leading-snug">{project.built}</p>
          </div>
        </div>

        <div className="bg-[#fcf8f0] border border-[#382e2e]/15 rounded-xl p-3.5 mb-5">
          <h4 className="font-hand text-[21px] text-[#382e2e] leading-none mb-1.5">
            Key features
          </h4>
          <ul className="space-y-1 text-[13px] text-[#5c4e4e]">
            {project.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span aria-hidden="true" className="text-[#c96f88] font-bold">•</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#f5eee2] hover:bg-[#e9dfd0] text-[#382e2e] text-sm font-semibold rounded-xl border border-[#382e2e]/28 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>{project.repoVerified ? 'View Repository' : 'GitHub Profile'}</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#cfe5d2] hover:bg-[#bcddc0] text-[#382e2e] text-sm font-semibold rounded-xl border border-[#382e2e]/25 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
