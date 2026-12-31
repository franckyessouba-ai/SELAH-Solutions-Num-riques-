import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS, ProjectItem } from '../data/projects';
import { ProjectMedia } from '../components/ProjectMedia';
import { ProjectModal } from '../components/ProjectModal';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProjectsPage() {
  usePageMeta({
    title: 'Nos réalisations (6 projets) — SELAH | Solutions Numériques',
    description:
      'Portfolio des 6 projets développés par SELAH | Solutions Numériques : MaçonPro Gabon, Quiz Africa, Selah Showdown, Gabon Mots, Destina et ClientHub.',
  });

  const [categoryFilter, setCategoryFilter] =
    useState<(typeof PROJECT_CATEGORIES)[number]>('Tous');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    categoryFilter === 'Tous'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === categoryFilter);

  return (
    <>
      <section className="border-b border-white/10 bg-[#050505] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#00CFFF]">
            Portfolio · 6 projets
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.1] text-[#FFFFFF]">
            Nos réalisations
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A7A7A7]">
            Six plateformes web, applications interactives, jeux en ligne et solutions
            SaaS développés et mis en ligne. Les visuels présentés sont des
            illustrations conceptuelles et non des captures d’écran des interfaces.
            Chaque fiche distingue clairement les projets en ligne et les solutions en
            évolution.
          </p>

          <div
            role="tablist"
            aria-label="Filtrer les réalisations"
            className="mt-10 inline-flex flex-wrap gap-1.5 rounded-sm bg-[#151515] p-1"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = categoryFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategoryFilter(category)}
                  className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#005BFF] text-[#FFFFFF]'
                      : 'text-[#A7A7A7] hover:text-[#FFFFFF]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0C0C0C] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] space-y-12 px-5 sm:px-8 lg:space-y-16">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              className="group selah-card-interactive grid overflow-hidden rounded-sm border border-white/10 bg-[#151515] hover:border-[#005BFF]/65 lg:grid-cols-12"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <ProjectMedia
                  project={project}
                  containerClassName="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[380px]"
                />
              </div>

              <div
                className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 ${
                  idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A7A7A7]">
                    <span className="font-mono tabular-nums text-[#00CFFF]">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.status}</span>
                  </div>

                  <h2 className="mt-3 font-display text-3xl font-semibold text-[#FFFFFF] sm:text-[2.15rem]">
                    <Link
                      to={`/realisations/${project.slug}`}
                      className="transition-colors hover:text-[#00CFFF]"
                    >
                      {project.name}
                    </Link>
                  </h2>

                  <p className="mt-2 text-xs italic text-[#A7A7A7]/70">
                    {project.visualNotice}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#FFFFFF]/90 sm:text-base">
                    {project.shortDescription}
                  </p>

                  <div className="mt-6 grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
                    <div>
                      <h3 className="text-xs font-semibold text-[#00CFFF]">Objectif</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A7A7A7] sm:text-sm">
                        {project.objective}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-[#00CFFF]">
                        Technologies
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#FFFFFF]/90 sm:text-sm">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3.5 border-t border-white/10 pt-6">
                  <Link
                    to={`/realisations/${project.slug}`}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#005BFF] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF]"
                  >
                    Lire l’étude de cas
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-sm border border-white/20 px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#00CFFF] hover:text-[#00CFFF]"
                  >
                    Aperçu rapide
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex min-h-[46px] items-center gap-1.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:text-[#00CFFF]"
                  >
                    <span>Démo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#050505] py-16 lg:py-24">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#FFFFFF] sm:text-3xl">
              Vous souhaitez lancer un projet web ou une application ?
            </h2>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              Présentez-nous votre idée pour étudier ensemble une première proposition.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#005BFF] px-7 py-3 text-sm font-semibold text-[#FFFFFF] whitespace-nowrap transition-colors hover:bg-[#1A6EFF]"
          >
            <span>Demander un devis</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
