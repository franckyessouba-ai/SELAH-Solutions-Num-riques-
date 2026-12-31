import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, getProjectBySlug } from '../data/projects';
import { COMPANY } from '../data/company';
import { ProjectMedia } from '../components/ProjectMedia';
import { StructuredData } from '../components/StructuredData';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const project = getProjectBySlug(slug);

  usePageMeta({
    title: project
      ? `${project.name} — Étude de cas | ${COMPANY.fullName}`
      : `Projet introuvable — ${COMPANY.fullName}`,
    description: project
      ? `${project.shortDescription} Technologies : ${project.technologies.join(', ')}.`
      : 'Ce projet est introuvable dans le portfolio de SELAH | Solutions Numériques.',
  });

  if (!project) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-[#050505] px-5 py-24 text-center">
        <div className="max-w-lg">
          <p className="font-mono text-sm tabular-nums text-[#00CFFF]">404</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-[#FFFFFF]">
            Étude de cas introuvable
          </h1>
          <p className="mt-4 text-sm text-[#A7A7A7]">
            Le projet demandé ne figure pas dans notre portfolio public.
          </p>
          <Link
            to="/realisations"
            className="mt-8 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#005BFF] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Retour aux réalisations</span>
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

      <section className="border-b border-white/10 bg-[#050505] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <nav aria-label="Fil d’Ariane" className="text-xs text-[#A7A7A7]">
            <Link to="/" className="transition-colors hover:text-[#00CFFF]">
              Accueil
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link to="/realisations" className="transition-colors hover:text-[#00CFFF]">
              Réalisations
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-[#FFFFFF]">{project.name}</span>
          </nav>

          <div className="mt-8 grid items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A7A7A7]">
                <span className="font-mono tabular-nums text-[#00CFFF]">
                  {project.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.status}</span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.6rem)] font-semibold leading-[1.08] text-[#FFFFFF]">
                {project.name}
              </h1>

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
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#005BFF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF]"
                >
                  <span>Ouvrir la démonstration</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to={`/contact?service=${encodeURIComponent(
                    project.category === 'Plateforme web'
                      ? 'Création de site web'
                      : 'Application ou solution numérique'
                  )}`}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-white/20 px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#00CFFF] hover:text-[#00CFFF]"
                >
                  Projet similaire ? Parlons-en
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-white/10 bg-[#151515]">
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

      <section className="border-b border-white/10 bg-[#0C0C0C] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              <article className="border-b border-white/10 pb-10">
                <h2 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                  Problème / besoin identifié
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#A7A7A7]">
                  {project.problem}
                </p>
              </article>

              <article className="border-b border-white/10 pb-10">
                <h2 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                  Objectif &amp; solution imaginée
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#FFFFFF]/90">
                  {project.objective}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#A7A7A7]">
                  {project.solution}
                </p>
              </article>

              <article className="border-b border-white/10 pb-10">
                <h2 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                  Fonctionnalités et points réels
                </h2>
                <ul className="mt-5 space-y-3 text-base leading-relaxed text-[#A7A7A7]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#00CFFF]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article>
                <h2 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                  Notes techniques &amp; état actuel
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
              <div className="sticky top-24 rounded-sm border border-white/10 bg-[#151515] p-7">
                <h2 className="text-xs font-semibold tracking-[0.18em] text-[#00CFFF]">
                  Fiche synthétique
                </h2>
                <dl className="mt-6 divide-y divide-white/10 text-sm">
                  <div className="py-3.5">
                    <dt className="text-xs text-[#A7A7A7]">Catégorie</dt>
                    <dd className="mt-1 font-medium text-[#FFFFFF]">
                      {project.category}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#A7A7A7]">Statut actuel</dt>
                    <dd className="mt-1 font-medium text-[#FFFFFF]">
                      {project.status}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#A7A7A7]">Technologies</dt>
                    <dd className="mt-1 text-[#FFFFFF]">
                      {project.technologies.join(' · ')}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#A7A7A7]">Lien de démonstration</dt>
                    <dd className="mt-1">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 break-all text-[#00CFFF] underline decoration-[#00CFFF]/40 underline-offset-4 transition-colors hover:text-[#FFFFFF]"
                      >
                        <span>Visiter le site</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-[#050505] py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Link
            to={`/realisations/${previousProject.slug}`}
            className="group inline-flex items-center gap-3 text-sm text-[#A7A7A7] transition-colors hover:text-[#00CFFF]"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>
              <span className="block text-xs text-[#A7A7A7]/70">Projet précédent</span>
              <span className="font-display text-lg text-[#FFFFFF] group-hover:text-[#00CFFF]">
                {previousProject.name}
              </span>
            </span>
          </Link>

          <Link
            to="/realisations"
            className="text-xs font-semibold tracking-[0.16em] text-[#00CFFF] transition-colors hover:text-[#FFFFFF]"
          >
            Tous les projets
          </Link>

          <Link
            to={`/realisations/${nextProject.slug}`}
            className="group inline-flex items-center justify-end gap-3 text-right text-sm text-[#A7A7A7] transition-colors hover:text-[#00CFFF]"
          >
            <span>
              <span className="block text-xs text-[#A7A7A7]/70">Projet suivant</span>
              <span className="font-display text-lg text-[#FFFFFF] group-hover:text-[#00CFFF]">
                {nextProject.name}
              </span>
            </span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
