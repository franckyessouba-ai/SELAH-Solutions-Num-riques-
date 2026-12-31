import { MessageCircle } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(COMPANY.defaultWhatsAppGreeting) || COMPANY.whatsappUrl;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contacter ${COMPANY.fullName} sur WhatsApp`}
      title="Discuter sur WhatsApp"
      className="fixed right-5 bottom-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#00CFFF]/50 bg-[#005BFF] text-[#FFFFFF] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1A6EFF] sm:h-auto sm:w-auto sm:gap-2.5 sm:px-4 sm:py-3"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden whitespace-nowrap text-xs font-semibold tracking-wide sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
