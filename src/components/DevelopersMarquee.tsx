import { useEffect, useRef, useState } from 'react';
import { PARTNERS, type PartnerItem } from '../data/partners';

interface PartnerPillProps {
  partner: PartnerItem;
}

/**
 * Pill individual do carrossel com fallback tipográfico elegante quando o arquivo de logo ainda não existe.
 */
function PartnerPill({ partner }: PartnerPillProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [imgStatus, setImgStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      setImgStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
    }
  }, [partner.logoSrc]);

  const showLogo = imgStatus === 'loaded';

  return (
    <div className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-slate-200/90 shadow-xs hover:border-amber-400/70 hover:shadow-md transition-all duration-300 shrink-0 select-none">
      {imgStatus !== 'error' && (
        <img
          ref={imgRef}
          src={partner.logoSrc}
          alt={`${partner.name} — ${partner.category}`}
          loading="eager"
          decoding="async"
          onLoad={() => setImgStatus('loaded')}
          onError={() => setImgStatus('error')}
          className={
            showLogo
              ? 'h-7 md:h-8 w-auto object-contain grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition duration-300 shrink-0'
              : 'absolute w-px h-px opacity-0 pointer-events-none'
          }
        />
      )}

      {!showLogo && (
        <span
          className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200/80 text-slate-600 group-hover:bg-slate-900 group-hover:text-amber-400 group-hover:border-slate-900 flex items-center justify-center transition-colors duration-300 shrink-0"
          aria-hidden="true"
        >
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
            <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
            <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
            <path d="M10 6h4" />
            <path d="M10 10h4" />
            <path d="M10 14h4" />
          </svg>
        </span>
      )}

      <div className="flex items-baseline gap-2 whitespace-nowrap">
        <span className="text-xs sm:text-sm font-bold text-slate-800 tracking-tight">
          {partner.name}
        </span>
        <span className="text-[10px] font-medium text-slate-400 hidden sm:inline">
          · {partner.category}
        </span>
      </div>
    </div>
  );
}

/**
 * Faixa de carrossel contínuo (marquee) com construtoras, incorporadoras e programas habitacionais.
 */
export default function DevelopersMarquee() {
  return (
    <section
      aria-label="Construtoras e programas habitacionais em Manaus"
      className="bg-slate-50/70 border-b border-slate-200/80 py-6 md:py-7 overflow-x-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-center uppercase text-[11px] tracking-[0.18em] text-slate-500 font-medium mb-4 md:mb-5 px-4">
          EMPREENDIMENTOS DAS PRINCIPAIS CONSTRUTORAS E PROGRAMAS EM MANAUS
        </p>

        <div className="marquee-viewport">
          <div className="marquee-track">
            <div className="flex shrink-0 items-center gap-3.5 sm:gap-5 pr-3.5 sm:pr-5">
              {PARTNERS.map((partner) => (
                <PartnerPill key={partner.name} partner={partner} />
              ))}
            </div>

            <div
              className="marquee-track-duplicate flex shrink-0 items-center gap-3.5 sm:gap-5 pr-3.5 sm:pr-5"
              aria-hidden="true"
            >
              {PARTNERS.map((partner) => (
                <PartnerPill key={`dup-${partner.name}`} partner={partner} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
