import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Phone } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';
import { SOCIAL_LINKS } from '../data/socialLinks';
import { usePageMeta } from '../hooks/usePageMeta';

const SERVICE_OPTIONS = [
  'Création de site web',
  'Application ou solution numérique',
  'Identité visuelle et design graphique',
  'Communication digitale',
  'Pack identité digitale / Affiches',
  'Catalogue digital',
  'Autre besoin numérique',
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
  usePageMeta({
    title: 'Contact & devis — SELAH | Solutions Numériques (Libreville, Gabon)',
    description:
      'Contactez SELAH | Solutions Numériques au 074 21 58 62, sur WhatsApp (+241 74 21 58 62) ou par e-mail à selahgabon@gmail.com pour votre projet numérique au Gabon.',
  });

  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service') || '';

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    whatsapp: '',
    serviceType: SERVICE_OPTIONS.includes(initialServiceParam)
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
    if (initialServiceParam && SERVICE_OPTIONS.includes(initialServiceParam)) {
      setValues((prev) => ({ ...prev, serviceType: initialServiceParam }));
    }
  }, [initialServiceParam]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Veuillez indiquer votre nom ou celui de votre entreprise.';
    }

    if (values.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(values.email.trim())) {
        nextErrors.email = 'Le format de l’adresse e-mail semble invalide.';
      }
    }

    const digits = values.whatsapp.replace(/\D/g, '');
    if (!values.whatsapp.trim()) {
      nextErrors.whatsapp = 'Veuillez indiquer votre numéro WhatsApp.';
    } else if (digits.length < 8) {
      nextErrors.whatsapp =
        'Veuillez saisir un numéro WhatsApp valide (au moins 8 chiffres).';
    }

    if (!values.serviceType.trim()) {
      nextErrors.serviceType = 'Veuillez sélectionner le type de prestation recherchée.';
    }

    if (!values.description.trim() || values.description.trim().length < 15) {
      nextErrors.description =
        'Décrivez brièvement votre projet (au moins 15 caractères).';
    }

    return nextErrors;
  };

  const buildFormattedMessage = (data: FormValues): string => {
    const lines = [
      `Bonjour ${COMPANY.fullName},`,
      '',
      'Je souhaite obtenir un devis / échanger à propos d’un projet :',
      `• Nom / Entreprise : ${data.name.trim()}`,
      `• Numéro WhatsApp : ${data.whatsapp.trim()}`,
    ];

    if (data.email.trim()) {
      lines.push(`• E-mail : ${data.email.trim()}`);
    }

    lines.push(`• Prestation recherchée : ${data.serviceType}`);

    if (data.budget.trim()) {
      lines.push(`• Budget approximatif : ${data.budget.trim()}`);
    }

    if (data.timeline.trim()) {
      lines.push(`• Délai souhaité : ${data.timeline.trim()}`);
    }

    lines.push('', 'Description du projet :', data.description.trim());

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
    buildWhatsAppUrl(COMPANY.defaultWhatsAppGreeting) || COMPANY.whatsappUrl;

  return (
    <>
      <section className="border-b border-white/10 bg-[#050505] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#00CFFF]">
            Contact &amp; devis
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.1] text-[#FFFFFF]">
            Parlons de votre projet.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A7A7A7]">
            Joignez directement {COMPANY.fullName} au{' '}
            <a
              href={`tel:${COMPANY.phoneE164}`}
              className="font-mono tabular-nums text-[#FFFFFF] underline decoration-[#00CFFF]/50 underline-offset-4 hover:text-[#00CFFF]"
            >
              {COMPANY.phoneDisplay}
            </a>
            , par e-mail à{' '}
            <a
              href={COMPANY.emailMailto}
              className="text-[#FFFFFF] underline decoration-[#00CFFF]/50 underline-offset-4 hover:text-[#00CFFF]"
            >
              {COMPANY.email}
            </a>{' '}
            ou préparez votre message WhatsApp structuré ci-dessous.
          </p>
        </div>
      </section>

      <section className="bg-[#0C0C0C] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Formulaire */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 rounded-sm border border-white/10 bg-[#151515] p-6 sm:p-10"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#FFFFFF]"
                    >
                      Nom ou entreprise <span className="text-[#00CFFF]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues({ ...values, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Ex. Nom complet ou enseigne"
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#A7A7A7]/50 focus:border-[#00CFFF] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#00CFFF]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-whatsapp"
                      className="block text-sm font-medium text-[#FFFFFF]"
                    >
                      Numéro WhatsApp <span className="text-[#00CFFF]">*</span>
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
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#A7A7A7]/50 focus:border-[#00CFFF] focus:outline-none"
                    />
                    {errors.whatsapp && (
                      <p className="mt-1.5 text-xs text-[#00CFFF]">{errors.whatsapp}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#FFFFFF]"
                    >
                      Adresse e-mail{' '}
                      <span className="text-xs font-normal text-[#A7A7A7]">
                        (facultative)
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
                      placeholder="vous@exemple.com"
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#A7A7A7]/50 focus:border-[#00CFFF] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#00CFFF]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-medium text-[#FFFFFF]"
                    >
                      Type de prestation <span className="text-[#00CFFF]">*</span>
                    </label>
                    <select
                      id="contact-service"
                      value={values.serviceType}
                      onChange={(e) => {
                        setValues({ ...values, serviceType: e.target.value });
                        if (errors.serviceType)
                          setErrors({ ...errors, serviceType: undefined });
                      }}
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#FFFFFF] focus:border-[#00CFFF] focus:outline-none"
                    >
                      <option value="">Sélectionner une prestation</option>
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.serviceType && (
                      <p className="mt-1.5 text-xs text-[#00CFFF]">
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
                    Description du projet <span className="text-[#00CFFF]">*</span>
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
                    placeholder="Expliquez brièvement votre activité, vos objectifs et les fonctionnalités ou supports souhaités."
                    className="mt-2 w-full rounded-sm border border-white/15 bg-[#050505] px-4 py-3 text-sm leading-relaxed text-[#FFFFFF] placeholder:text-[#A7A7A7]/50 focus:border-[#00CFFF] focus:outline-none"
                  />
                  {errors.description && (
                    <p className="mt-1.5 text-xs text-[#00CFFF]">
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
                      Budget approximatif{' '}
                      <span className="text-xs font-normal text-[#A7A7A7]">
                        (facultatif)
                      </span>
                    </label>
                    <input
                      id="contact-budget"
                      type="text"
                      value={values.budget}
                      onChange={(e) =>
                        setValues({ ...values, budget: e.target.value })
                      }
                      placeholder="Ex. 50 000 FCFA"
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#A7A7A7]/50 focus:border-[#00CFFF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-timeline"
                      className="block text-sm font-medium text-[#FFFFFF]"
                    >
                      Délai souhaité{' '}
                      <span className="text-xs font-normal text-[#A7A7A7]">
                        (facultatif)
                      </span>
                    </label>
                    <input
                      id="contact-timeline"
                      type="text"
                      value={values.timeline}
                      onChange={(e) =>
                        setValues({ ...values, timeline: e.target.value })
                      }
                      placeholder="Ex. 2 à 4 semaines"
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#A7A7A7]/50 focus:border-[#00CFFF] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm bg-[#005BFF] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF] sm:w-auto"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Préparer mon message WhatsApp</span>
                  </button>
                </div>
              </form>

              {preparedMessage && generatedWhatsAppUrl && (
                <div
                  role="region"
                  aria-live="polite"
                  aria-label="Message WhatsApp préparé"
                  className="mt-8 rounded-sm border border-[#005BFF]/50 bg-[#151515] p-6 sm:p-8"
                >
                  <h2 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                    Message prêt à envoyer sur WhatsApp
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#A7A7A7]">
                    Votre demande n’a pas encore été envoyée. Cliquez sur le bouton
                    ci-dessous pour ouvrir la discussion officielle ({COMPANY.phoneDisplay})
                    avec ce message prérempli, puis appuyez sur Envoyer dans WhatsApp.
                  </p>

                  <pre className="mt-5 max-h-72 overflow-y-auto whitespace-pre-wrap rounded-sm border border-white/10 bg-[#050505] p-4 font-sans text-sm leading-relaxed text-[#FFFFFF]/90">
                    {preparedMessage}
                  </pre>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={generatedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#005BFF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1A6EFF]"
                    >
                      <span>Ouvrir WhatsApp pour envoyer</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-white/20 px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#00CFFF] hover:text-[#00CFFF]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#00CFFF]" aria-hidden="true" />
                          <span>Message copié</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copier le message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Coordonnées officielles */}
            <aside className="space-y-10 lg:col-span-5">
              <div className="rounded-sm border border-white/10 bg-[#151515] p-7 sm:p-9">
                <h2 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                  Coordonnées officielles
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A7A7A7]">
                  {COMPANY.availabilityNote}
                </p>

                <div className="mt-8 divide-y divide-white/10 border-t border-white/10">
                  <div className="py-4">
                    <p className="text-xs font-semibold text-[#00CFFF]">
                      Téléphone professionnel
                    </p>
                    <a
                      href={`tel:${COMPANY.phoneE164}`}
                      className="mt-1 inline-flex items-center gap-2 font-mono text-sm tabular-nums text-[#FFFFFF] transition-colors hover:text-[#00CFFF]"
                    >
                      <Phone className="h-4 w-4 text-[#00CFFF]" aria-hidden="true" />
                      <span>{COMPANY.phoneDisplay}</span>
                    </a>
                  </div>

                  <div className="py-4">
                    <p className="text-xs font-semibold text-[#00CFFF]">
                      WhatsApp officiel
                    </p>
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#FFFFFF] transition-colors hover:text-[#00CFFF]"
                    >
                      <span>Écrire sur WhatsApp ({COMPANY.phoneE164})</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="py-4">
                    <p className="text-xs font-semibold text-[#00CFFF]">
                      Zone d’activité
                    </p>
                    <p className="mt-1 text-sm text-[#FFFFFF]">{COMPANY.zone}</p>
                  </div>

                  {SOCIAL_LINKS.map((item) => {
                    const hasUrl = item.url.trim().length > 0;
                    const isEmail = item.id === 'email';
                    return (
                      <div key={item.id} className="py-4">
                        <p className="text-xs font-semibold text-[#00CFFF]">
                          {item.label}
                        </p>
                        {hasUrl ? (
                          <a
                            href={item.url}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            className="mt-1 inline-flex items-center gap-1.5 break-all text-sm text-[#FFFFFF] transition-colors hover:text-[#00CFFF]"
                          >
                            {isEmail && (
                              <Mail
                                className="h-4 w-4 shrink-0 text-[#00CFFF]"
                                aria-hidden="true"
                              />
                            )}
                            <span>{item.handle || item.label}</span>
                            {item.external && (
                              <ArrowUpRight
                                className="h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </a>
                        ) : (
                          <p className="mt-1 text-sm text-[#A7A7A7]/70">
                            {item.pendingLabel}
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
