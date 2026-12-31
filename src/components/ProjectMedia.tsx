import { ProjectItem } from '../data/projects';
import { SmartImage } from './SmartImage';

interface ProjectMediaProps {
  project: ProjectItem;
  containerClassName?: string;
  priority?: boolean;
}

function DestinaArtwork({ alt }: { alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0A0A0A]"
    >
      <svg
        viewBox="0 0 800 600"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="destina-glow" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#005BFF" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#00CFFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="600" fill="#0A0A0A" />
        <rect width="800" height="600" fill="url(#destina-glow)" />

        <g stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1">
          <line x1="200" y1="0" x2="200" y2="600" />
          <line x1="400" y1="0" x2="400" y2="600" />
          <line x1="600" y1="0" x2="600" y2="600" />
          <line x1="0" y1="150" x2="800" y2="150" />
          <line x1="0" y1="300" x2="800" y2="300" />
          <line x1="0" y1="450" x2="800" y2="450" />
        </g>

        <circle
          cx="345"
          cy="300"
          r="118"
          fill="none"
          stroke="#00CFFF"
          strokeWidth="1.5"
          strokeOpacity="0.72"
        />
        <circle
          cx="455"
          cy="300"
          r="118"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeOpacity="0.38"
        />
        <circle
          cx="400"
          cy="300"
          r="164"
          fill="none"
          stroke="#005BFF"
          strokeWidth="1"
          strokeDasharray="4 10"
          strokeOpacity="0.55"
        />

        <g stroke="#FFFFFF" strokeOpacity="0.95" strokeWidth="2.4" strokeLinecap="round">
          <line x1="400" y1="252" x2="400" y2="348" />
          <line x1="366" y1="286" x2="434" y2="286" />
        </g>
        <circle cx="400" cy="286" r="5" fill="#00CFFF" />

        <text
          x="400"
          y="518"
          textAnchor="middle"
          fill="#00CFFF"
          fontSize="13"
          letterSpacing="6"
          fontFamily="Plus Jakarta Sans, sans-serif"
          opacity="0.85"
        >
          DESTINA · ILLUSTRATION CONCEPTUELLE
        </text>
      </svg>
    </div>
  );
}

function ClientHubArtwork({ alt }: { alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0A0A0A]"
    >
      <svg
        viewBox="0 0 800 600"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="clienthub-glow" cx="56%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#005BFF" stopOpacity="0.2" />
            <stop offset="60%" stopColor="#00CFFF" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="600" fill="#0A0A0A" />
        <rect width="800" height="600" fill="url(#clienthub-glow)" />

        <rect
          x="130"
          y="108"
          width="540"
          height="356"
          rx="6"
          fill="#151515"
          stroke="#005BFF"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <line x1="130" y1="164" x2="670" y2="164" stroke="#FFFFFF" strokeOpacity="0.1" />
        <line x1="286" y1="164" x2="286" y2="464" stroke="#FFFFFF" strokeOpacity="0.1" />

        <rect x="162" y="198" width="90" height="10" rx="2" fill="#00CFFF" fillOpacity="0.8" />
        <rect x="162" y="226" width="72" height="7" rx="2" fill="#FFFFFF" fillOpacity="0.22" />
        <rect x="162" y="248" width="82" height="7" rx="2" fill="#FFFFFF" fillOpacity="0.16" />
        <rect x="162" y="270" width="60" height="7" rx="2" fill="#FFFFFF" fillOpacity="0.16" />
        <rect x="162" y="292" width="76" height="7" rx="2" fill="#FFFFFF" fillOpacity="0.12" />

        <rect x="318" y="196" width="100" height="64" rx="4" fill="#1C1C1C" stroke="#FFFFFF" strokeOpacity="0.1" />
        <rect x="432" y="196" width="100" height="64" rx="4" fill="#1C1C1C" stroke="#FFFFFF" strokeOpacity="0.1" />
        <rect x="546" y="196" width="92" height="64" rx="4" fill="#1C1C1C" stroke="#00CFFF" strokeOpacity="0.45" />
        <rect x="334" y="216" width="46" height="6" rx="2" fill="#A7A7A7" fillOpacity="0.5" />
        <rect x="334" y="232" width="66" height="10" rx="2" fill="#005BFF" fillOpacity="0.9" />
        <rect x="448" y="216" width="52" height="6" rx="2" fill="#A7A7A7" fillOpacity="0.5" />
        <rect x="448" y="232" width="58" height="10" rx="2" fill="#FFFFFF" fillOpacity="0.7" />
        <rect x="562" y="216" width="44" height="6" rx="2" fill="#A7A7A7" fillOpacity="0.5" />
        <rect x="562" y="232" width="52" height="10" rx="2" fill="#00CFFF" fillOpacity="0.9" />

        <g stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1">
          <line x1="318" y1="318" x2="638" y2="318" />
          <line x1="318" y1="362" x2="638" y2="362" />
          <line x1="318" y1="406" x2="638" y2="406" />
        </g>
        <circle cx="332" cy="300" r="5" fill="#00CFFF" />
        <rect x="350" y="296" width="132" height="7" rx="2" fill="#FFFFFF" fillOpacity="0.45" />
        <rect x="580" y="296" width="58" height="7" rx="2" fill="#005BFF" fillOpacity="0.85" />

        <circle cx="332" cy="342" r="5" fill="#FFFFFF" fillOpacity="0.5" />
        <rect x="350" y="338" width="160" height="7" rx="2" fill="#A7A7A7" fillOpacity="0.4" />
        <rect x="580" y="338" width="58" height="7" rx="2" fill="#FFFFFF" fillOpacity="0.25" />

        <circle cx="332" cy="386" r="5" fill="#005BFF" />
        <rect x="350" y="382" width="118" height="7" rx="2" fill="#FFFFFF" fillOpacity="0.38" />
        <rect x="580" y="382" width="58" height="7" rx="2" fill="#00CFFF" fillOpacity="0.7" />

        <text
          x="400"
          y="518"
          textAnchor="middle"
          fill="#00CFFF"
          fontSize="13"
          letterSpacing="6"
          fontFamily="Plus Jakarta Sans, sans-serif"
          opacity="0.85"
        >
          CLIENTHUB · ILLUSTRATION CONCEPTUELLE
        </text>
      </svg>
    </div>
  );
}

export function ProjectMedia({
  project,
  containerClassName = 'aspect-[4/3] w-full',
  priority = false,
}: ProjectMediaProps) {
  if (project.image) {
    return (
      <SmartImage
        src={project.image}
        alt={project.imageAlt}
        fallbackTitle={project.name}
        priority={priority}
        containerClassName={containerClassName}
        className="h-full w-full object-cover grayscale contrast-[1.08] brightness-[0.94] transition-transform duration-300 group-hover:scale-[1.02]"
      />
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0A0A0A] ${containerClassName}`}>
      {project.artworkVariant === 'destina' ? (
        <DestinaArtwork alt={project.imageAlt} />
      ) : (
        <ClientHubArtwork alt={project.imageAlt} />
      )}
    </div>
  );
}
