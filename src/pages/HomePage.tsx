import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail, MessageSquare } from 'lucide-react';
import { COMPANY, WHY_SELAH, buildWhatsAppUrl } from '../data/company';
import { SERVICE_CATEGORIES } from '../data/services';
import { PROJECTS, ProjectItem } from '../data/projects';
import { FAQ_ITEMS } from '../data/faq';
import {
  EN_COMPANY,
  EN_FAQ_ITEMS,
  EN_SERVICE_CATEGORIES,
  EN_WHY_SELAH,
  localizeProject,
} from '../data/enContent';
import { useLanguage } from '../context/LanguageContext';
import { ProjectMedia } from '../components/ProjectMedia';
import { ProjectModal } from '../components/ProjectModal';
import { FaqAccordion } from '../components/FaqAccordion';
import { StructuredData } from '../components/StructuredData';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  usePageMeta({
    title: isEn
      ? 'SELAH | Solutions Numériques — Digital agency in Libreville, Gabon'
      : 'SELAH | Solutions Numériques — Agence numérique à Libreville, Gabon',
    description: isEn
      ? 'Digital agency in Libreville, Gabon: websites, web applications, visual identity, and digital communication for entrepreneurs, shops, and SMEs.'
      : 'Agence numérique à Libreville (Gabon) : création de sites web, applications web, identité visuelle et communication digitale pour entrepreneurs, commerces et PME.',
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const greeting = isEn
    ? EN_COMPANY.defaultWhatsAppGreeting
    : COMPANY.defaultWhatsAppGreeting;
  const whatsappUrl = buildWhatsAppUrl(greeting) || COMPANY.whatsappUrl;

  const services = isEn ? EN_SERVICE_CATEGORIES : SERVICE_CATEGORIES;
  const whyItems = isEn ? EN_WHY_SELAH : WHY_SELAH;
  const faqList = isEn ? EN_FAQ_ITEMS : FAQ_ITEMS;

  const featuredLocalized = localizeProject(PROJECTS[0], language);
  const coreGridProjects = PROJECTS.slice(1, 4).map((p) =>
    localizeProject(p, language)
  );
  const evolvingProjects = PROJECTS.slice(4).map((p) =>
    localizeProject(p, language)
  );
  const homeFaqPreview = faqList.slice(0, 5);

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
      <section className="relative overflow-hidden border-b border-[#1E3A8A]/60 bg-gradient-to-br from-[#030712] via-[#06132E] to-[#0A1F44]">
        <div
          className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-[#0066FF]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:py-20">
          <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-6 lg:pr-6">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#38BDF8]">
                {COMPANY.fullName.toUpperCase()}
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.35rem,4.4vw,3.9rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-[#FFFFFF]">
                {isEn ? EN_COMPANY.heroTitle : COMPANY.heroTitle}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#A7A7A7] sm:text-lg">
                {isEn ? EN_COMPANY.heroDescription : COMPANY.heroDescription}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <Link
                  to="/services"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#0066FF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] whitespace-nowrap transition-colors hover:bg-[#1A75FF]"
                >
                  <span>
                    {isEn ? 'Explore our services' : 'Découvrir nos services'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#1E3A8A] bg-[#0A0F1E]/70 px-6 py-3 text-sm font-medium text-[#FFFFFF] whitespace-nowrap transition-colors hover:border-[#0066FF] hover:text-[#38BDF8]"
                >
                  <MessageSquare className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
                  <span>
                    {isEn ? 'Chat on WhatsApp' : 'Discuter sur WhatsApp'}
                  </span>
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#1E3A8A]/50 pt-5 text-xs text-[#A7A7A7]">
                <span>{isEn ? EN_COMPANY.slogan : COMPANY.slogan}</span>
                <span className="text-[#38BDF8]" aria-hidden="true">·</span>
                <span>
                  {COMPANY.city}, {COMPANY.country}
                </span>
                <span className="text-[#38BDF8]" aria-hidden="true">·</span>
                <a
                  href={`tel:${COMPANY.phoneE164}`}
                  className="font-mono tabular-nums text-[#FFFFFF] transition-colors hover:text-[#38BDF8]"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative flex h-full min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-sm border border-[#1E3A8A] bg-[#030712] p-8 shadow-[0_0_40px_rgba(0,102,255,0.12)] sm:p-12 lg:min-h-[460px]">
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #38BDF8 1px, transparent 1px), linear-gradient(to bottom, #38BDF8 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                  }}
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#0066FF]/20 blur-3xl sm:h-80 sm:w-80"
                  aria-hidden="true"
                />

                <img
                  src={COMPANY.logoUrl}
                  alt={COMPANY.fullName}
                  className="relative z-10 w-full max-w-[440px] object-contain"
                  style={{ mixBlendMode: 'lighten' }}
                />

                <p className="relative z-10 mt-6 text-center text-xs font-medium tracking-[0.26em] text-[#A7A7A7]">
                  {isEn
                    ? 'DIGITAL SOLUTIONS · LIBREVILLE'
                    : 'SOLUTIONS NUMÉRIQUES · LIBREVILLE'}
                </p>

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#0066FF] via-[#38BDF8] to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION SERVICES */}
      <section className="border-b border-[#1E3A8A]/50 bg-[#060B18] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#38BDF8]">
                {isEn ? 'Areas of expertise' : 'Domaines d’intervention'}
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-tight text-[#38BDF8]">
                {isEn
                  ? 'Services built to grow a strong online presence.'
                  : 'Des services pensés pour bâtir une présence solide.'}
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] underline decoration-[#38BDF8]/45 underline-offset-4 transition-colors hover:text-[#FFFFFF]"
            >
              <span>
                {isEn
                  ? 'See details and indicative pricing'
                  : 'Voir le détail et les tarifs indicatifs'}
              </span>
              <ArrowRight className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-3">
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/services#${service.id}`}
                className="group selah-card-interactive grid gap-4 rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] px-5 py-7 hover:border-[#0066FF] md:grid-cols-12 md:items-center md:gap-8 md:px-7"
              >
                <div className="flex items-baseline gap-5 md:col-span-5">
                  <span className="font-mono text-sm font-medium tabular-nums text-[#38BDF8]">
                    {service.index}
                  </span>
                  <h3 className="font-display text-2xl font-medium text-[#FFFFFF] transition-colors group-hover:text-[#38BDF8] sm:text-[1.7rem]">
                    {service.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#A7A7A7] sm:text-[0.95rem] md:col-span-6">
                  {service.summary}
                </p>

                <div className="flex items-center md:col-span-1 md:justify-end">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[#38BDF8] transition-colors group-hover:text-[#FFFFFF]">
                    <span className="md:hidden">
                      {isEn ? 'Explore' : 'Découvrir'}
                    </span>
                    <ArrowRight
                      className="h-5 w-5 text-[#0066FF] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION RÉALISATIONS */}
      <section className="border-b border-[#1E3A8A]/50 bg-[#030712] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#38BDF8]">
                {isEn ? 'Portfolio · 6 projects' : 'Portfolio · 6 projets'}
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-tight text-[#38BDF8]">
                {isEn ? 'Projects & case studies' : 'Réalisations & études de cas'}
              </h2>
            </div>
            <Link
              to="/realisations"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] underline decoration-[#38BDF8]/45 underline-offset-4 transition-colors hover:text-[#FFFFFF]"
            >
              <span>
                {isEn ? 'Browse full portfolio' : 'Explorer tout le portfolio'}
              </span>
              <ArrowRight className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
            </Link>
          </div>

          {/* 01 : MaçonPro Gabon */}
          <article className="group selah-card-interactive grid overflow-hidden rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] hover:border-[#0066FF] lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ProjectMedia
                project={featuredLocalized.item}
                containerClassName="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[380px]"
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A7A7A7]">
                  <span className="font-mono tabular-nums text-[#38BDF8]">
                    {featuredLocalized.item.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredLocalized.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#38BDF8]">
                    {featuredLocalized.statusLabel}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-semibold text-[#FFFFFF]">
                  {featuredLocalized.item.name}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#A7A7A7] sm:text-base">
                  {featuredLocalized.item.shortDescription}
                </p>

                <p className="mt-5 text-xs text-[#A7A7A7]/85">
                  {featuredLocalized.item.technologies.join(' · ')}
                </p>

                <p className="mt-2 text-xs italic text-[#A7A7A7]/65">
                  {featuredLocalized.item.visualNotice}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#1E3A8A]/55 pt-6">
                <Link
                  to={`/realisations/${featuredLocalized.item.slug}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#0066FF] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF]"
                >
                  {isEn ? 'Case study' : 'Étude de cas'}
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedProject(PROJECTS[0])}
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#38BDF8] transition-colors hover:text-[#FFFFFF]"
                >
                  {isEn ? 'Quick view' : 'Aperçu rapide'}
                </button>
                <a
                  href={featuredLocalized.item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${isEn ? 'Open' : 'Ouvrir'} ${featuredLocalized.item.name}`}
                  className="ml-auto inline-flex h-10 w-10 items-center justify-center text-[#0066FF] transition-colors hover:text-[#38BDF8]"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* 02-04 */}
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {coreGridProjects.map(({ item, categoryLabel }) => (
              <article
                key={item.id}
                className="group selah-card-interactive flex flex-col overflow-hidden rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] hover:border-[#0066FF]"
              >
                <ProjectMedia
                  project={item}
                  containerClassName="aspect-[4/3] w-full border-b border-[#1E3A8A]/55"
                />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-[#A7A7A7]">
                    <span className="font-mono tabular-nums text-[#38BDF8]">
                      {item.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{categoryLabel}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF]">
                    {item.name}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A7A7A7]">
                    {item.shortDescription}
                  </p>

                  <p className="mt-4 text-xs text-[#A7A7A7]/85">
                    {item.technologies.join(' · ')}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#1E3A8A]/55 pt-4">
                    <Link
                      to={`/realisations/${item.slug}`}
                      className="text-sm font-medium text-[#38BDF8] transition-colors hover:text-[#FFFFFF]"
                    >
                      {isEn ? 'Explore project' : 'Découvrir le projet'}
                    </Link>
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${isEn ? 'Open' : 'Ouvrir'} ${item.name}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#0066FF] transition-colors hover:text-[#38BDF8]"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* 05-06 */}
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {evolvingProjects.map(({ item, statusLabel }) => (
              <article
                key={item.id}
                className="group selah-card-interactive grid overflow-hidden rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] hover:border-[#0066FF] sm:grid-cols-12"
              >
                <div className="sm:col-span-5">
                  <ProjectMedia
                    project={item}
                    containerClassName="aspect-[4/3] w-full sm:aspect-auto sm:h-full"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A7A7A7]">
                      <span className="font-mono tabular-nums text-[#38BDF8]">
                        {item.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{statusLabel}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#FFFFFF]">
                      {item.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A7A7A7]">
                      {item.shortDescription}
                    </p>
                    <p className="mt-3 text-xs text-[#A7A7A7]/85">
                      {item.technologies.join(' · ')}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#1E3A8A]/55 pt-4">
                    <Link
                      to={`/realisations/${item.slug}`}
                      className="text-sm font-medium text-[#38BDF8] transition-colors hover:text-[#FFFFFF]"
                    >
                      {isEn ? 'View case study' : 'Voir l’étude de cas'}
                    </Link>
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${isEn ? 'Open' : 'Ouvrir'} ${item.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center text-[#0066FF] transition-colors hover:text-[#38BDF8]"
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

      {/* SECTION POURQUOI SELAH */}
      <section className="border-b border-[#1E3A8A]/50 bg-[#060B18] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#38BDF8]">
                {isEn ? 'Why SELAH?' : 'Pourquoi SELAH ?'}
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-tight text-[#38BDF8]">
                {isEn ? EN_COMPANY.secondaryLine : COMPANY.secondaryLine}
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-[#A7A7A7] sm:text-base">
                {isEn
                  ? 'From Libreville, we support entrepreneurs, merchants, artisans, freelancers, SMEs, and associations across Gabon and French-speaking Africa to build reliable, clear web solutions.'
                  : 'Depuis Libreville, nous accompagnons les entrepreneurs, commerçants, artisans, indépendants, PME et associations au Gabon et en Afrique francophone pour construire des solutions web fiables et lisibles.'}
              </p>
              <div
                className="mt-8 h-[2px] w-16 bg-gradient-to-r from-[#0066FF] to-[#38BDF8]"
                aria-hidden="true"
              />
            </div>

            <div className="divide-y divide-[#1E3A8A]/55 border-t border-[#1E3A8A]/55 lg:col-span-7">
              {whyItems.map((item) => (
                <div
                  key={item.index}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono text-xs tabular-nums text-[#38BDF8] sm:col-span-1">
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
      <section className="border-b border-[#1E3A8A]/50 bg-[#030712] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#38BDF8]">
                {isEn ? 'Frequently asked questions' : 'Questions fréquentes'}
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-tight text-[#38BDF8]">
                {isEn
                  ? 'Quick answers before we start.'
                  : 'Réponses rapides avant de démarrer.'}
              </h2>
            </div>
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] underline decoration-[#38BDF8]/45 underline-offset-4 transition-colors hover:text-[#FFFFFF]"
            >
              <span>
                {isEn ? 'See all questions' : 'Consulter toutes les questions'}
              </span>
              <ArrowRight className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
            </Link>
          </div>

          <FaqAccordion items={homeFaqPreview} />
        </div>
      </section>

      {/* SECTION APPEL À L'ACTION */}
      <section className="bg-[#060B18] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] px-7 py-14 text-center shadow-[0_0_40px_rgba(0,102,255,0.12)] sm:px-14 lg:py-20">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0066FF] via-[#38BDF8] to-[#0066FF]"
              aria-hidden="true"
            />
            <p className="text-xs font-semibold tracking-[0.22em] text-[#38BDF8]">
              {isEn ? 'Start a collaboration' : 'Démarrer une collaboration'}
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-[#FFFFFF]">
              {isEn
                ? 'Have a project in mind? Let’s talk.'
                : 'Vous avez un projet en tête ? Parlons-en.'}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#A7A7A7] sm:text-base">
              {isEn ? 'Call' : 'Appelez le'} {COMPANY.phoneDisplay}
              {isEn ? ', message us on WhatsApp, or email ' : ', écrivez-nous sur WhatsApp ou à '}
              <a
                href={COMPANY.emailMailto}
                className="text-[#38BDF8] underline decoration-[#38BDF8]/50 underline-offset-4 hover:text-[#FFFFFF]"
              >
                {COMPANY.email}
              </a>
              .
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm bg-[#0066FF] px-8 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF]"
              >
                <span>{isEn ? 'Start my project' : 'Démarrer mon projet'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={COMPANY.emailMailto}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-[#1E3A8A] px-7 py-3.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#0066FF] hover:text-[#38BDF8]"
              >
                <Mail className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
                <span>{isEn ? 'Send an email' : 'Envoyer un e-mail'}</span>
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
