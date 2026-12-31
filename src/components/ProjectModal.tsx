import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { localizeProject } from '../data/enContent';
import { useLanguage } from '../context/LanguageContext';
import { ProjectMedia } from './ProjectMedia';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { language } = useLanguage();
  const isEn = language === 'en';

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

  const { item, categoryLabel, statusLabel } = localizeProject(project, language);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] shadow-[0_0_40px_rgba(0,102,255,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={isEn ? 'Close project details' : 'Fermer la fiche projet'}
          className="sticky top-4 float-right z-10 mr-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#1E3A8A] bg-[#030712]/90 text-[#0066FF] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="clear-both">
          <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#1E3A8A]/70 bg-[#030712]">
            <ProjectMedia project={item} containerClassName="h-full w-full" />
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A7A7A7]">
              <span className="font-mono tabular-nums text-[#38BDF8]">{item.index}</span>
              <span aria-hidden="true">·</span>
              <span>{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  item.id === 'maconpro-gabon' ? 'font-medium text-[#38BDF8]' : ''
                }
              >
                {statusLabel}
              </span>
            </div>

            <h2
              id="project-modal-title"
              className="mt-3 font-display text-3xl font-semibold text-[#FFFFFF] sm:text-4xl"
            >
              {item.name}
            </h2>

            <p className="mt-2 text-xs italic text-[#A7A7A7]/75">{item.visualNotice}</p>

            <p className="mt-6 text-base leading-relaxed text-[#FFFFFF]/90">
              {item.shortDescription}
            </p>

            <div className="mt-8 grid gap-8 border-t border-[#1E3A8A]/55 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-[#38BDF8]">
                  {isEn ? 'Need' : 'Besoin'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7A7A7]">
                  {item.problem}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#38BDF8]">
                  {isEn ? 'Objective' : 'Objectif'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7A7A7]">
                  {item.objective}
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-[#1E3A8A]/55 pt-8">
              <h3 className="text-sm font-semibold text-[#38BDF8]">
                {isEn ? 'Key details' : 'Points réels'}
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A7A7A7]">
                {item.highlights.map((entry) => (
                  <li key={entry} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0066FF]"
                      aria-hidden="true"
                    />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#1E3A8A]/55 pt-6">
              <h3 className="text-xs font-medium text-[#38BDF8]">
                {isEn ? 'Technologies used' : 'Technologies utilisées'}
              </h3>
              <p className="mt-2 text-sm text-[#FFFFFF]">
                {item.technologies.join(' · ')}
              </p>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#0066FF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF]"
              >
                <span>
                  {item.id === 'maconpro-gabon'
                    ? isEn
                      ? 'View preview (in dev)'
                      : 'Voir l’aperçu (en cours)'
                    : isEn
                      ? 'Open demo'
                      : 'Ouvrir la démo'}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to={`/realisations/${item.slug}`}
                onClick={onClose}
                className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#1E3A8A] px-6 py-3 text-sm font-medium text-[#38BDF8] transition-colors hover:border-[#0066FF] hover:bg-[#0066FF]/12"
              >
                {isEn ? 'Read full case study' : 'Lire l’étude de cas complète'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
