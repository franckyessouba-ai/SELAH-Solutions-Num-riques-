import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  fallbackTitle: string;
}

export function SmartImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  priority = false,
  fallbackTitle,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#0A0F1E] ${containerClassName}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={className}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-[#0A0F1E] p-8 text-center"
        >
          <svg
            viewBox="0 0 64 64"
            className="mb-4 h-10 w-10 text-[#0066FF]"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="6"
              y="6"
              width="52"
              height="52"
              rx="10"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M18 44L28 32L36 40L46 24"
              stroke="#38BDF8"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="44" cy="18" r="2.5" fill="#0066FF" />
          </svg>
          <p className="font-display text-lg text-[#FFFFFF]">{fallbackTitle}</p>
        </div>
      )}
    </div>
  );
}
