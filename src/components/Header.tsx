import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '../data/company';

const NAV_LINKS = [
  { to: '/', label: 'Accueil' },
  { to: '/services', label: 'Services' },
  { to: '/realisations', label: 'Réalisations' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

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
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050505]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1 : Logo officiel original, intact et sans déformation */}
        <Link
          to="/"
          className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#00CFFF]"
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
        <nav aria-label="Navigation principale" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.to === '/' ? pathname === '/' : pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                data-active={isActive}
                className={`selah-nav-link shrink-0 whitespace-nowrap text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#00CFFF]'
                    : 'text-[#A7A7A7] hover:text-[#FFFFFF]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3 : Action principale */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/contact"
            className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-[#005BFF] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF] sm:inline-flex"
          >
            Demander un devis
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 text-[#FFFFFF] transition-colors hover:border-[#00CFFF] hover:text-[#00CFFF] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#0C0C0C] md:hidden"
        >
          <nav
            aria-label="Navigation mobile"
            className="mx-auto flex max-w-[1280px] flex-col px-5 py-5"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.to === '/' ? pathname === '/' : pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex min-h-[48px] items-center border-b border-white/8 text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[#00CFFF]'
                      : 'text-[#FFFFFF]/90 hover:text-[#00CFFF]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#005BFF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF]"
            >
              Demander un devis
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
