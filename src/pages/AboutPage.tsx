import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY, VALUES, WORK_APPROACH } from '../data/company';
import { SmartImage } from '../components/SmartImage';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta({
    title: 'À propos — SELAH | Solutions Numériques',
    description:
      'Découvrez la vision, la mission, les valeurs et l’approche de travail de SELAH | Solutions Numériques, agence digitale implantée à Libreville au Gabon.',
  });

  return (
    <>
      <section className="border-b border-white/10 bg-[#050505] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#00CFFF]">
                À propos de SELAH
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.1] text-[#FFFFFF]">
                Le numérique au service de vos ambitions.
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#A7A7A7]">
                {COMPANY.fullName} est une agence numérique polyvalente dédiée à la
                création de sites Internet, d’applications web, d’identités visuelles et
                de supports de communication digitale.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#A7A7A7]">
                Notre objectif est simple : rendre les solutions numériques plus
                accessibles aux entrepreneurs, indépendants, commerçants, artisans, PME
                et organisations qui veulent valoriser leur image et développer leurs
                activités avec sérieux.
              </p>
              <p className="mt-6 text-xs font-medium text-[#00CFFF]">
                {COMPANY.zone}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-sm border border-white/10 bg-[#151515]">
                <SmartImage
                  src={COMPANY.aboutImage}
                  alt="Illustration éditoriale sobre représentant l’exigence et le savoir-faire numérique de SELAH"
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

      <section className="border-b border-white/10 bg-[#0C0C0C] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00CFFF]">
                Notre vision
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF] sm:text-3xl">
                Rendre l’excellence digitale accessible.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#A7A7A7]">
                {COMPANY.vision}
              </p>
            </div>

            <div className="border-t border-white/10 pt-10 md:border-t-0 md:border-l md:pt-0 md:pl-16">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00CFFF]">
                Notre mission
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF] sm:text-3xl">
                Transformer vos idées en outils concrets.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#A7A7A7]">
                {COMPANY.mission}
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-white/10 pt-10">
            <h3 className="text-xs font-medium tracking-[0.18em] text-[#A7A7A7]">
              Structures et profils accompagnés
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#FFFFFF]">
              {COMPANY.audiences.join(' · ')}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#050505] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00CFFF]">
              Nos valeurs
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.7rem)] font-semibold leading-tight text-[#FFFFFF]">
              Six principes qui guident chaque projet.
            </h2>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((value) => (
              <div key={value.index} className="border-t border-white/15 pt-6">
                <span className="font-mono text-xs tabular-nums text-[#00CFFF]">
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

      <section className="bg-[#0C0C0C] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00CFFF]">
              Notre approche
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.7rem)] font-semibold leading-tight text-[#FFFFFF]">
              Un déroulement clair, étape par étape.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {WORK_APPROACH.map((item) => (
              <div
                key={item.step}
                className="flex flex-col rounded-sm border border-white/10 bg-[#151515] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm tabular-nums text-[#00CFFF]">
                    Étape {item.step}
                  </span>
                  <span
                    className="h-1 w-6 bg-gradient-to-r from-[#005BFF] to-[#00CFFF]"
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

          <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-10 sm:flex-row sm:items-center">
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#005BFF] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF]"
            >
              <span>Discuter de mon projet</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-white/20 px-7 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#00CFFF] hover:text-[#00CFFF]"
            >
              Découvrir nos services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
