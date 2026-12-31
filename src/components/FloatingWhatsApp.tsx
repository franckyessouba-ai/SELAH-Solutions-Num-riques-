import { MessageCircle } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';
import { EN_COMPANY } from '../data/enContent';
import { useLanguage } from '../context/LanguageContext';

export function FloatingWhatsApp() {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const greeting = isEn
    ? EN_COMPANY.defaultWhatsAppGreeting
    : COMPANY.defaultWhatsAppGreeting;
  const url = buildWhatsAppUrl(greeting) || COMPANY.whatsappUrl;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        isEn
          ? `Contact ${COMPANY.fullName} on WhatsApp`
          : `Contacter ${COMPANY.fullName} sur WhatsApp`
      }
      title={isEn ? 'Chat on WhatsApp' : 'Discuter sur WhatsApp'}
      className="fixed right-5 bottom-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#38BDF8]/60 bg-[#0066FF] text-[#FFFFFF] shadow-[0_0_20px_rgba(0,102,255,0.38)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1A75FF] sm:h-auto sm:w-auto sm:gap-2.5 sm:px-4 sm:py-3"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden whitespace-nowrap text-xs font-semibold tracking-wide sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
