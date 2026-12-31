import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS, ProjectItem } from '../data/projects';
import { EN_PROJECT_CATEGORY_LABELS, localizeProject } from '../data/enContent';
import { useLanguage } from '../context/LanguageContext';
import { ProjectMedia } from '../components/ProjectMedia';
import { ProjectModal } from '../components/ProjectModal';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProjectsPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  usePageMeta({
    title: isEn
      ? 'Our projects (6 projects) — SELAH | Solutions Numériques'
      : 'Nos réalisations (6 projets) — SELAH | Solutions Numériques',
    description: isEn
      ? 'Portfolio of 6 projects built by SELAH | Solutions Numériques: MaçonPro Gabon (in development), Quiz Africa, Selah Showdown, Gabon Mots, Destina, and ClientHub.'
      : 'Portfolio des 6 projets développés par SELAH | Solutions Numériques : MaçonPro Gabon (en développement), Quiz Africa, Selah Showdown, Gabon Mots, Destina et ClientHub.',
  });

  const [categoryFilter, setCategoryFilter] =
    useState<(typeof PROJECT_CATEGORIES)[number]>('Tous');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = (
    categoryFilter === 'Tous'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === categoryFilter)
  ).map((project) => ({ raw: project, ...localizeProject(project, language) }));

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#1E3A8A]/60 bg-gradient-to-br from-[#030712] via-[#06132E] to-[#0A1F44] py-16 lg:py-24">
        <div
          className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-[#0066FF]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#38BDF8]">
            {isEn ? 'Portfolio · 6 projects' : 'Portfolio · 6 projets'}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.1] text-[#FFFFFF]">
            {isEn ? 'Our projects' : 'Nos réalisations'}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A7A7A7]">
            {isEn
              ? 'Six web platforms, interactive apps, online games, and SaaS solutions. Visuals shown are conceptual illustrations, not live interface screenshots. MaçonPro Gabon is clearly marked as still in development and not yet 100% functional.'
              : 'Six plateformes web, applications interactives, jeux en ligne et solutions SaaS. Les visuels présentés sont des illustrations conceptuelles et non des captures d’écran des interfaces. Chaque fiche distingue clairement l’état réel d’avancement, notamment MaçonPro Gabon qui n’est pas encore fonctionnel à 100 %.'}
          </p>

          <div
            role="tablist"
            aria-label={isEn ? 'Filter projects' : 'Filtrer les réalisations'}
            className="mt-10 inline-flex flex-wrap gap-1.5 rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] p-1"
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
                      ? 'bg-[#0066FF] text-[#FFFFFF]'
                      : 'text-[#A7A7A7] hover:text-[#FFFFFF]'
                  }`}
                >
                  {isEn ? EN_PROJECT_CATEGORY_LABELS[category] : category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#060B18] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] space-y-12 px-5 sm:px-8 lg:space-y-16">
          {visibleProjects.map(({ raw, item, categoryLabel, statusLabel }, idx) => (
            <article
              key={item.id}
              className="group selah-card-interactive grid overflow-hidden rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] hover:border-[#0066FF] lg:grid-cols-12"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <ProjectMedia
                  project={item}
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
                    <span className="font-mono tabular-nums text-[#38BDF8]">
                      {item.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        item.id === 'maconpro-gabon'
                          ? 'font-medium text-[#38BDF8]'
                          : ''
                      }
                    >
                      {statusLabel}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-3xl font-semibold text-[#FFFFFF] sm:text-[2.15rem]">
                    <Link
                      to={`/realisations/${item.slug}`}
                      className="transition-colors hover:text-[#38BDF8]"
                    >
                      {item.name}
                    </Link>
                  </h2>

                  <p className="mt-2 text-xs italic text-[#A7A7A7]/70">
                    {item.visualNotice}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#FFFFFF]/90 sm:text-base">
                    {item.shortDescription}
                  </p>

                  <div className="mt-6 grid gap-5 border-t border-[#1E3A8A]/55 pt-5 sm:grid-cols-2">
                    <div>
                      <h3 className="text-xs font-semibold text-[#38BDF8]">
                        {isEn ? 'Objective' : 'Objectif'}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A7A7A7] sm:text-sm">
                        {item.objective}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-[#38BDF8]">
                        {isEn ? 'Technologies' : 'Technologies'}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#FFFFFF]/90 sm:text-sm">
                        {item.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3.5 border-t border-[#1E3A8A]/55 pt-6">
                  <Link
                    to={`/realisations/${item.slug}`}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#0066FF] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF]"
                  >
                    {isEn ? 'Read case study' : 'Lire l’étude de cas'}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(raw)}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-sm border border-[#1E3A8A] px-4 py-2.5 text-sm font-medium text-[#38BDF8] transition-colors hover:border-[#0066FF] hover:text-[#FFFFFF]"
                  >
                    {isEn ? 'Quick view' : 'Aperçu rapide'}
                  </button>
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex min-h-[46px] items-center gap-1.5 text-sm font-medium text-[#38BDF8] transition-colors hover:text-[#FFFFFF]"
                  >
                    <span>
                      {item.id === 'maconpro-gabon'
                        ? isEn
                          ? 'Preview'
                          : 'Aperçu'
                        : isEn
                          ? 'Demo'
                          : 'Démo'}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#1E3A8A]/50 bg-[#030712] py-16 lg:py-24">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#38BDF8] sm:text-3xl">
              {isEn
                ? 'Want to launch a website or web application?'
                : 'Vous souhaitez lancer un projet web ou une application ?'}
            </h2>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              {isEn
                ? 'Share your idea with us to discuss a first proposal.'
                : 'Présentez-nous votre idée pour étudier ensemble une première proposition.'}
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#0066FF] px-7 py-3 text-sm font-semibold text-[#FFFFFF] whitespace-nowrap transition-colors hover:bg-[#1A75FF]"
          >
            <span>{isEn ? 'Request a quote' : 'Demander un devis'}</span>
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
