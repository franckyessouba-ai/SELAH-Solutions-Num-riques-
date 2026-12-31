import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/services';
import { PRICING_DISCLAIMER, PRICING_ITEMS, PricingItem } from '../data/pricing';
import { COMPANY } from '../data/company';
import { StructuredData } from '../components/StructuredData';
import { usePageMeta } from '../hooks/usePageMeta';

const PRICING_FILTERS: Array<'Tous' | PricingItem['category']> = [
  'Tous',
  'Identité & visuels',
  'Communication',
  'Sites & solutions',
];

export function ServicesPage() {
  usePageMeta({
    title: 'Services web, applications & tarifs — SELAH | Solutions Numériques',
    description:
      'Création de site web à Libreville (Gabon), applications web, solutions pour commerces et PME, identité visuelle et communication digitale. Tarifs indicatifs en FCFA.',
  });

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@graph': SERVICE_CATEGORIES.map((service) => ({
      '@type': 'Service',
      name: service.title,
      description: service.summary,
      serviceType: service.title,
      provider: {
        '@type': 'Organization',
        name: COMPANY.fullName,
        telephone: COMPANY.phoneE164,
        email: COMPANY.email,
      },
      areaServed: ['Libreville', 'Gabon', 'Afrique francophone', 'International'],
    })),
  };

  const [activePricingFilter, setActivePricingFilter] = useState<
    'Tous' | PricingItem['category']
  >('Tous');

  const filteredPricing =
    activePricingFilter === 'Tous'
      ? PRICING_ITEMS
      : PRICING_ITEMS.filter((item) => item.category === activePricingFilter);

  const jumpToService = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <StructuredData id="services-list" data={serviceSchema} />

      <section className="border-b border-white/10 bg-[#050505] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#00CFFF]">
            Nos prestations
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.1] text-[#FFFFFF]">
            Des solutions numériques claires, conçues pour votre activité.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A7A7A7]">
            De la création de site Internet à Libreville au développement d’applications
            web et de supports visuels, SELAH structure chaque offre selon vos objectifs
            et votre budget.
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => jumpToService(service.id)}
                className="min-h-[42px] rounded-sm border border-white/15 bg-[#151515] px-4 py-2 text-sm text-[#FFFFFF] whitespace-nowrap transition-colors hover:border-[#00CFFF] hover:text-[#00CFFF]"
              >
                {service.shortTitle}
              </button>
            ))}
            <button
              type="button"
              onClick={() => jumpToService('tarifs-indicatifs')}
              className="min-h-[42px] rounded-sm border border-[#005BFF] bg-[#151515] px-4 py-2 text-sm font-medium text-[#00CFFF] whitespace-nowrap transition-colors hover:bg-[#005BFF] hover:text-[#FFFFFF]"
            >
              Tarifs indicatifs
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#0C0C0C]">
        <div className="mx-auto max-w-[1280px] divide-y divide-white/10 px-5 sm:px-8">
          {SERVICE_CATEGORIES.map((service, idx) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 py-16 lg:py-24"
            >
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <p className="font-mono text-sm tabular-nums text-[#00CFFF]">
                    {String.fromCharCode(65 + idx)}. Catégorie {service.index}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-[#FFFFFF]">
                    {service.title}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-[#A7A7A7]">
                    {service.description}
                  </p>
                  <p className="mt-4 text-xs text-[#A7A7A7]/80">
                    {service.deliverableNote}
                  </p>
                  <div className="mt-8">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.quoteOption)}`}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#005BFF] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF]"
                    >
                      <span>Obtenir un devis</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div
                  className={`flex flex-col justify-center lg:col-span-6 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="rounded-sm border border-white/10 bg-[#151515] p-7 sm:p-9">
                    <h3 className="text-xs font-semibold tracking-[0.18em] text-[#00CFFF]">
                      Prestations incluses
                    </h3>
                    <ul className="mt-6 divide-y divide-white/10">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3.5 py-3.5 text-sm text-[#FFFFFF] sm:text-base"
                        >
                          <span
                            className="h-1.5 w-1.5 shrink-0 bg-[#00CFFF]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="tarifs-indicatifs"
        className="scroll-mt-20 border-t border-white/10 bg-[#050505] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#00CFFF]">
                Repères budgétaires
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-tight text-[#FFFFFF]">
                Tarifs indicatifs
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filtrer les tarifs par catégorie"
              className="flex flex-wrap gap-1.5 rounded-sm bg-[#151515] p-1"
            >
              {PRICING_FILTERS.map((filter) => {
                const active = activePricingFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActivePricingFilter(filter)}
                    className={`min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#005BFF] text-[#FFFFFF]'
                        : 'text-[#A7A7A7] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-sm border border-white/10 bg-[#151515]">
            <div className="hidden grid-cols-12 border-b border-white/10 bg-[#1B1B1B] px-6 py-4 text-xs font-medium text-[#A7A7A7] sm:grid">
              <span className="col-span-6">Prestation</span>
              <span className="col-span-3">Catégorie</span>
              <span className="col-span-3 text-right">Tarif indicatif</span>
            </div>

            <ul className="divide-y divide-white/10">
              {filteredPricing.map((item) => (
                <li
                  key={item.id}
                  className="grid gap-2 px-6 py-5 transition-colors hover:bg-[#1B1B1B] sm:grid-cols-12 sm:items-center"
                >
                  <div className="sm:col-span-6">
                    <p className="text-base font-medium text-[#FFFFFF]">
                      {item.label}
                    </p>
                  </div>
                  <div className="sm:col-span-3">
                    <p className="text-xs text-[#A7A7A7]">{item.category}</p>
                  </div>
                  <div className="sm:col-span-3 sm:text-right">
                    <p className="font-mono text-sm font-medium tabular-nums text-[#00CFFF]">
                      {item.price}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#A7A7A7]">
            {PRICING_DISCLAIMER}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#005BFF] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF]"
            >
              <span>Demander un devis personnalisé</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/realisations"
              className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-white/20 px-7 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#00CFFF] hover:text-[#00CFFF]"
            >
              Voir nos réalisations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
