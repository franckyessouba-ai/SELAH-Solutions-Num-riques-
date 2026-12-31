import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/services';
import { PRICING_DISCLAIMER, PRICING_ITEMS, PricingItem } from '../data/pricing';
import {
  EN_PRICING_CATEGORY_LABELS,
  EN_PRICING_DISCLAIMER,
  EN_PRICING_ITEMS,
  EN_SERVICE_CATEGORIES,
} from '../data/enContent';
import { COMPANY } from '../data/company';
import { useLanguage } from '../context/LanguageContext';
import { StructuredData } from '../components/StructuredData';
import { usePageMeta } from '../hooks/usePageMeta';

const PRICING_FILTERS: Array<'Tous' | PricingItem['category']> = [
  'Tous',
  'Identité & visuels',
  'Communication',
  'Sites & solutions',
];

export function ServicesPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  usePageMeta({
    title: isEn
      ? 'Web services, apps & pricing — SELAH | Solutions Numériques'
      : 'Services web, applications & tarifs — SELAH | Solutions Numériques',
    description: isEn
      ? 'Website creation in Libreville (Gabon), web apps, solutions for shops and SMEs, visual identity, and digital communication. Indicative pricing in FCFA.'
      : 'Création de site web à Libreville (Gabon), applications web, solutions pour commerces et PME, identité visuelle et communication digitale. Tarifs indicatifs en FCFA.',
  });

  const services = isEn ? EN_SERVICE_CATEGORIES : SERVICE_CATEGORIES;
  const pricingList = isEn ? EN_PRICING_ITEMS : PRICING_ITEMS;
  const disclaimer = isEn ? EN_PRICING_DISCLAIMER : PRICING_DISCLAIMER;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@graph': services.map((service) => ({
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
      ? pricingList
      : pricingList.filter((item) => item.category === activePricingFilter);

  const jumpToService = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <StructuredData id="services-list" data={serviceSchema} />

      <section className="relative overflow-hidden border-b border-[#1E3A8A]/60 bg-gradient-to-br from-[#030712] via-[#06132E] to-[#0A1F44] py-16 lg:py-24">
        <div
          className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-[#0066FF]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#38BDF8]">
            {isEn ? 'Our services' : 'Nos prestations'}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.1] text-[#FFFFFF]">
            {isEn
              ? 'Clear digital solutions built around your business.'
              : 'Des solutions numériques claires, conçues pour votre activité.'}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A7A7A7]">
            {isEn
              ? 'From website creation in Libreville to web applications and graphic assets, SELAH tailors every service to your goals and budget.'
              : 'De la création de site Internet à Libreville au développement d’applications web et de supports visuels, SELAH structure chaque offre selon vos objectifs et votre budget.'}
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            {services.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => jumpToService(service.id)}
                className="min-h-[42px] rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] px-4 py-2 text-sm text-[#FFFFFF] whitespace-nowrap transition-colors hover:border-[#0066FF] hover:text-[#38BDF8]"
              >
                {service.shortTitle}
              </button>
            ))}
            <button
              type="button"
              onClick={() => jumpToService('tarifs-indicatifs')}
              className="min-h-[42px] rounded-sm border border-[#0066FF] bg-[#0A0F1E] px-4 py-2 text-sm font-medium text-[#38BDF8] whitespace-nowrap transition-colors hover:bg-[#0066FF] hover:text-[#FFFFFF]"
            >
              {isEn ? 'Indicative pricing' : 'Tarifs indicatifs'}
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#060B18]">
        <div className="mx-auto max-w-[1280px] divide-y divide-[#1E3A8A]/50 px-5 sm:px-8">
          {services.map((service, idx) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 py-16 lg:py-24"
            >
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <p className="font-mono text-sm tabular-nums text-[#38BDF8]">
                    {String.fromCharCode(65 + idx)}.{' '}
                    {isEn ? `Category ${service.index}` : `Catégorie ${service.index}`}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-[#38BDF8]">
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
                      to={`/contact?service=${encodeURIComponent(
                        SERVICE_CATEGORIES[idx].quoteOption
                      )}`}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#0066FF] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF]"
                    >
                      <span>{isEn ? 'Get a quote' : 'Obtenir un devis'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div
                  className={`flex flex-col justify-center lg:col-span-6 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="selah-card-interactive rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] p-7 hover:border-[#0066FF] sm:p-9">
                    <h3 className="text-xs font-semibold tracking-[0.18em] text-[#38BDF8]">
                      {isEn ? 'Included services' : 'Prestations incluses'}
                    </h3>
                    <ul className="mt-6 divide-y divide-[#1E3A8A]/45">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3.5 py-3.5 text-sm text-[#FFFFFF] sm:text-base"
                        >
                          <span
                            className="h-1.5 w-1.5 shrink-0 bg-[#0066FF]"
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
        className="scroll-mt-20 border-t border-[#1E3A8A]/50 bg-[#030712] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#38BDF8]">
                {isEn ? 'Budget guide' : 'Repères budgétaires'}
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-tight text-[#38BDF8]">
                {isEn ? 'Indicative pricing' : 'Tarifs indicatifs'}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={
                isEn ? 'Filter pricing by category' : 'Filtrer les tarifs par catégorie'
              }
              className="flex flex-wrap gap-1.5 rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] p-1"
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
                        ? 'bg-[#0066FF] text-[#FFFFFF]'
                        : 'text-[#A7A7A7] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {isEn ? EN_PRICING_CATEGORY_LABELS[filter] : filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-sm border border-[#1E3A8A] bg-[#0A0F1E]">
            <div className="hidden grid-cols-12 border-b border-[#1E3A8A]/70 bg-[#0E172E] px-6 py-4 text-xs font-medium text-[#38BDF8] sm:grid">
              <span className="col-span-6">{isEn ? 'Service' : 'Prestation'}</span>
              <span className="col-span-3">{isEn ? 'Category' : 'Catégorie'}</span>
              <span className="col-span-3 text-right">
                {isEn ? 'Indicative rate' : 'Tarif indicatif'}
              </span>
            </div>

            <ul className="divide-y divide-[#1E3A8A]/45">
              {filteredPricing.map((item) => (
                <li
                  key={item.id}
                  className="grid gap-2 px-6 py-5 transition-colors hover:bg-[#0E172E]/70 sm:grid-cols-12 sm:items-center"
                >
                  <div className="sm:col-span-6">
                    <p className="text-base font-medium text-[#FFFFFF]">
                      {item.label}
                    </p>
                  </div>
                  <div className="sm:col-span-3">
                    <p className="text-xs text-[#A7A7A7]">
                      {isEn ? EN_PRICING_CATEGORY_LABELS[item.category] : item.category}
                    </p>
                  </div>
                  <div className="sm:col-span-3 sm:text-right">
                    <p className="font-mono text-sm font-medium tabular-nums text-[#38BDF8]">
                      {item.price}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#A7A7A7]">
            {disclaimer}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#0066FF] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF]"
            >
              <span>
                {isEn
                  ? 'Request a custom quote'
                  : 'Demander un devis personnalisé'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/realisations"
              className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#1E3A8A] px-7 py-3 text-sm font-medium text-[#38BDF8] transition-colors hover:border-[#0066FF] hover:text-[#FFFFFF]"
            >
              {isEn ? 'View our projects' : 'Voir nos réalisations'}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
