import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

export function Header() {
  const { pathname } = useLocation();
  const { language, setLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const isEn = language === 'en';

  const navLinks = isEn
    ? [
        { to: '/', label: 'Home' },
        { to: '/services', label: 'Services' },
        { to: '/realisations', label: 'Projects' },
        { to: '/a-propos', label: 'About' },
        { to: '/contact', label: 'Contact' },
      ]
    : [
        { to: '/', label: 'Accueil' },
        { to: '/services', label: 'Services' },
        { to: '/realisations', label: 'Réalisations' },
        { to: '/a-propos', label: 'À propos' },
        { to: '/contact', label: 'Contact' },
      ];

  const ctaLabel = isEn ? 'Request a quote' : 'Demander un devis';

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E3A8A]/70 bg-[#030712]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8 lg:gap-8">
        {/* Zone 1 : Logo officiel original */}
        <Link
          to="/"
          className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
          aria-label={COMPANY.fullName}
        >
          <img
            src={COMPANY.logoUrl}
            alt={COMPANY.fullName}
            className="h-9 w-auto object-contain sm:h-10"
            style={{ mixBlendMode: 'lighten' }}
          />
        </Link>

        {/* Zone 2 : Navigation principale (desktop) */}
        <nav
          aria-label={isEn ? 'Primary navigation' : 'Navigation principale'}
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {navLinks.map((link) => {
            const isActive =
              link.to === '/' ? pathname === '/' : pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                data-active={isActive}
                className={`selah-nav-link shrink-0 whitespace-nowrap text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#38BDF8]'
                    : 'text-[#A7A7A7] hover:text-[#FFFFFF]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3 : Sélecteur FR/EN + action principale */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label={isEn ? 'Language switcher' : 'Sélecteur de langue'}
            className="inline-flex shrink-0 items-center rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLanguage('fr')}
              aria-pressed={language === 'fr'}
              className={`min-h-[30px] rounded-[2px] px-2 transition-colors whitespace-nowrap ${
                language === 'fr'
                  ? 'bg-[#0066FF] text-[#FFFFFF]'
                  : 'text-[#A7A7A7] hover:text-[#FFFFFF]'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[30px] rounded-[2px] px-2 transition-colors whitespace-nowrap ${
                language === 'en'
                  ? 'bg-[#0066FF] text-[#FFFFFF]'
                  : 'text-[#A7A7A7] hover:text-[#FFFFFF]'
              }`}
            >
              EN
            </button>
          </div>

          <Link
            to="/contact"
            className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-[#0066FF] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF] sm:inline-flex lg:px-5 lg:py-2.5"
          >
            {ctaLabel}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={
              menuOpen
                ? isEn
                  ? 'Close menu'
                  : 'Fermer le menu'
                : isEn
                  ? 'Open menu'
                  : 'Ouvrir le menu'
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#1E3A8A] text-[#0066FF] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#1E3A8A] bg-[#060B18] md:hidden"
        >
          <nav
            aria-label={isEn ? 'Mobile navigation' : 'Navigation mobile'}
            className="mx-auto flex max-w-[1280px] flex-col px-5 py-5"
          >
            {navLinks.map((link) => {
              const isActive =
                link.to === '/' ? pathname === '/' : pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex min-h-[48px] items-center border-b border-[#1E3A8A]/50 text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[#38BDF8]'
                      : 'text-[#FFFFFF]/90 hover:text-[#38BDF8]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#0066FF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF]"
            >
              {ctaLabel}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
