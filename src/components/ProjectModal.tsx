import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-[#005BFF]/40 bg-[#151515] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la fiche projet"
          className="sticky top-4 float-right z-10 mr-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#050505]/90 text-[#FFFFFF] transition-colors hover:border-[#00CFFF] hover:text-[#00CFFF]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="clear-both">
          <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#050505]">
            <ProjectMedia project={project} containerClassName="h-full w-full" />
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A7A7A7]">
              <span className="font-mono tabular-nums text-[#00CFFF]">{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.status}</span>
            </div>

            <h2
              id="project-modal-title"
              className="mt-3 font-display text-3xl font-semibold text-[#FFFFFF] sm:text-4xl"
            >
              {project.name}
            </h2>

            <p className="mt-2 text-xs italic text-[#A7A7A7]/75">{project.visualNotice}</p>

            <p className="mt-6 text-base leading-relaxed text-[#FFFFFF]/90">
              {project.shortDescription}
            </p>

            <div className="mt-8 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-[#00CFFF]">Besoin</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7A7A7]">
                  {project.problem}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#00CFFF]">Objectif</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7A7A7]">
                  {project.objective}
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-8">
              <h3 className="text-sm font-semibold text-[#00CFFF]">Points réels</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A7A7A7]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#00CFFF]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <h3 className="text-xs font-medium text-[#A7A7A7]/80">
                Technologies utilisées
              </h3>
              <p className="mt-2 text-sm text-[#FFFFFF]">
                {project.technologies.join(' · ')}
              </p>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#005BFF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF]"
              >
                <span>Ouvrir la démo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to={`/realisations/${project.slug}`}
                onClick={onClose}
                className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#00CFFF]/45 px-6 py-3 text-sm font-medium text-[#00CFFF] transition-colors hover:bg-[#00CFFF]/10"
              >
                Lire l’étude de cas complète
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
