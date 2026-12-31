import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';
import { FAQ_ITEMS } from '../data/faq';
import { EN_COMPANY, EN_FAQ_ITEMS } from '../data/enContent';
import { useLanguage } from '../context/LanguageContext';
import { FaqAccordion } from '../components/FaqAccordion';
import { StructuredData } from '../components/StructuredData';
import { usePageMeta } from '../hooks/usePageMeta';

export function FaqPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const items = isEn ? EN_FAQ_ITEMS : FAQ_ITEMS;

  usePageMeta({
    title: isEn
      ? 'FAQ — SELAH | Solutions Numériques'
      : 'Questions fréquentes (FAQ) — SELAH | Solutions Numériques',
    description: isEn
      ? 'Answers about SELAH | Solutions Numériques in Libreville, Gabon: services, websites, web apps, pricing, projects, technologies, and contact details.'
      : 'Toutes les réponses sur SELAH | Solutions Numériques à Libreville (Gabon) : services, création de sites web et applications, tarifs, projets, technologies et contact.',
  });

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const greeting = isEn
    ? EN_COMPANY.defaultWhatsAppGreeting
    : COMPANY.defaultWhatsAppGreeting;
  const whatsappUrl = buildWhatsAppUrl(greeting) || COMPANY.whatsappUrl;

  return (
    <>
      <StructuredData id="faq-page" data={faqSchema} />

      <section className="relative overflow-hidden border-b border-[#1E3A8A]/60 bg-gradient-to-br from-[#030712] via-[#06132E] to-[#0A1F44] py-16 lg:py-24">
        <div
          className="pointer-events-none absolute -top-24 left-1/4 h-[360px] w-[500px] rounded-full bg-[#0066FF]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#38BDF8]">
            {isEn ? 'Frequently asked questions' : 'Questions fréquentes'}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.1] text-[#FFFFFF]">
            {isEn
              ? 'Understanding SELAH and our services clearly.'
              : 'Comprendre SELAH et nos services en toute transparence.'}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A7A7A7]">
            {isEn
              ? 'Find direct answers about our digital agency in Libreville, Gabon, our services, our portfolio, and how to get started.'
              : 'Retrouvez les réponses essentielles sur notre agence numérique basée à Libreville (Gabon), nos prestations, nos réalisations et la manière de démarrer un projet.'}
          </p>
        </div>
      </section>

      <section className="border-b border-[#1E3A8A]/50 bg-[#060B18] py-16 lg:py-24">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <FaqAccordion items={items} />
        </div>
      </section>

      <section className="bg-[#030712] py-16 lg:py-24">
        <div className="mx-auto flex max-w-[920px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#38BDF8]">
              {isEn
                ? 'Have another question about your project?'
                : 'Une autre question sur votre projet ?'}
            </h2>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              {isEn
                ? `Call ${COMPANY.phoneDisplay}, message on WhatsApp, or email ${COMPANY.email}.`
                : `Appelez le ${COMPANY.phoneDisplay}, écrivez sur WhatsApp ou à ${COMPANY.email}.`}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#0066FF] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={COMPANY.emailMailto}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] px-5 py-2.5 text-sm font-medium text-[#38BDF8] transition-colors hover:border-[#0066FF] hover:text-[#FFFFFF]"
            >
              <Mail className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
              <span>{isEn ? 'Email' : 'E-mail'}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] px-5 py-2.5 text-sm font-medium text-[#38BDF8] transition-colors hover:border-[#0066FF] hover:bg-[#0066FF]/15"
            >
              <span>{isEn ? 'Quote' : 'Devis'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
