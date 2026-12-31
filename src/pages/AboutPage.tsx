import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY, VALUES, WORK_APPROACH } from '../data/company';
import { EN_COMPANY, EN_VALUES, EN_WORK_APPROACH } from '../data/enContent';
import { useLanguage } from '../context/LanguageContext';
import { SmartImage } from '../components/SmartImage';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  usePageMeta({
    title: isEn
      ? 'About — SELAH | Solutions Numériques'
      : 'À propos — SELAH | Solutions Numériques',
    description: isEn
      ? 'Discover the vision, mission, values, and approach of SELAH | Solutions Numériques, a digital agency based in Libreville, Gabon.'
      : 'Découvrez la vision, la mission, les valeurs et l’approche de travail de SELAH | Solutions Numériques, agence digitale implantée à Libreville au Gabon.',
  });

  const values = isEn ? EN_VALUES : VALUES;
  const approach = isEn ? EN_WORK_APPROACH : WORK_APPROACH;
  const audiences = isEn ? EN_COMPANY.audiences : COMPANY.audiences;

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#1E3A8A]/60 bg-gradient-to-br from-[#030712] via-[#06132E] to-[#0A1F44] py-16 lg:py-24">
        <div
          className="pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[520px] rounded-full bg-[#0066FF]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#38BDF8]">
                {isEn ? 'About SELAH' : 'À propos de SELAH'}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.1] text-[#FFFFFF]">
                {isEn
                  ? 'Digital tools serving your ambitions.'
                  : 'Le numérique au service de vos ambitions.'}
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#A7A7A7]">
                {isEn
                  ? `${COMPANY.fullName} is a versatile digital agency dedicated to building websites, web applications, visual identities, and digital communication assets.`
                  : `${COMPANY.fullName} est une agence numérique polyvalente dédiée à la création de sites Internet, d’applications web, d’identités visuelles et de supports de communication digitale.`}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#A7A7A7]">
                {isEn
                  ? 'Our goal is straightforward: make practical, polished digital solutions more accessible to entrepreneurs, freelancers, merchants, artisans, SMEs, and organizations looking to elevate their image and grow.'
                  : 'Notre objectif est simple : rendre les solutions numériques plus accessibles aux entrepreneurs, indépendants, commerçants, artisans, PME et organisations qui veulent valoriser leur image et développer leurs activités avec sérieux.'}
              </p>
              <p className="mt-6 text-xs font-medium text-[#38BDF8]">
                {isEn ? EN_COMPANY.zone : COMPANY.zone}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-sm border border-[#1E3A8A] bg-[#0A0F1E]">
                <SmartImage
                  src={COMPANY.aboutImage}
                  alt={
                    isEn
                      ? 'Minimalist monochrome still life representing SELAH digital craftsmanship'
                      : 'Illustration éditoriale sobre représentant l’exigence et le savoir-faire numérique de SELAH'
                  }
                  fallbackTitle={COMPANY.fullName}
                  priority
                  containerClassName="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[380px]"
                  className="h-full w-full object-cover grayscale contrast-[1.1] brightness-[0.95]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#1E3A8A]/50 bg-[#060B18] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#38BDF8]">
                {isEn ? 'Our vision' : 'Notre vision'}
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#38BDF8] sm:text-3xl">
                {isEn
                  ? 'Making digital quality accessible.'
                  : 'Rendre l’excellence digitale accessible.'}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#A7A7A7]">
                {isEn ? EN_COMPANY.vision : COMPANY.vision}
              </p>
            </div>

            <div className="border-t border-[#1E3A8A]/60 pt-10 md:border-t-0 md:border-l md:pt-0 md:pl-16">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#38BDF8]">
                {isEn ? 'Our mission' : 'Notre mission'}
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#38BDF8] sm:text-3xl">
                {isEn
                  ? 'Turning ideas into practical tools.'
                  : 'Transformer vos idées en outils concrets.'}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#A7A7A7]">
                {isEn ? EN_COMPANY.mission : COMPANY.mission}
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-[#1E3A8A]/60 pt-10">
            <h3 className="text-xs font-medium tracking-[0.18em] text-[#A7A7A7]">
              {isEn ? 'Who we support' : 'Structures et profils accompagnés'}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#FFFFFF]">
              {audiences.join(' · ')}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#1E3A8A]/50 bg-[#030712] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#38BDF8]">
              {isEn ? 'Our values' : 'Nos valeurs'}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.7rem)] font-semibold leading-tight text-[#38BDF8]">
              {isEn
                ? 'Six principles guiding every project.'
                : 'Six principes qui guident chaque projet.'}
            </h2>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <div key={value.index} className="border-t border-[#1E3A8A] pt-6">
                <span className="font-mono text-xs tabular-nums text-[#38BDF8]">
                  {value.index}
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium text-[#FFFFFF]">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A7A7A7]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#060B18] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#38BDF8]">
              {isEn ? 'Our approach' : 'Notre approche'}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.7rem)] font-semibold leading-tight text-[#38BDF8]">
              {isEn
                ? 'A clear process, step by step.'
                : 'Un déroulement clair, étape par étape.'}
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((item) => (
              <div
                key={item.step}
                className="selah-card-interactive flex flex-col rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] p-6 hover:border-[#0066FF]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm tabular-nums text-[#38BDF8]">
                    {isEn ? `Step ${item.step}` : `Étape ${item.step}`}
                  </span>
                  <span
                    className="h-1 w-6 bg-gradient-to-r from-[#0066FF] to-[#38BDF8]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A7A7A7]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-3 border-t border-[#1E3A8A]/60 pt-10 sm:flex-row sm:items-center">
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#0066FF] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF]"
            >
              <span>{isEn ? 'Discuss my project' : 'Discuter de mon projet'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] px-7 py-3 text-sm font-medium text-[#38BDF8] transition-colors hover:border-[#0066FF] hover:text-[#FFFFFF]"
            >
              {isEn ? 'Explore our services' : 'Découvrir nos services'}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
