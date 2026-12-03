import { useState, type ReactNode } from 'react';
import { WILTON } from '../config/broker';
import { trackWhatsAppClick } from '../lib/analytics';

interface AudienceCardItem {
  id: string;
  buttonId: string;
  tag: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
  analyticsOrigin: string;
  icon: ReactNode;
}

const buildWhatsAppUrl = (message: string): string =>
  `https://wa.me/${WILTON.whatsapp}?text=${encodeURIComponent(message)}`;

const AUDIENCE_CARDS: AudienceCardItem[] = [
  {
    id: 'mcmv',
    buttonId: 'btn-publico-mcmv',
    tag: 'MINHA CASA MINHA VIDA',
    title: 'Seu primeiro imóvel',
    description:
      'O sonho da casa própria pode estar mais próximo do que você imagina. Conheça as possibilidades de financiamento, subsídios e utilização do FGTS, conforme seu perfil.',
    ctaLabel: 'Quero conquistar meu imóvel',
    whatsappMessage:
      'Olá! Vim pelo site e gostaria de saber mais sobre Minha Casa Minha Vida.',
    analyticsOrigin: 'audience_mcmv',
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
        <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      </svg>
    ),
  },
  {
    id: 'medio-padrao',
    buttonId: 'btn-publico-medio-padrao',
    tag: 'MÉDIO PADRÃO',
    title: 'Viva uma nova fase',
    description:
      'Mais conforto, localização estratégica, lazer e qualidade de vida. Encontre um imóvel que acompanhe suas conquistas e os planos da sua família.',
    ctaLabel: 'Quero morar melhor',
    whatsappMessage:
      'Olá! Vim pelo site e gostaria de saber mais sobre imóveis de médio padrão.',
    analyticsOrigin: 'audience_medio_padrao',
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
        <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
        <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
        <path d="M10 6h4" />
        <path d="M10 10h4" />
        <path d="M10 14h4" />
        <path d="M10 18h4" />
      </svg>
    ),
  },
  {
    id: 'alto-padrao',
    buttonId: 'btn-publico-alto-padrao',
    tag: 'ALTO PADRÃO',
    title: 'Um novo conceito de exclusividade',
    description:
      'Imóveis selecionados para quem valoriza arquitetura, sofisticação, privacidade e experiências que vão além de morar.',
    ctaLabel: 'Conhecer imóveis exclusivos',
    whatsappMessage:
      'Olá! Vim pelo site e gostaria de saber mais sobre imóveis de alto padrão.',
    analyticsOrigin: 'audience_alto_padrao',
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 3h12l4 6-10 12L2 9Z" />
        <path d="M11 3 8 9l4 13 4-13-3-6" />
        <path d="M2 9h20" />
      </svg>
    ),
  },
  {
    id: 'investimento',
    buttonId: 'btn-publico-investimento',
    tag: 'INVESTIMENTO IMOBILIÁRIO',
    title: 'Transforme oportunidades em patrimônio',
    description:
      'Conheça lançamentos e oportunidades imobiliárias com potencial de valorização e geração de renda, avaliados de acordo com sua estratégia patrimonial.',
    ctaLabel: 'Quero investir em imóveis',
    whatsappMessage:
      'Olá! Vim pelo site e gostaria de saber mais sobre investimento imobiliário.',
    analyticsOrigin: 'audience_investimento',
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
];

const OBJECTIVE_OPTIONS = [
  'Comprar para morar',
  'Investir',
  'Vender',
  'Alugar',
] as const;

const PROFILE_OPTIONS = [
  'Minha Casa Minha Vida',
  'Médio padrão',
  'Alto padrão',
  'Ainda avaliando',
] as const;

const BUDGET_OPTIONS = [
  'Até R$ 300 mil',
  'R$ 300 a 500 mil',
  'R$ 500 mil a 1 milhão',
  'Acima de R$ 1 milhão',
  'Indefinido',
] as const;

interface OptionGroupProps {
  stepNumber: string;
  label: string;
  options: readonly string[];
  selected: string;
  showMissing: boolean;
  onSelect: (value: string) => void;
}

/**
 * Grupo de chips selecionáveis mobile-first para qualificação rápida.
 */
