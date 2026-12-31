import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Phone } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';
import { EN_COMPANY } from '../data/enContent';
import { SOCIAL_LINKS } from '../data/socialLinks';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';

const SERVICE_OPTIONS = [
  { value: 'Création de site web', fr: 'Création de site web', en: 'Website creation' },
  {
    value: 'Application ou solution numérique',
    fr: 'Application ou solution numérique',
    en: 'Web app or digital solution',
  },
  {
    value: 'Identité visuelle et design graphique',
    fr: 'Identité visuelle et design graphique',
    en: 'Visual identity and graphic design',
  },
  {
    value: 'Communication digitale',
    fr: 'Communication digitale',
    en: 'Digital communication',
  },
  {
    value: 'Pack identité digitale / Affiches',
    fr: 'Pack identité digitale / Affiches',
    en: 'Digital identity pack / Posters',
  },
  { value: 'Catalogue digital', fr: 'Catalogue digital', en: 'Digital catalog' },
  {
    value: 'Autre besoin numérique',
    fr: 'Autre besoin numérique',
    en: 'Other digital need',
  },
];

interface FormValues {
  name: string;
  email: string;
  whatsapp: string;
  serviceType: string;
  description: string;
  budget: string;
  timeline: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  whatsapp?: string;
  serviceType?: string;
  description?: string;
}

