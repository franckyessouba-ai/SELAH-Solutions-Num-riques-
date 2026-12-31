import { useEffect } from 'react';

interface StructuredDataProps {
  id: string;
  data: Record<string, unknown>;
}

/**
 * Injecte et nettoie proprement un script JSON-LD Schema.org par route.
 */
export function StructuredData({ id, data }: StructuredDataProps) {
  const serialized = JSON.stringify(data);

  useEffect(() => {
    const scriptId = `jsonld-${id}`;
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.text = serialized;

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) {
        existing.remove();
      }
    };
  }, [id, serialized]);

  return null;
}