function OptionGroup({
  stepNumber,
  label,
  options,
  selected,
  showMissing,
  onSelect,
}: OptionGroupProps) {
  const isMissing = showMissing && !selected;

  return (
    <div
      className={`rounded-2xl p-4 transition-colors border ${
        isMissing
          ? 'bg-amber-400/10 border-amber-400/70'
          : 'bg-white/[0.04] border-white/10'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <p className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-black shrink-0">
            {stepNumber}
          </span>
          {label}
        </p>
        {isMissing && (
          <span className="text-[11px] font-semibold text-amber-300">
            Selecione uma opção
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((option) => {
          const isSelected = selected === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(isSelected ? '' : option)}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border text-left cursor-pointer active:scale-95 ${
                isSelected
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.35)] font-bold'
                  : 'bg-slate-900/70 text-slate-200 border-white/15 hover:bg-white/10 hover:border-amber-400/50 hover:text-white'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Seção dos quatro públicos + bloco de qualificação rápida para WhatsApp.
 */
export default function AudiencesSection() {
  const [objective, setObjective] = useState('');
  const [profile, setProfile] = useState('');
  const [budget, setBudget] = useState('');
  const [triedSubmit, setTriedSubmit] = useState(false);

  const selectedCount = [objective, profile, budget].filter(Boolean).length;
  const isComplete = selectedCount === 3;

  const qualificationMessage = `Olá, Wilton! Vim pelo site e gostaria de atendimento personalizado.\n• Objetivo: ${objective}\n• Perfil: ${profile}\n• Orçamento: ${budget}`;
  const qualificationWaUrl = buildWhatsAppUrl(qualificationMessage);

  const handleIncompleteClick = () => {
    setTriedSubmit(true);
  };

  const handleQualificationTrack = () => {
    trackWhatsAppClick('qualification_form', {
      objective,
      profile,
      budget,
    });
  };

  return (
    <section id="publicos" className="pt-14 pb-20 sm:pt-16 sm:pb-24 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-blue-700 text-xs sm:text-sm font-bold uppercase tracking-widest mb-3">
            Atendimento para cada momento
          </span>
          <h2
            className="text-3xl sm:text-4xl font-black text-slate-900 mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Cada objetivo merece o imóvel certo.
          </h2>
          <div className="section-divider mx-auto mb-5" />
          <p className="text-slate-600 max-w-2xl mx-auto text-base sm:text-lg">
            Descubra oportunidades imobiliárias que combinam com seu momento de vida.
          </p>
        </div>

        {/* 4 Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-14 sm:mb-16">
          {AUDIENCE_CARDS.map((card) => (
            <article
              key={card.id}
              className="group bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col shadow-sm hover:shadow-xl hover:border-slate-900/25 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300">
                  {card.icon}
                </div>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-slate-900 text-[10px] font-extrabold uppercase tracking-wider text-right leading-tight">
                  {card.tag}
                </span>
              </div>

              <h3 className="text-lg font-black text-slate-900 mb-2.5 leading-snug">
                {card.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed flex-1 mb-6">
                {card.description}
              </p>

              <a
                id={card.buttonId}
                href={buildWhatsAppUrl(card.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick(card.analyticsOrigin)}
                className="mt-auto inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-all duration-200 active:scale-95"
              >
                <span>{card.ctaLabel}</span>
                <svg
                  className="w-4 h-4 text-amber-400 shrink-0 group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </article>
          ))}
        </div>

        {/* Short Qualification Block */}
        <div
          id="qualificacao"
          className="scroll-mt-24 rounded-3xl p-6 sm:p-10 text-white shadow-2xl border border-white/10"
          style={{
            background: 'linear-gradient(135deg, #050d1a 0%, #0a1628 55%, #102040 100%)',
          }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <span className="inline-block text-amber-400 text-xs font-bold uppercase tracking-widest mb-2">
                Orientação rápida e personalizada
              </span>
              <h3
                className="text-2xl sm:text-3xl font-black text-white leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Qual imóvel combina com o seu momento?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl">
                Selecione 3 opções rápidas e receba uma orientação personalizada no WhatsApp.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start lg:self-auto px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 shrink-0">
              <span
                className={`w-2 h-2 rounded-full ${
                  isComplete ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              <span>{selectedCount} de 3 selecionadas</span>
            </div>
          </div>

          <div className="space-y-4">
            <OptionGroup
              stepNumber="1"
              label="Objetivo"
              options={OBJECTIVE_OPTIONS}
              selected={objective}
              showMissing={triedSubmit}
              onSelect={setObjective}
            />

            <OptionGroup
              stepNumber="2"
              label="Perfil do imóvel"
              options={PROFILE_OPTIONS}
              selected={profile}
              showMissing={triedSubmit}
              onSelect={setProfile}
            />

            <OptionGroup
              stepNumber="3"
              label="Faixa de orçamento"
              options={BUDGET_OPTIONS}
              selected={budget}
              showMissing={triedSubmit}
              onSelect={setBudget}
            />
          </div>

          <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-300" aria-live="polite">
              {isComplete ? (
                <span className="text-emerald-300 font-medium">
                  Perfil pronto! Clique ao lado para enviar suas preferências ao Wilton.
                </span>
              ) : triedSubmit ? (
                <span className="text-amber-300 font-semibold">
                  Selecione uma opção em cada um dos 3 passos acima para enviar no WhatsApp.
                </span>
              ) : (
                'Sem cadastro nem formulários longos — atendimento direto com Wilton Mendes.'
              )}
            </p>

            {isComplete ? (
              <a
                id="btn-qualificacao-whatsapp"
                href={qualificationWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleQualificationTrack}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm sm:text-base rounded-full transition-all duration-200 shadow-[0_0_25px_rgba(251,191,36,0.4)] hover:scale-[1.02] active:scale-95 shrink-0"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Enviar perfil no WhatsApp
              </a>
            ) : (
              <button
                id="btn-qualificacao-whatsapp"
                type="button"
                onClick={handleIncompleteClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white/10 hover:bg-white/15 text-slate-200 border border-white/20 font-bold text-sm sm:text-base rounded-full transition-all duration-200 cursor-pointer shrink-0"
              >
                <svg className="w-5 h-5 text-amber-400 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Enviar perfil no WhatsApp
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
