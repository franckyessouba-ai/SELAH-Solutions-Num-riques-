import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, getProjectBySlug } from '../data/projects';
import { localizeProject } from '../data/enContent';
import { COMPANY } from '../data/company';
import { useLanguage } from '../context/LanguageContext';
import { ProjectMedia } from '../components/ProjectMedia';
import { StructuredData } from '../components/StructuredData';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const { language } = useLanguage();
  const isEn = language === 'en';
  const rawProject = getProjectBySlug(slug);
  const localized = rawProject ? localizeProject(rawProject, language) : null;
  const project = localized?.item;

  usePageMeta({
    title: project
      ? isEn
        ? `${project.name} — Case study | ${COMPANY.fullName}`
        : `${project.name} — Étude de cas | ${COMPANY.fullName}`
      : isEn
        ? `Project not found — ${COMPANY.fullName}`
        : `Projet introuvable — ${COMPANY.fullName}`,
    description: project
      ? `${project.shortDescription} Technologies : ${project.technologies.join(', ')}.`
      : isEn
        ? 'The requested project was not found in our portfolio.'
        : 'Ce projet est introuvable dans le portfolio de SELAH | Solutions Numériques.',
  });

  if (!project || !localized) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-[#030712] px-5 py-24 text-center">
        <div className="max-w-lg">
          <p className="font-mono text-sm tabular-nums text-[#38BDF8]">404</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-[#FFFFFF]">
            {isEn ? 'Case study not found' : 'Étude de cas introuvable'}
          </h1>
          <p className="mt-4 text-sm text-[#A7A7A7]">
            {isEn
              ? 'The requested project does not exist in our public portfolio.'
              : 'Le projet demandé ne figure pas dans notre portfolio public.'}
          </p>
          <Link
            to="/realisations"
            className="mt-8 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#0066FF] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{isEn ? 'Back to projects' : 'Retour aux réalisations'}</span>
          </Link>
        </div>
      </section>
    );
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const previousProject =
    PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': project.schemaType,
    name: project.name,
    description: project.shortDescription,
    url: project.liveUrl,
    creator: {
      '@type': 'Organization',
      name: COMPANY.fullName,
      telephone: COMPANY.phoneE164,
      email: COMPANY.email,
    },
    ...(project.schemaType === 'SoftwareApplication'
      ? {
          operatingSystem: 'Web',
          applicationCategory: project.applicationCategory || 'WebApplication',
        }
      : {}),
  };

  return (
    <>
      <StructuredData id={`project-${project.slug}`} data={jsonLd} />

      <section className="relative overflow-hidden border-b border-[#1E3A8A]/60 bg-gradient-to-br from-[#030712] via-[#06132E] to-[#0A1F44] py-14 lg:py-20">
        <div
          className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-[#0066FF]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
          <nav
            aria-label={isEn ? 'Breadcrumb' : 'Fil d’Ariane'}
            className="text-xs text-[#A7A7A7]"
          >
            <Link to="/" className="transition-colors hover:text-[#38BDF8]">
              {isEn ? 'Home' : 'Accueil'}
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link to="/realisations" className="transition-colors hover:text-[#38BDF8]">
              {isEn ? 'Projects' : 'Réalisations'}
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-[#FFFFFF]">{project.name}</span>
          </nav>

          <div className="mt-8 grid items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A7A7A7]">
                <span className="font-mono tabular-nums text-[#38BDF8]">
                  {project.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{localized.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    project.id === 'maconpro-gabon'
                      ? 'font-medium text-[#38BDF8]'
                      : ''
                  }
                >
                  {localized.statusLabel}
                </span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.6rem)] font-semibold leading-[1.08] text-[#FFFFFF]">
                {project.name}
              </h1>

              {project.id === 'maconpro-gabon' && (
                <div className="mt-5 rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] px-4 py-3 text-sm text-[#FFFFFF]">
                  {isEn
                    ? 'Notice: MaçonPro Gabon is currently in active development and is not yet ready or 100% functional.'
                    : 'Remarque : MaçonPro Gabon est actuellement en cours de développement et n’est pas encore prêt ni fonctionnel à 100 %.'}
                </div>
              )}

              <p className="mt-5 text-base leading-relaxed text-[#FFFFFF]/90 sm:text-lg">
                {project.shortDescription}
              </p>

              <p className="mt-4 text-xs text-[#A7A7A7]">
                {project.nature} · {project.technologies.join(' · ')}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#0066FF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF]"
                >
                  <span>
                    {project.id === 'maconpro-gabon'
                      ? isEn
                        ? 'View preview (in dev)'
                        : 'Voir l’aperçu (en cours)'
                      : isEn
                        ? 'Open live demo'
                        : 'Ouvrir la démonstration'}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to={`/contact?service=${encodeURIComponent(
                    project.category === 'Plateforme web'
                      ? 'Création de site web'
                      : 'Application ou solution numérique'
                  )}`}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#1E3A8A] px-6 py-3 text-sm font-medium text-[#38BDF8] transition-colors hover:border-[#0066FF] hover:text-[#FFFFFF]"
                >
                  {isEn
                    ? 'Similar project? Let’s talk'
                    : 'Projet similaire ? Parlons-en'}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#1E3A8A] bg-[#0A0F1E]">
                <ProjectMedia
                  project={project}
                  priority
                  containerClassName="aspect-[4/3] w-full"
                />
              </div>
              <p className="mt-2.5 text-xs italic text-[#A7A7A7]/70">
                {project.visualNotice}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#1E3A8A]/50 bg-[#060B18] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              <article className="border-b border-[#1E3A8A]/50 pb-10">
                <h2 className="font-display text-2xl font-semibold text-[#38BDF8]">
                  {isEn
                    ? 'Problem / identified need'
                    : 'Problème / besoin identifié'}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#A7A7A7]">
                  {project.problem}
                </p>
              </article>

              <article className="border-b border-[#1E3A8A]/50 pb-10">
                <h2 className="font-display text-2xl font-semibold text-[#38BDF8]">
                  {isEn
                    ? 'Objective & proposed solution'
                    : 'Objectif & solution imaginée'}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#FFFFFF]/90">
                  {project.objective}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#A7A7A7]">
                  {project.solution}
                </p>
              </article>

              <article className="border-b border-[#1E3A8A]/50 pb-10">
                <h2 className="font-display text-2xl font-semibold text-[#38BDF8]">
                  {isEn
                    ? 'Actual features & highlights'
                    : 'Fonctionnalités et points réels'}
                </h2>
                <ul className="mt-5 space-y-3 text-base leading-relaxed text-[#A7A7A7]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#0066FF]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article>
                <h2 className="font-display text-2xl font-semibold text-[#38BDF8]">
                  {isEn
                    ? 'Technical notes & current status'
                    : 'Notes techniques & état actuel'}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#A7A7A7]">
                  {project.technicalNotes}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#FFFFFF]/90">
                  {project.currentResult}
                </p>
              </article>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] p-7">
                <h2 className="text-xs font-semibold tracking-[0.18em] text-[#38BDF8]">
                  {isEn ? 'Project summary' : 'Fiche synthétique'}
                </h2>
                <dl className="mt-6 divide-y divide-[#1E3A8A]/50 text-sm">
                  <div className="py-3.5">
                    <dt className="text-xs text-[#A7A7A7]">
                      {isEn ? 'Category' : 'Catégorie'}
                    </dt>
                    <dd className="mt-1 font-medium text-[#FFFFFF]">
                      {localized.categoryLabel}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#A7A7A7]">
                      {isEn ? 'Current status' : 'Statut actuel'}
                    </dt>
                    <dd
                      className={`mt-1 font-medium ${
                        project.id === 'maconpro-gabon'
                          ? 'text-[#38BDF8]'
                          : 'text-[#FFFFFF]'
                      }`}
                    >
                      {localized.statusLabel}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#A7A7A7]">
                      {isEn ? 'Technologies' : 'Technologies'}
                    </dt>
                    <dd className="mt-1 text-[#FFFFFF]">
                      {project.technologies.join(' · ')}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#A7A7A7]">
                      {isEn ? 'Demo link' : 'Lien de démonstration'}
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 break-all text-[#38BDF8] underline decoration-[#38BDF8]/45 underline-offset-4 transition-colors hover:text-[#FFFFFF]"
                      >
                        <span>{isEn ? 'Open site' : 'Visiter le site'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#0066FF]" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-[#030712] py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Link
            to={`/realisations/${previousProject.slug}`}
            className="group inline-flex items-center gap-3 text-sm text-[#A7A7A7] transition-colors hover:text-[#38BDF8]"
          >
            <ArrowLeft
              className="h-4 w-4 text-[#0066FF] transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>
              <span className="block text-xs text-[#A7A7A7]/70">
                {isEn ? 'Previous project' : 'Projet précédent'}
              </span>
              <span className="font-display text-lg text-[#FFFFFF] group-hover:text-[#38BDF8]">
                {previousProject.name}
              </span>
            </span>
          </Link>

          <Link
            to="/realisations"
            className="text-xs font-semibold tracking-[0.16em] text-[#38BDF8] transition-colors hover:text-[#FFFFFF]"
          >
            {isEn ? 'All projects' : 'Tous les projets'}
          </Link>

          <Link
            to={`/realisations/${nextProject.slug}`}
            className="group inline-flex items-center justify-end gap-3 text-right text-sm text-[#A7A7A7] transition-colors hover:text-[#38BDF8]"
          >
            <span>
              <span className="block text-xs text-[#A7A7A7]/70">
                {isEn ? 'Next project' : 'Projet suivant'}
              </span>
              <span className="font-display text-lg text-[#FFFFFF] group-hover:text-[#38BDF8]">
                {nextProject.name}
              </span>
            </span>
            <ArrowRight
              className="h-4 w-4 text-[#0066FF] transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
