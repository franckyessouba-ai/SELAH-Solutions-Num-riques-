import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollManager } from './components/ScrollManager';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { usePageMeta } from './hooks/usePageMeta';

function NotFoundPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  usePageMeta({
    title: isEn
      ? 'Page not found — SELAH | Solutions Numériques'
      : 'Page introuvable — SELAH | Solutions Numériques',
    description: isEn
      ? 'The requested page could not be found. Return to SELAH | Solutions Numériques home page.'
      : 'La page demandée est introuvable. Revenez à l’accueil de SELAH | Solutions Numériques.',
  });

  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-[#030712] px-5 py-24 text-center">
      <div className="max-w-lg">
        <p className="font-mono text-sm tabular-nums text-[#38BDF8]">404</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-[#FFFFFF]">
          {isEn ? 'Page not found' : 'Page introuvable'}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#A7A7A7]">
          {isEn
            ? 'The requested URL does not match any page on SELAH | Solutions Numériques.'
            : 'L’adresse demandée ne correspond à aucune page du site SELAH | Solutions Numériques.'}
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#0066FF] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{isEn ? 'Back to home' : 'Retour à l’accueil'}</span>
        </Link>
      </div>
    </section>
  );
}

function AppShell() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="flex min-h-screen flex-col bg-[#030712] text-[#FFFFFF]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#0066FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFFFF]"
        >
          {isEn ? 'Skip to main content' : 'Aller au contenu principal'}
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/realisations" element={<ProjectsPage />} />
            <Route path="/realisations/:slug" element={<ProjectDetailPage />} />
            <Route path="/a-propos" element={<AboutPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
