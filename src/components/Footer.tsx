import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';
import { SERVICE_CATEGORIES } from '../data/services';
import { getActiveSocialProfilesOnly } from '../data/socialLinks';

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl =
    buildWhatsAppUrl(COMPANY.defaultWhatsAppGreeting) || COMPANY.whatsappUrl;
  const socialProfiles = getActiveSocialProfilesOnly();

  return (
    <footer className="border-t border-white/10 bg-[#050505]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Colonne Identité avec Logo officiel */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label={COMPANY.fullName} className="inline-block">
              <img
                src={COMPANY.logoUrl}
                alt={COMPANY.fullName}
                className="h-12 w-auto object-contain sm:h-14"
                style={{ mixBlendMode: 'lighten' }}
              />
            </Link>
            <p className="mt-2 text-xs font-medium tracking-[0.16em] text-[#00CFFF]">
              {COMPANY.brandSuffix}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A7A7A7]">
              {COMPANY.slogan} {COMPANY.secondaryLine}
            </p>
            <p className="mt-4 text-xs text-[#A7A7A7]/80">
              {COMPANY.city}, {COMPANY.country} · Afrique francophone · International
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-[#FFFFFF]">Navigation</h2>
            <ul className="mt-5 space-y-3 text-sm text-[#A7A7A7]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#00CFFF]">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#00CFFF]">
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/realisations"
                  className="transition-colors hover:text-[#00CFFF]"
                >
                  Réalisations
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="transition-colors hover:text-[#00CFFF]">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/faq" className="transition-colors hover:text-[#00CFFF]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#00CFFF]">
                  Contact &amp; devis
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-[#FFFFFF]">Nos services</h2>
            <ul className="mt-5 space-y-3 text-sm text-[#A7A7A7]">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="transition-colors hover:text-[#00CFFF]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact officiel */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-[#FFFFFF]">Contact officiel</h2>
            <div className="mt-5 space-y-3 text-sm text-[#A7A7A7]">
              <p>
                <a
                  href={`tel:${COMPANY.phoneE164}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#00CFFF]"
                >
                  <Phone className="h-4 w-4 text-[#00CFFF]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{COMPANY.phoneDisplay}</span>
                </a>
              </p>

              <p>
                <a
                  href={COMPANY.emailMailto}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#00CFFF]"
                >
                  <Mail className="h-4 w-4 text-[#00CFFF]" aria-hidden="true" />
                  <span className="break-all">{COMPANY.email}</span>
                </a>
              </p>

              <p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#00CFFF] transition-colors hover:text-[#FFFFFF]"
                >
                  <span>Discuter sur WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
                        className="inline-flex items-center gap-1 underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#00CFFF] hover:decoration-[#00CFFF]"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-[#A7A7A7]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {COMPANY.fullName}. Tous droits réservés.
          </p>
          <p className="text-[#A7A7A7]/70">
            Agence numérique · {COMPANY.city}, {COMPANY.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
