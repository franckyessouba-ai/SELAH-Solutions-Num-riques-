import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';
import { SERVICE_CATEGORIES } from '../data/services';
import { EN_COMPANY, EN_SERVICE_CATEGORIES } from '../data/enContent';
import { getActiveSocialProfilesOnly } from '../data/socialLinks';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const year = new Date().getFullYear();

  const greeting = isEn
    ? EN_COMPANY.defaultWhatsAppGreeting
    : COMPANY.defaultWhatsAppGreeting;
  const whatsappUrl = buildWhatsAppUrl(greeting) || COMPANY.whatsappUrl;
  const socialProfiles = getActiveSocialProfilesOnly();
  const services = isEn ? EN_SERVICE_CATEGORIES : SERVICE_CATEGORIES;

  return (
    <footer className="border-t border-[#1E3A8A] bg-[#030712]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" aria-label={COMPANY.fullName} className="inline-block">
              <img
                src={COMPANY.logoUrl}
                alt={COMPANY.fullName}
                className="h-12 w-auto object-contain sm:h-14"
                style={{ mixBlendMode: 'lighten' }}
              />
            </Link>
            <p className="mt-2 text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
              {isEn ? EN_COMPANY.brandSuffix : COMPANY.brandSuffix}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A7A7A7]">
              {isEn
                ? `${EN_COMPANY.slogan} ${EN_COMPANY.secondaryLine}`
                : `${COMPANY.slogan} ${COMPANY.secondaryLine}`}
            </p>
            <p className="mt-4 text-xs text-[#A7A7A7]/80">
              {isEn ? EN_COMPANY.zone : COMPANY.zone}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-[#38BDF8]">
              {isEn ? 'Navigation' : 'Navigation'}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#A7A7A7]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#38BDF8]">
                  {isEn ? 'Home' : 'Accueil'}
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#38BDF8]">
                  {isEn ? 'Services' : 'Services'}
                </Link>
              </li>
              <li>
                <Link
                  to="/realisations"
                  className="transition-colors hover:text-[#38BDF8]"
                >
                  {isEn ? 'Projects' : 'Réalisations'}
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="transition-colors hover:text-[#38BDF8]">
                  {isEn ? 'About' : 'À propos'}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="transition-colors hover:text-[#38BDF8]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#38BDF8]">
                  {isEn ? 'Contact & quote' : 'Contact & devis'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-[#38BDF8]">
              {isEn ? 'Our services' : 'Nos services'}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#A7A7A7]">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="transition-colors hover:text-[#38BDF8]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-[#38BDF8]">
              {isEn ? 'Official contact' : 'Contact officiel'}
            </h2>
            <div className="mt-5 space-y-3 text-sm text-[#A7A7A7]">
              <p>
                <a
                  href={`tel:${COMPANY.phoneE164}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#38BDF8]"
                >
                  <Phone className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{COMPANY.phoneDisplay}</span>
                </a>
              </p>

              <p>
                <a
                  href={COMPANY.emailMailto}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#38BDF8]"
                >
                  <Mail className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
                  <span className="break-all">{COMPANY.email}</span>
                </a>
              </p>

              <p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#38BDF8] transition-colors hover:text-[#FFFFFF]"
                >
                  <span>
                    {isEn ? 'Chat on WhatsApp' : 'Discuter sur WhatsApp'}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
                </a>
              </p>

              {socialProfiles.length > 0 && (
                <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm text-[#FFFFFF]/90">
                  {socialProfiles.map((social) => (
                    <li key={social.id}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline decoration-[#1E3A8A] underline-offset-4 transition-colors hover:text-[#38BDF8] hover:decoration-[#38BDF8]"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#0066FF]" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#1E3A8A]/60 pt-8 text-xs text-[#A7A7A7]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {COMPANY.fullName}.{' '}
            {isEn ? 'All rights reserved.' : 'Tous droits réservés.'}
          </p>
          <p className="text-[#A7A7A7]/70">
            {isEn
              ? `Digital agency · ${COMPANY.city}, ${COMPANY.country}`
              : `Agence numérique · ${COMPANY.city}, ${COMPANY.country}`}
          </p>
        </div>
      </div>
    </footer>
  );
}