export function ContactPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  usePageMeta({
    title: isEn
      ? 'Contact & quote — SELAH | Solutions Numériques (Libreville, Gabon)'
      : 'Contact & devis — SELAH | Solutions Numériques (Libreville, Gabon)',
    description: isEn
      ? 'Contact SELAH | Solutions Numériques by phone (074 21 58 62), WhatsApp (+241 74 21 58 62), or email (selahgabon@gmail.com) for your digital project in Gabon.'
      : 'Contactez SELAH | Solutions Numériques au 074 21 58 62, sur WhatsApp (+241 74 21 58 62) ou par e-mail à selahgabon@gmail.com pour votre projet numérique au Gabon.',
  });

  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service') || '';

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    whatsapp: '',
    serviceType: SERVICE_OPTIONS.some((o) => o.value === initialServiceParam)
      ? initialServiceParam
      : '',
    description: '',
    budget: '',
    timeline: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (
      initialServiceParam &&
      SERVICE_OPTIONS.some((o) => o.value === initialServiceParam)
    ) {
      setValues((prev) => ({ ...prev, serviceType: initialServiceParam }));
    }
  }, [initialServiceParam]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = isEn
        ? 'Please enter your name or company name.'
        : 'Veuillez indiquer votre nom ou celui de votre entreprise.';
    }

    if (values.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(values.email.trim())) {
        nextErrors.email = isEn
          ? 'The email address format looks invalid.'
          : 'Le format de l’adresse e-mail semble invalide.';
      }
    }

    const digits = values.whatsapp.replace(/\D/g, '');
    if (!values.whatsapp.trim()) {
      nextErrors.whatsapp = isEn
        ? 'Please enter your WhatsApp number.'
        : 'Veuillez indiquer votre numéro WhatsApp.';
    } else if (digits.length < 8) {
      nextErrors.whatsapp = isEn
        ? 'Please enter a valid WhatsApp number (at least 8 digits).'
        : 'Veuillez saisir un numéro WhatsApp valide (au moins 8 chiffres).';
    }

    if (!values.serviceType.trim()) {
      nextErrors.serviceType = isEn
        ? 'Please select the service you need.'
        : 'Veuillez sélectionner le type de prestation recherchée.';
    }

    if (!values.description.trim() || values.description.trim().length < 15) {
      nextErrors.description = isEn
        ? 'Briefly describe your project (at least 15 characters).'
        : 'Décrivez brièvement votre projet (au moins 15 caractères).';
    }

    return nextErrors;
  };

  const getServiceLabel = (val: string) => {
    const found = SERVICE_OPTIONS.find((o) => o.value === val);
    return found ? (isEn ? found.en : found.fr) : val;
  };

  const buildFormattedMessage = (data: FormValues): string => {
    const lines = isEn
      ? [
          `Hello ${COMPANY.fullName},`,
          '',
          'I would like to request a quote / discuss a project:',
          `• Name / Company: ${data.name.trim()}`,
          `• WhatsApp number: ${data.whatsapp.trim()}`,
        ]
      : [
          `Bonjour ${COMPANY.fullName},`,
          '',
          'Je souhaite obtenir un devis / échanger à propos d’un projet :',
          `• Nom / Entreprise : ${data.name.trim()}`,
          `• Numéro WhatsApp : ${data.whatsapp.trim()}`,
        ];

    if (data.email.trim()) {
      lines.push(`• ${isEn ? 'Email' : 'E-mail'} : ${data.email.trim()}`);
    }

    lines.push(
      `• ${isEn ? 'Service requested' : 'Prestation recherchée'} : ${getServiceLabel(
        data.serviceType
      )}`
    );

    if (data.budget.trim()) {
      lines.push(
        `• ${isEn ? 'Approximate budget' : 'Budget approximatif'} : ${data.budget.trim()}`
      );
    }

    if (data.timeline.trim()) {
      lines.push(
        `• ${isEn ? 'Preferred timeline' : 'Délai souhaité'} : ${data.timeline.trim()}`
      );
    }

    lines.push(
      '',
      isEn ? 'Project description:' : 'Description du projet :',
      data.description.trim()
    );

    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedMessage(null);
      return;
    }

    setPreparedMessage(buildFormattedMessage(values));
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const generatedWhatsAppUrl = preparedMessage
    ? buildWhatsAppUrl(preparedMessage) || COMPANY.whatsappUrl
    : null;
  const directWhatsAppUrl =
    buildWhatsAppUrl(
      isEn ? EN_COMPANY.defaultWhatsAppGreeting : COMPANY.defaultWhatsAppGreeting
    ) || COMPANY.whatsappUrl;

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#1E3A8A]/60 bg-gradient-to-br from-[#030712] via-[#06132E] to-[#0A1F44] py-16 lg:py-24">
        <div
          className="pointer-events-none absolute -top-24 left-1/4 h-[360px] w-[500px] rounded-full bg-[#0066FF]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#38BDF8]">
            {isEn ? 'Contact & quote' : 'Contact & devis'}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.1] text-[#FFFFFF]">
            {isEn ? 'Let’s talk about your project.' : 'Parlons de votre projet.'}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A7A7A7]">
            {isEn ? `Reach ${COMPANY.fullName} directly at ` : `Joignez directement ${COMPANY.fullName} au `}
            <a
              href={`tel:${COMPANY.phoneE164}`}
              className="font-mono tabular-nums text-[#38BDF8] underline decoration-[#38BDF8]/50 underline-offset-4 hover:text-[#FFFFFF]"
            >
              {COMPANY.phoneDisplay}
            </a>
            {isEn ? ', by email at ' : ', par e-mail à '}
            <a
              href={COMPANY.emailMailto}
              className="text-[#38BDF8] underline decoration-[#38BDF8]/50 underline-offset-4 hover:text-[#FFFFFF]"
            >
              {COMPANY.email}
            </a>
            {isEn
              ? ', or prepare your structured WhatsApp message below.'
              : ' ou préparez votre message WhatsApp structuré ci-dessous.'}
          </p>
        </div>
      </section>

      <section className="bg-[#060B18] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] p-6 sm:p-10"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#FFFFFF]"
                    >
                      {isEn ? 'Name or company' : 'Nom ou entreprise'}{' '}
                      <span className="text-[#38BDF8]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues({ ...values, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder={
                        isEn ? 'Full name or business' : 'Ex. Nom complet ou enseigne'
                      }
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-[#1E3A8A] bg-[#030712] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#A7A7A7]/50 focus:border-[#38BDF8] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#38BDF8]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-whatsapp"
                      className="block text-sm font-medium text-[#FFFFFF]"
                    >
                      {isEn ? 'WhatsApp number' : 'Numéro WhatsApp'}{' '}
                      <span className="text-[#38BDF8]">*</span>
                    </label>
                    <input
                      id="contact-whatsapp"
                      type="tel"
                      value={values.whatsapp}
                      onChange={(e) => {
                        setValues({ ...values, whatsapp: e.target.value });
                        if (errors.whatsapp)
                          setErrors({ ...errors, whatsapp: undefined });
                      }}
                      placeholder="Ex. +241 ..."
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-[#1E3A8A] bg-[#030712] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#A7A7A7]/50 focus:border-[#38BDF8] focus:outline-none"
                    />
                    {errors.whatsapp && (
                      <p className="mt-1.5 text-xs text-[#38BDF8]">{errors.whatsapp}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#FFFFFF]"
                    >
                      {isEn ? 'Email address' : 'Adresse e-mail'}{' '}
                      <span className="text-xs font-normal text-[#A7A7A7]">
                        {isEn ? '(optional)' : '(facultative)'}
                      </span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues({ ...values, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder={isEn ? 'you@example.com' : 'vous@exemple.com'}
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-[#1E3A8A] bg-[#030712] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#A7A7A7]/50 focus:border-[#38BDF8] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#38BDF8]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-medium text-[#FFFFFF]"
                    >
                      {isEn ? 'Service requested' : 'Type de prestation'}{' '}
                      <span className="text-[#38BDF8]">*</span>
                    </label>
                    <select
                      id="contact-service"
                      value={values.serviceType}
                      onChange={(e) => {
                        setValues({ ...values, serviceType: e.target.value });
                        if (errors.serviceType)
                          setErrors({ ...errors, serviceType: undefined });
                      }}
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-[#1E3A8A] bg-[#030712] px-4 py-2.5 text-sm text-[#FFFFFF] focus:border-[#38BDF8] focus:outline-none"
                    >
                      <option value="">
                        {isEn ? 'Select a service' : 'Sélectionner une prestation'}
                      </option>
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {isEn ? option.en : option.fr}
                        </option>
                      ))}
                    </select>
                    {errors.serviceType && (
                      <p className="mt-1.5 text-xs text-[#38BDF8]">
                        {errors.serviceType}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-description"
                    className="block text-sm font-medium text-[#FFFFFF]"
                  >
                    {isEn ? 'Project description' : 'Description du projet'}{' '}
                    <span className="text-[#38BDF8]">*</span>
                  </label>
                  <textarea
                    id="contact-description"
                    rows={5}
                    value={values.description}
                    onChange={(e) => {
                      setValues({ ...values, description: e.target.value });
                      if (errors.description)
                        setErrors({ ...errors, description: undefined });
                    }}
                    placeholder={
                      isEn
                        ? 'Briefly share your business, goals, and the features or visuals you need.'
                        : 'Expliquez brièvement votre activité, vos objectifs et les fonctionnalités ou supports souhaités.'
                    }
                    className="mt-2 w-full rounded-sm border border-[#1E3A8A] bg-[#030712] px-4 py-3 text-sm leading-relaxed text-[#FFFFFF] placeholder:text-[#A7A7A7]/50 focus:border-[#38BDF8] focus:outline-none"
                  />
                  {errors.description && (
                    <p className="mt-1.5 text-xs text-[#38BDF8]">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-sm font-medium text-[#FFFFFF]"
                    >
                      {isEn ? 'Approximate budget' : 'Budget approximatif'}{' '}
                      <span className="text-xs font-normal text-[#A7A7A7]">
                        {isEn ? '(optional)' : '(facultatif)'}
                      </span>
                    </label>
                    <input
                      id="contact-budget"
                      type="text"
                      value={values.budget}
                      onChange={(e) =>
                        setValues({ ...values, budget: e.target.value })
                      }
                      placeholder={isEn ? 'e.g. 50,000 FCFA' : 'Ex. 50 000 FCFA'}
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-[#1E3A8A] bg-[#030712] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#A7A7A7]/50 focus:border-[#38BDF8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-timeline"
                      className="block text-sm font-medium text-[#FFFFFF]"
                    >
                      {isEn ? 'Preferred timeline' : 'Délai souhaité'}{' '}
                      <span className="text-xs font-normal text-[#A7A7A7]">
                        {isEn ? '(optional)' : '(facultatif)'}
                      </span>
                    </label>
                    <input
                      id="contact-timeline"
                      type="text"
                      value={values.timeline}
                      onChange={(e) =>
                        setValues({ ...values, timeline: e.target.value })
                      }
                      placeholder={isEn ? 'e.g. 2 to 4 weeks' : 'Ex. 2 à 4 semaines'}
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-[#1E3A8A] bg-[#030712] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#A7A7A7]/50 focus:border-[#38BDF8] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm bg-[#0066FF] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF] sm:w-auto"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {isEn
                        ? 'Prepare my WhatsApp message'
                        : 'Préparer mon message WhatsApp'}
                    </span>
                  </button>
                </div>
              </form>

              {preparedMessage && generatedWhatsAppUrl && (
                <div
                  role="region"
                  aria-live="polite"
                  aria-label={
                    isEn ? 'Prepared WhatsApp message' : 'Message WhatsApp préparé'
                  }
                  className="mt-8 rounded-sm border border-[#0066FF] bg-[#0A0F1E] p-6 shadow-[0_0_24px_rgba(0,102,255,0.18)] sm:p-8"
                >
                  <h2 className="font-display text-2xl font-semibold text-[#38BDF8]">
                    {isEn
                      ? 'Message ready to send on WhatsApp'
                      : 'Message prêt à envoyer sur WhatsApp'}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#A7A7A7]">
                    {isEn
                      ? `Your inquiry has not been sent yet. Click below to open our official WhatsApp chat (${COMPANY.phoneDisplay}) with this message prefilled, then press Send in WhatsApp.`
                      : `Votre demande n’a pas encore été envoyée. Cliquez sur le bouton ci-dessous pour ouvrir la discussion officielle (${COMPANY.phoneDisplay}) avec ce message prérempli, puis appuyez sur Envoyer dans WhatsApp.`}
                  </p>

                  <pre className="mt-5 max-h-72 overflow-y-auto whitespace-pre-wrap rounded-sm border border-[#1E3A8A] bg-[#030712] p-4 font-sans text-sm leading-relaxed text-[#FFFFFF]/90">
                    {preparedMessage}
                  </pre>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={generatedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#0066FF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A75FF]"
                    >
                      <span>
                        {isEn
                          ? 'Open WhatsApp to send'
                          : 'Ouvrir WhatsApp pour envoyer'}
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#1E3A8A] bg-[#030712] px-6 py-3 text-sm font-medium text-[#38BDF8] transition-colors hover:border-[#0066FF] hover:text-[#FFFFFF]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
                          <span>{isEn ? 'Message copied' : 'Message copié'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
                          <span>{isEn ? 'Copy message' : 'Copier le message'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <aside className="space-y-10 lg:col-span-5">
              <div className="rounded-sm border border-[#1E3A8A] bg-[#0A0F1E] p-7 sm:p-9">
                <h2 className="font-display text-2xl font-semibold text-[#38BDF8]">
                  {isEn ? 'Official contact details' : 'Coordonnées officielles'}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A7A7A7]">
                  {isEn ? EN_COMPANY.availabilityNote : COMPANY.availabilityNote}
                </p>

                <div className="mt-8 divide-y divide-[#1E3A8A]/60 border-t border-[#1E3A8A]/60">
                  <div className="py-4">
                    <p className="text-xs font-semibold text-[#38BDF8]">
                      {isEn ? 'Business phone' : 'Téléphone professionnel'}
                    </p>
                    <a
                      href={`tel:${COMPANY.phoneE164}`}
                      className="mt-1 inline-flex items-center gap-2 font-mono text-sm tabular-nums text-[#FFFFFF] transition-colors hover:text-[#38BDF8]"
                    >
                      <Phone className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
                      <span>{COMPANY.phoneDisplay}</span>
                    </a>
                  </div>

                  <div className="py-4">
                    <p className="text-xs font-semibold text-[#38BDF8]">
                      {isEn ? 'Official WhatsApp' : 'WhatsApp officiel'}
                    </p>
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#38BDF8] transition-colors hover:text-[#FFFFFF]"
                    >
                      <span>
                        {isEn
                          ? `Message on WhatsApp (${COMPANY.phoneE164})`
                          : `Écrire sur WhatsApp (${COMPANY.phoneE164})`}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="py-4">
                    <p className="text-xs font-semibold text-[#38BDF8]">
                      {isEn ? 'Service area' : 'Zone d’activité'}
                    </p>
                    <p className="mt-1 text-sm text-[#FFFFFF]">
                      {isEn ? EN_COMPANY.zone : COMPANY.zone}
                    </p>
                  </div>

                  {SOCIAL_LINKS.map((item) => {
                    const hasUrl = item.url.trim().length > 0;
                    const isEmail = item.id === 'email';
                    const label =
                      isEn && item.id === 'email' ? 'Business email' : item.label;
                    return (
                      <div key={item.id} className="py-4">
                        <p className="text-xs font-semibold text-[#38BDF8]">
                          {label}
                        </p>
                        {hasUrl ? (
                          <a
                            href={item.url}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            className="mt-1 inline-flex items-center gap-1.5 break-all text-sm text-[#38BDF8] transition-colors hover:text-[#FFFFFF]"
                          >
                            {isEmail && (
                              <Mail
                                className="h-4 w-4 shrink-0 text-[#0066FF]"
                                aria-hidden="true"
                              />
                            )}
                            <span>{item.handle || label}</span>
                            {item.external && (
                              <ArrowUpRight
                                className="h-4 w-4 shrink-0 text-[#0066FF]"
                                aria-hidden="true"
                              />
                            )}
                          </a>
                        ) : (
                          <p className="mt-1 text-sm text-[#A7A7A7]/70">
                            {isEn ? 'To be added later' : item.pendingLabel}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
