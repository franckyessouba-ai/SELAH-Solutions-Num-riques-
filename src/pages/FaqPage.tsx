import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';
import { FAQ_ITEMS } from '../data/faq';
import { FaqAccordion } from '../components/FaqAccordion';
import { StructuredData } from '../components/StructuredData';
import { usePageMeta } from '../hooks/usePageMeta';

export function FaqPage() {
  usePageMeta({
    title: 'Questions fréquentes (FAQ) — SELAH | Solutions Numériques',
    description:
      'Toutes les réponses sur SELAH | Solutions Numériques à Libreville (Gabon) : services, création de sites web et applications, tarifs, projets, technologies et contact.',
  });

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const whatsappUrl =
    buildWhatsAppUrl(COMPANY.defaultWhatsAppGreeting) || COMPANY.whatsappUrl;

  return (
    <>
      <StructuredData id="faq-page" data={faqSchema} />

      <section className="border-b border-white/10 bg-[#050505] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#00CFFF]">
            Questions fréquentes
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.1] text-[#FFFFFF]">
            Comprendre SELAH et nos services en toute transparence.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A7A7A7]">
            Retrouvez les réponses essentielles sur notre agence numérique basée à
            Libreville (Gabon), nos prestations, nos réalisations et la manière de
            démarrer un projet.
          </p>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#0C0C0C] py-16 lg:py-24">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="bg-[#050505] py-16 lg:py-24">
        <div className="mx-auto flex max-w-[920px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#FFFFFF]">
              Une autre question sur votre projet ?
            </h2>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              Appelez le {COMPANY.phoneDisplay}, écrivez sur WhatsApp ou à{' '}
              {COMPANY.email}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#005BFF] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={COMPANY.emailMailto}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-white/20 px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#00CFFF] hover:text-[#00CFFF]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>E-mail</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#005BFF]/50 px-5 py-2.5 text-sm font-medium text-[#00CFFF] transition-colors hover:bg-[#005BFF]/15"
            >
              <span>Devis</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
