import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail, MessageSquare } from 'lucide-react';
import { COMPANY, WHY_SELAH, buildWhatsAppUrl } from '../data/company';
import { SERVICE_CATEGORIES } from '../data/services';
import { PROJECTS, ProjectItem } from '../data/projects';
import { FAQ_ITEMS } from '../data/faq';
import { ProjectMedia } from '../components/ProjectMedia';
import { ProjectModal } from '../components/ProjectModal';
import { FaqAccordion } from '../components/FaqAccordion';
import { StructuredData } from '../components/StructuredData';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta({
    title: 'SELAH | Solutions Numériques — Agence numérique à Libreville, Gabon',
    description:
      'Agence numérique à Libreville (Gabon) : création de sites web, applications web, identité visuelle et communication digitale pour entrepreneurs, commerces et PME.',
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const whatsappUrl =
    buildWhatsAppUrl(COMPANY.defaultWhatsAppGreeting) || COMPANY.whatsappUrl;

  const featuredProject = PROJECTS[0];
  const coreGridProjects = PROJECTS.slice(1, 4);
  const evolvingProjects = PROJECTS.slice(4);
  const homeFaqPreview = FAQ_ITEMS.slice(0, 5);

  const faqPreviewSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqPreview.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <StructuredData id="home-faq" data={faqPreviewSchema} />

      {/* SECTION HERO */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#050505]">
        <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:py-20">
          <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-6 lg:pr-6">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#00CFFF]">
                {COMPANY.fullName.toUpperCase()}
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.35rem,4.4vw,3.9rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-[#FFFFFF]">
                {COMPANY.heroTitle}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#A7A7A7] sm:text-lg">
                {COMPANY.heroDescription}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <Link
                  to="/services"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#005BFF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] whitespace-nowrap transition-colors hover:bg-[#1A6EFF]"
                >
                  <span>Découvrir nos services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-white/20 px-6 py-3 text-sm font-medium text-[#FFFFFF] whitespace-nowrap transition-colors hover:border-[#00CFFF] hover:text-[#00CFFF]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Discuter sur WhatsApp</span>
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/10 pt-5 text-xs text-[#A7A7A7]">
                <span>{COMPANY.slogan}</span>
                <span className="text-[#00CFFF]" aria-hidden="true">·</span>
                <span>{COMPANY.city}, {COMPANY.country}</span>
                <span className="text-[#00CFFF]" aria-hidden="true">·</span>
                <a
                  href={`tel:${COMPANY.phoneE164}`}
                  className="font-mono tabular-nums text-[#FFFFFF] transition-colors hover:text-[#00CFFF]"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Panneau visuel de marque centré sur le logo officiel */}
            <div className="lg:col-span-6">
              <div className="relative flex h-full min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-sm border border-white/12 bg-[#050505] p-8 sm:p-12 lg:min-h-[460px]">
                {/* Grille architecturale ultra-discrète */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                  }}
                  aria-hidden="true"
                />
                {/* Halo bleu électrique discret derrière le logo */}
                <div
                  className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#005BFF]/18 blur-3xl sm:h-80 sm:w-80"
                  aria-hidden="true"
                />

                <img
                  src={COMPANY.logoUrl}
                  alt={COMPANY.fullName}
                  className="relative z-10 w-full max-w-[440px] object-contain"
                  style={{ mixBlendMode: 'lighten' }}
                />

                <p className="relative z-10 mt-6 text-center text-xs font-medium tracking-[0.26em] text-[#A7A7A7]">
                  SOLUTIONS NUMÉRIQUES · LIBREVILLE
                </p>

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#005BFF] via-[#00CFFF] to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION SERVICES */}
      <section className="border-b border-white/10 bg-[#0C0C0C] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00CFFF]">
                Domaines d’intervention
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-tight text-[#FFFFFF]">
                Des services pensés pour bâtir une présence solide.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#00CFFF] underline decoration-[#00CFFF]/40 underline-offset-4 transition-colors hover:text-[#FFFFFF]"
            >
              <span>Voir le détail et les tarifs indicatifs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {SERVICE_CATEGORIES.map((service) => (
              <Link
                key={service.id}
                to={`/services#${service.id}`}
                className="group grid gap-4 py-8 transition-colors hover:bg-[#151515]/70 md:grid-cols-12 md:items-center md:gap-8 md:px-4"
              >
                <div className="flex items-baseline gap-5 md:col-span-5">
                  <span className="font-mono text-sm tabular-nums text-[#00CFFF]">
                    {service.index}
                  </span>
                  <h3 className="font-display text-2xl font-medium text-[#FFFFFF] transition-colors group-hover:text-[#00CFFF] sm:text-[1.7rem]">
                    {service.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#A7A7A7] sm:text-[0.95rem] md:col-span-6">
                  {service.summary}
                </p>

                <div className="flex items-center md:col-span-1 md:justify-end">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[#FFFFFF]/80 transition-colors group-hover:text-[#00CFFF]">
                    <span className="md:hidden">Découvrir</span>
                    <ArrowRight
                      className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION RÉALISATIONS (6 projets) */}
      <section className="border-b border-white/10 bg-[#050505] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00CFFF]">
                Portfolio · 6 projets
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-tight text-[#FFFFFF]">
                Réalisations &amp; études de cas
              </h2>
            </div>
            <Link
              to="/realisations"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#FFFFFF] underline decoration-[#005BFF] underline-offset-4 transition-colors hover:text-[#00CFFF]"
            >
              <span>Explorer tout le portfolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 01 : Projet vedette MaçonPro Gabon */}
          <article className="group selah-card-interactive grid overflow-hidden rounded-sm border border-white/10 bg-[#151515] hover:border-[#005BFF]/65 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ProjectMedia
                project={featuredProject}
                containerClassName="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[380px]"
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A7A7A7]">
                  <span className="font-mono tabular-nums text-[#00CFFF]">
                    {featuredProject.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredProject.status}</span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-semibold text-[#FFFFFF]">
                  {featuredProject.name}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#A7A7A7] sm:text-base">
                  {featuredProject.shortDescription}
                </p>

                <p className="mt-5 text-xs text-[#A7A7A7]/85">
                  {featuredProject.technologies.join(' · ')}
                </p>

                <p className="mt-2 text-xs italic text-[#A7A7A7]/65">
                  {featuredProject.visualNotice}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                <Link
                  to={`/realisations/${featuredProject.slug}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#005BFF] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF]"
                >
                  Étude de cas
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedProject(featuredProject)}
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#FFFFFF] transition-colors hover:text-[#00CFFF]"
                >
                  Aperçu rapide
                </button>
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ouvrir ${featuredProject.name}`}
                  className="ml-auto inline-flex h-10 w-10 items-center justify-center text-[#A7A7A7] transition-colors hover:text-[#00CFFF]"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* 02-04 : Grille 3 colonnes */}
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {coreGridProjects.map((project) => (
              <article
                key={project.id}
                className="group selah-card-interactive flex flex-col overflow-hidden rounded-sm border border-white/10 bg-[#151515] hover:border-[#005BFF]/65"
              >
                <ProjectMedia
                  project={project}
                  containerClassName="aspect-[4/3] w-full border-b border-white/10"
                />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-[#A7A7A7]">
                    <span className="font-mono tabular-nums text-[#00CFFF]">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF]">
                    {project.name}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A7A7A7]">
                    {project.shortDescription}
                  </p>

                  <p className="mt-4 text-xs text-[#A7A7A7]/85">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <Link
                      to={`/realisations/${project.slug}`}
                      className="text-sm font-medium text-[#00CFFF] transition-colors hover:text-[#FFFFFF]"
                    >
                      Découvrir le projet
                    </Link>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ouvrir ${project.name} dans un nouvel onglet`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#A7A7A7] transition-colors hover:text-[#00CFFF]"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* 05-06 : Destina & ClientHub */}
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {evolvingProjects.map((project) => (
              <article
                key={project.id}
                className="group selah-card-interactive grid overflow-hidden rounded-sm border border-white/10 bg-[#151515] hover:border-[#005BFF]/65 sm:grid-cols-12"
              >
                <div className="sm:col-span-5">
                  <ProjectMedia
                    project={project}
                    containerClassName="aspect-[4/3] w-full sm:aspect-auto sm:h-full"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A7A7A7]">
                      <span className="font-mono tabular-nums text-[#00CFFF]">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#FFFFFF]">
                      {project.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A7A7A7]">
                      {project.shortDescription}
                    </p>
                    <p className="mt-3 text-xs text-[#A7A7A7]/85">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <Link
                      to={`/realisations/${project.slug}`}
                      className="text-sm font-medium text-[#00CFFF] transition-colors hover:text-[#FFFFFF]"
                    >
                      Voir l’étude de cas
                    </Link>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ouvrir ${project.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center text-[#A7A7A7] transition-colors hover:text-[#00CFFF]"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION POURQUOI SELAH ? */}
      <section className="border-b border-white/10 bg-[#0C0C0C] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00CFFF]">
                Pourquoi SELAH ?
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-tight text-[#FFFFFF]">
                {COMPANY.secondaryLine}
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-[#A7A7A7] sm:text-base">
                Depuis Libreville, nous accompagnons les entrepreneurs, commerçants,
                artisans, indépendants, PME et associations au Gabon et en Afrique
                francophone pour construire des solutions web fiables et lisibles.
              </p>
              <div
                className="mt-8 h-[2px] w-16 bg-gradient-to-r from-[#005BFF] to-[#00CFFF]"
                aria-hidden="true"
              />
            </div>

            <div className="divide-y divide-white/10 border-t border-white/10 lg:col-span-7">
              {WHY_SELAH.map((item) => (
                <div
                  key={item.index}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono text-xs tabular-nums text-[#00CFFF] sm:col-span-1">
                    {item.index}
                  </span>
                  <div className="sm:col-span-11">
                    <h3 className="text-lg font-semibold text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A7A7A7]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION FAQ APERÇU */}
      <section className="border-b border-white/10 bg-[#050505] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00CFFF]">
                Questions fréquentes
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-tight text-[#FFFFFF]">
                Réponses rapides avant de démarrer.
              </h2>
            </div>
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#00CFFF] underline decoration-[#00CFFF]/40 underline-offset-4 transition-colors hover:text-[#FFFFFF]"
            >
              <span>Consulter toutes les questions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <FaqAccordion items={homeFaqPreview} />
        </div>
      </section>

      {/* SECTION APPEL À L'ACTION */}
      <section className="bg-[#0C0C0C] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-sm border border-[#005BFF]/40 bg-[#151515] px-7 py-14 text-center sm:px-14 lg:py-20">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#005BFF] via-[#00CFFF] to-[#005BFF]"
              aria-hidden="true"
            />
            <p className="text-xs font-semibold tracking-[0.22em] text-[#00CFFF]">
              Démarrer une collaboration
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-[#FFFFFF]">
              Vous avez un projet en tête ? Parlons-en.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#A7A7A7] sm:text-base">
              Appelez le {COMPANY.phoneDisplay}, écrivez-nous sur WhatsApp ou à{' '}
              <a
                href={COMPANY.emailMailto}
                className="text-[#FFFFFF] underline decoration-[#00CFFF]/50 underline-offset-4 hover:text-[#00CFFF]"
              >
                {COMPANY.email}
              </a>
              .
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm bg-[#005BFF] px-8 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF]"
              >
                <span>Démarrer mon projet</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={COMPANY.emailMailto}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-white/20 px-7 py-3.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#00CFFF] hover:text-[#00CFFF]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Envoyer un e-mail</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
