import { useEffect } from 'react';
import { SEO_CONFIG, resolveCanonicalUrl } from '../data/seo';

interface PageMetaOptions {
  title: string;
  description: string;
}

function setMetaTag(selector: string, attribute: 'content', value: string) {
  const tag = document.querySelector<HTMLMetaElement>(selector);
  if (tag) {
    tag.setAttribute(attribute, value);
  }
}

function ensureMetaName(name: string, content: string) {
  if (!content.trim()) return;
  let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.name = name;
    document.head.appendChild(tag);
  }
  tag.content = content;
}

export function usePageMeta({ title, description }: PageMetaOptions) {
  useEffect(() => {
    document.title = title;
    setMetaTag('meta[name="description"]', 'content', description);
    setMetaTag('meta[property="og:title"]', 'content', title);
    setMetaTag('meta[property="og:description"]', 'content', description);
    setMetaTag('meta[name="twitter:title"]', 'content', title);
    setMetaTag('meta[name="twitter:description"]', 'content', description);

    if (typeof window !== 'undefined') {
      const canonicalUrl = resolveCanonicalUrl(window.location.pathname);
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = canonicalUrl;
    }

    ensureMetaName(
      'google-site-verification',
      SEO_CONFIG.verification.googleSearchConsole
    );
    ensureMetaName('msvalidate.01', SEO_CONFIG.verification.bingWebmasterTools);
  }, [title, description]);
}
