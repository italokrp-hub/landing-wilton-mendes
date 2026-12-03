import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FAQ_ITEMS } from '../data/faq';
import { WILTON } from '../config/broker';
import { trackWhatsAppClick } from '../lib/analytics';
import { usePageMeta } from '../lib/seo';
import AudiencesSection from '../components/AudiencesSection';
import DevelopersMarquee from '../components/DevelopersMarquee';

// ── Constants ─────────────────────────────────────────────────────────────────
const CURRENT_YEAR = 2026;
const WA_NUMBER = WILTON.whatsapp;
const WA_BASE   = `https://wa.me/${WA_NUMBER}`;

const waLink = (msg: string) =>
  `${WA_BASE}?text=${encodeURIComponent(msg)}`;

const WA_MSG_GERAL     = waLink('Olá, Wilton! Vi seu site e gostaria de uma consultoria imobiliária em Manaus.');
const WA_MSG_COMPRA    = waLink('Olá, Wilton! Gostaria de ajuda para *comprar ou vender* um imóvel em Manaus. Pode me orientar?');

const WA_MSG_FINANC    = waLink('Olá, Wilton! Quero descobrir meu potencial de compra e saber mais sobre *financiamento imobiliário* em Manaus.');
const WA_MSG_REGULAR   = waLink('Olá, Wilton! Preciso de orientação sobre *regularização e documentação* de imóvel. Pode me ajudar?');
const WA_MSG_ADMIN     = waLink('Olá, Wilton! Quero saber mais sobre *administração do meu imóvel*. Pode me orientar?');
const WA_MSG_AGENDAR   = waLink('Olá, Wilton! Gostaria de *agendar uma consultoria* presencial ou online. Qual sua disponibilidade?');

// ── Intersection Observer hook ────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ── Stars ─────────────────────────────────────────────────────────────────────
function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// ── WhatsApp floating button ──────────────────────────────────────────────────
function WhatsAppFAB() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href={WA_MSG_GERAL}
      target="_blank"
      rel="noopener noreferrer"
      id="btn-whatsapp-fab"
      aria-label="Falar com Wilton no WhatsApp"
      onClick={() => trackWhatsAppClick('floating_fab')}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.6s ease' }}
    >
      {/* Label bubble */}
      <span className="hidden sm:block bg-white text-slate-800 text-sm font-semibold px-4 py-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
        Falar com Wilton
      </span>
      {/* Button */}
      <div className="relative wa-ring">
        <div className="w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl animate-wa-bounce transition-colors duration-200">
          <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </div>
      </div>
    </a>
  );
}

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const navItems = [
    { label: 'Sobre', id: 'sobre' },
    { label: 'Serviços', id: 'servicos' },
    { label: 'Depoimentos', id: 'depoimentos' },
    { label: 'Dúvidas', id: 'faq' },
    { label: 'Localização', id: 'localizacao' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
          <img
            src="/images/wilton.jpg"
            alt="Wilton Mendes, especialista em negócios imobiliários em Manaus"
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover object-top border-2 border-amber-400 shrink-0"
          />
          <div className="text-left min-w-0">
            <p className={`text-[11px] sm:text-xs font-black uppercase tracking-tight leading-tight transition-colors ${scrolled ? 'text-slate-900' : 'text-white'}`}>
              WILTON MENDES — NEGÓCIOS IMOBILIÁRIOS
            </p>
            <p className={`text-[10px] font-medium leading-tight mt-0.5 hidden sm:block transition-colors ${scrolled ? 'text-slate-500' : 'text-white/80'}`}>
              Do primeiro imóvel aos grandes investimentos.
            </p>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center md:gap-5 lg:gap-7 shrink-0">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`nav-link transition-colors ${scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-white/80 hover:text-white'}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href={WA_MSG_GERAL}
            target="_blank"
            rel="noopener noreferrer"
            id="btn-header-whatsapp"
            onClick={() => trackWhatsAppClick('navbar_desktop')}
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white text-sm font-bold rounded-full transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-slate-700' : 'text-white'}`}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-sm border-t border-slate-100 animate-slide-down">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-left text-slate-700 font-medium px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors"
              >
                {item.label}
              </button>
            ))}
            <a
              href={WA_MSG_GERAL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('navbar_mobile')}
              className="flex items-center justify-center gap-2 mt-2 px-5 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

// ── Hero Section ──────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-start overflow-hidden"
    >
      {/* Background Image: Modern Building with Pool & Palms */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1920&q=80"
          alt="Condomínio residencial de alto padrão com piscina e área de lazer em Manaus - AM"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
        />
        {/* Soft Shading Overlay: Darker on text area (left/top), lighter on building & pool (right/bottom) */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-slate-950/40 md:bg-gradient-to-r md:from-slate-950/90 md:via-slate-950/65 md:to-slate-950/20" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-28 lg:py-36 flex flex-col lg:flex-row items-center justify-between gap-12 w-full">
        
        {/* Main Left Text Block (Reference Style Typography) */}
        <div className="flex-1 text-left flex flex-col items-start max-w-2xl">
          
          {/* Top Tag / Sub-header */}
          <span className="text-amber-400 font-bold uppercase tracking-widest text-xs sm:text-sm mb-3 drop-shadow">
            ESPECIALISTA EM NEGÓCIOS IMOBILIÁRIOS EM MANAUS
          </span>

          {/* Main Impact Headline */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white tracking-tight leading-[1.03] mb-6 drop-shadow-xl"
            style={{ fontFamily: "'Oswald', sans-serif" }}
          >
            Seu próximo imóvel começa com a escolha certa.
          </h1>

          {/* Subtitle / Body text */}
          <p className="text-base sm:text-lg text-slate-100 font-normal leading-relaxed mb-6 max-w-xl drop-shadow">
            Encontre oportunidades para conquistar seu primeiro imóvel, elevar seu padrão de vida ou investir em patrimônio. Conte com uma consultoria imobiliária personalizada em Manaus, alinhada aos seus objetivos.
          </p>

          {/* Meta line */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold text-slate-200 mb-8 bg-slate-900/70 backdrop-blur-md px-4 py-2.5 rounded-2xl sm:rounded-full border border-white/10 shadow-lg">
            <span className="inline-flex items-center gap-1.5 text-amber-400">
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              5,0 no Google
            </span>
            <span className="text-slate-400" aria-hidden="true">•</span>
            <span>39 avaliações</span>
            <span className="text-slate-400" aria-hidden="true">•</span>
            <span className="text-amber-300 font-semibold">Atendimento Personalizado</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            {/* Primary CTA */}
            <a
              href={WA_MSG_AGENDAR}
              target="_blank"
              rel="noopener noreferrer"
              id="btn-hero-agendar"
              onClick={() => trackWhatsAppClick('hero_cta')}
              className="flex items-center justify-center gap-3 px-8 py-4 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-base sm:text-lg rounded-full transition-all duration-300 shadow-[0_0_25px_rgba(251,191,36,0.5)] hover:shadow-[0_0_35px_rgba(251,191,36,0.7)] hover:scale-105 active:scale-95"
            >
              <svg className="w-6 h-6 text-slate-950 animate-wa-bounce" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Encontre seu imóvel ideal
            </a>

            {/* Secondary Floating White Pill CTA */}
            <a
              href="#servicos"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-slate-100 text-slate-900 font-bold text-base rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 border border-slate-200"
            >
              <svg className="w-5 h-5 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
              Conheça meus serviços
            </a>
          </div>

        </div>

        {/* Floating Mini Profile Desktop */}
        <div className="hidden lg:block">
          <div className="relative p-6 bg-slate-950/70 backdrop-blur-xl border border-white/15 rounded-3xl shadow-2xl w-72">
             <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-amber-400/30 to-blue-500/30 blur-xl opacity-60" />
             <div className="relative flex flex-col items-center">
                <img
                  src="/images/wilton.jpg"
                  alt="Wilton Mendes, especialista em negócios imobiliários em Manaus"
                  width={128}
                  height={128}
                  decoding="async"
                  className="w-32 h-32 rounded-full object-cover border-4 border-amber-400/80 shadow-xl mb-4"
                />
                <p className="text-white font-black text-xl flex items-center gap-1.5">
                  Wilton Mendes
                  <svg className="w-5 h-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </p>
                <p className="text-slate-200 text-sm mb-4 text-center font-medium">Especialista Imobiliário<br/>em Manaus</p>
                <div className="w-full h-px bg-white/15 mb-4" />
                <div className="grid grid-cols-2 gap-3 w-full">
                  <div className="flex flex-col items-center text-center">
                    <svg className="w-5 h-5 text-amber-400 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 3v18h18" />
                      <path d="m19 9-5 5-4-4-3 3" />
                    </svg>
                    <p className="text-[10px] text-slate-200 uppercase tracking-wider font-semibold leading-tight">Inteligência de Mercado</p>
                  </div>
                  <div className="flex flex-col items-center text-center border-l border-white/15 pl-3">
                    <svg className="w-5 h-5 text-amber-400 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <polyline points="16 11 18 13 22 9" />
                    </svg>
                    <p className="text-[10px] text-slate-200 uppercase tracking-wider font-semibold leading-tight">Atendimento consultivo</p>
                  </div>
                </div>
             </div>
          </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-60 z-10 pointer-events-none">
        <span className="text-white text-[10px] uppercase tracking-widest font-semibold drop-shadow">Descubra</span>
        <svg className="w-4 h-4 text-white drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}

// ── Trust Bar ─────────────────────────────────────────────────────────────────
function TrustBar() {
  const { ref, inView } = useInView();
  const stats = [
    {
      value: '5,0',
      label: 'Avaliação Google',
      icon: (
        <svg className="w-6 h-6 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
    },
    {
      value: '39',
      label: 'Avaliações de clientes',
      icon: (
        <svg className="w-6 h-6 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      value: WILTON.creci,
      label: 'Corretor credenciado',
      icon: (
        <svg className="w-6 h-6 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      value: 'Manaus',
      label: 'Especialista local',
      icon: (
        <svg className="w-6 h-6 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
  ];
  return (
    <section className="bg-slate-900 py-10 border-t border-white/10">
      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col items-center text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: `${i * 120}ms` }}
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-400/10 border border-amber-400/25 flex items-center justify-center mb-3">
              {s.icon}
            </div>
            <p className="text-xl sm:text-2xl font-black text-white leading-tight">{s.value}</p>
            <p className="text-slate-300 text-xs sm:text-sm font-medium mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Services Section ──────────────────────────────────────────────────────────
function ServicesSection() {
  const { ref, inView } = useInView();

  const services = [
    {
      id: 'compra-venda',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      ),
      title: 'Compra e venda',
      description: 'Do primeiro imóvel às propriedades de alto padrão, encontre oportunidades alinhadas ao seu perfil, orçamento e estilo de vida. Conte com acompanhamento personalizado durante toda a negociação.',
      cta: WA_MSG_COMPRA,
      ctaLabel: 'Quero comprar ou vender',
      color: '#0a1628',
    },
    {
      id: 'financiamento',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Financiamento imobiliário',
      description: 'Descubra seu potencial de compra, conheça as possibilidades de financiamento, utilização do FGTS e programas habitacionais como o Minha Casa Minha Vida. Receba orientação para encontrar condições compatíveis com seu perfil financeiro.',
      cta: WA_MSG_FINANC,
      ctaLabel: 'Descobrir meu potencial de compra',
      color: '#1d4ed8',
    },
    {
      id: 'regularizacao',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
      title: 'Regularização e documentação',
      description: 'Orientação documental e acompanhamento das etapas necessárias para uma negociação imobiliária mais transparente, organizada e segura.',
      cta: WA_MSG_REGULAR,
      ctaLabel: 'Preciso de orientação',
      color: '#065f46',
    },
    {
      id: 'administracao',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
        </svg>
      ),
      title: 'Administração de imóveis',
      description: 'Soluções para proprietários e investidores que desejam administrar seus imóveis com praticidade, organização e acompanhamento profissional.',
      cta: WA_MSG_ADMIN,
      ctaLabel: 'Quero administrar meu imóvel',
      color: '#7c3aed',
    },
  ];

  return (
    <section id="servicos" className="py-24 bg-slate-50 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-blue-600 text-sm font-bold uppercase tracking-widest mb-3">O que faço por você</span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Serviços Especializados
          </h2>
          <p className="text-slate-800 font-bold text-lg sm:text-xl mb-4">
            Soluções imobiliárias para cada momento da sua vida.
          </p>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-slate-600 max-w-2xl mx-auto text-base sm:text-lg">
            Seja para conquistar seu primeiro imóvel, mudar para um endereço mais sofisticado, vender ou investir, ofereço uma consultoria personalizada para transformar seus objetivos em boas decisões imobiliárias.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div
              key={s.id}
              className={`service-card bg-white rounded-2xl border border-slate-100 p-6 flex flex-col transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 120 + 200}ms` }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-white"
                style={{ background: s.color }}
              >
                {s.icon}
              </div>
              <h3 className="text-base font-black text-slate-900 mb-3">{s.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed flex-1">{s.description}</p>
              <a
                href={s.cta}
                target="_blank"
                rel="noopener noreferrer"
                id={`btn-servico-${s.id}`}
                onClick={() => trackWhatsAppClick(`service_${s.id}`)}
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold transition-colors"
                style={{ color: s.color }}
              >
                {s.ctaLabel}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

// ── About Section ─────────────────────────────────────────────────────────────
function AboutSection() {
  const { ref, inView } = useInView();

  const highlights = [
    {
      title: 'Credibilidade comprovada',
      desc: 'Reconhecimento de clientes que confiaram no meu trabalho.',
      icon: (
        <svg className="w-5 h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      ),
    },
    {
      title: 'Inteligência imobiliária',
      desc: 'Análise de mercado para identificar oportunidades alinhadas aos seus objetivos.',
      icon: (
        <svg className="w-5 h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      ),
    },
    {
      title: 'Atendimento personalizado',
      desc: 'Uma consultoria que respeita seu perfil, orçamento e momento de vida.',
      icon: (
        <svg className="w-5 h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <polyline points="16 11 18 13 22 9" />
        </svg>
      ),
    },
    {
      title: 'Ética e transparência',
      desc: 'Clareza, responsabilidade e profissionalismo em cada etapa da negociação.',
      icon: (
        <svg className="w-5 h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
  ];

  return (
    <section id="sobre" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Photo side */}
          <div className={`relative transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div
              className="absolute -inset-4 rounded-3xl opacity-20"
              style={{ background: 'linear-gradient(135deg, #0a1628, #3b82f6)', filter: 'blur(32px)' }}
            />
            <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl">
              <img
                src="/images/wilton.jpg"
                alt="Wilton Mendes — Corretor e Especialista Imobiliário em Manaus (CRECI-AM 7473)"
                loading="lazy"
                decoding="async"
                className="w-full h-96 object-cover object-top"
              />
              {/* Overlay badge */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/90 to-transparent p-6">
                <p className="text-white font-black text-lg">Wilton Mendes</p>
                <p className="text-slate-200 text-sm">Corretor e Especialista Imobiliário</p>
                <div className="flex items-center gap-2 mt-2">
                  <Stars />
                  <span className="text-amber-400 font-bold text-sm">5.0 no Google</span>
                </div>
              </div>
            </div>

            {/* Floating experience badge */}
            <div className="absolute -top-3.5 right-3 sm:-right-3 bg-slate-900/95 backdrop-blur-md text-white rounded-xl shadow-lg border border-white/10 px-3.5 py-2 flex items-center gap-2.5 z-10 transition-transform duration-300 hover:scale-105">
              <div className="w-7 h-7 rounded-lg bg-amber-400/10 border border-amber-400/25 flex items-center justify-center shrink-0">
                <svg className="w-3.5 h-3.5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 3h12l4 6-10 12L2 9Z" />
                  <path d="M11 3 8 9l4 13 4-13-3-6" />
                  <path d="M2 9h20" />
                </svg>
              </div>
              <div className="leading-tight text-left">
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">Atendimento</p>
                <p className="text-xs font-bold text-white tracking-wide">Personalizado</p>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <span className="inline-block text-blue-600 text-sm font-bold uppercase tracking-widest mb-3">Conheça seu especialista</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4 leading-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Mais que imóveis, boas decisões para o seu futuro
            </h2>
            <div className="section-divider mb-6" />
            <p className="text-slate-600 leading-relaxed mb-4">
              Como corretor de imóveis em Manaus, credenciado pelo {WILTON.creci}, meu propósito é conectar pessoas às oportunidades certas, seja na conquista do primeiro imóvel, na busca por mais qualidade de vida, na aquisição de propriedades exclusivas ou na construção de patrimônio por meio de investimentos imobiliários.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              Acredito que cada cliente possui objetivos, necessidades e momentos de vida diferentes. Por isso, meu atendimento é baseado em conhecimento de mercado, transparência, estratégia e acompanhamento personalizado.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Mais do que intermediar negociações, meu compromisso é ajudar você a tomar decisões imobiliárias com confiança e segurança, do primeiro atendimento à entrega das chaves.
            </p>

            {/* Highlights / Differentiators grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((h) => (
                <div key={h.title} className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shrink-0">
                    {h.icon}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{h.title}</p>
                    <p className="text-slate-600 text-xs leading-relaxed mt-0.5">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={WA_MSG_AGENDAR}
              target="_blank"
              rel="noopener noreferrer"
              id="btn-sobre-agendar"
              onClick={() => trackWhatsAppClick('about_cta')}
              className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl transition-all duration-200 hover:shadow-xl hover:scale-105 active:scale-95"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              Falar com Wilton
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Reviews Section ───────────────────────────────────────────────────────────
function ReviewsSection() {
  const { ref, inView } = useInView();

  const reviews = [
    {
      name: 'Lília Bindá',
      initials: 'LB',
      color: '#0a1628',
      time: 'há 2 meses',
      text: 'Profissional dedicado, confiável e muito gentil. Esclareceu todas as dúvidas com muita paciência e atenção, oferecendo o melhor atendimento. Recomendo a todos!',
    },
    {
      name: 'Emanuella Braga',
      initials: 'EB',
      color: '#1d4ed8',
      time: 'há 3 meses',
      text: 'Profissional excelente, super atencioso e encontrou exatamente o imóvel que eu queria. Muito honesto e transparente em todo o processo. Nota 10!',
    },
    {
      name: 'Moises Lopes Medeiros',
      initials: 'ML',
      color: '#065f46',
      time: 'há 4 meses',
      text: 'Nota 10, trabalho ágil, transparente e extremamente eficiente. Conduziu todo o processo com maestria e profissionalismo. Ótimo atendimento!',
    },
    {
      name: 'Italo Kaique',
      initials: 'IK',
      color: '#7c3aed',
      time: 'há 5 meses',
      text: 'Sem dúvidas o melhor profissional da cidade! Sempre com ótimas indicações de imóveis e atendimento personalizado. Superou todas as minhas expectativas.',
    },
  ];

  return (
    <section id="depoimentos" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-blue-600 text-sm font-bold uppercase tracking-widest mb-3">Histórias reais. Conquistas reais.</span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            A confiança de quem já escolheu meu trabalho
          </h2>
          <div className="section-divider mx-auto mb-6" />

          {/* Aggregate score */}
          <div className="inline-flex items-center gap-4 bg-white border border-slate-100 shadow-sm px-6 py-4 rounded-2xl">
            <div className="text-center">
              <p className="text-5xl font-black text-slate-900 leading-none">5.0</p>
              <Stars />
              <p className="text-slate-500 text-xs font-medium mt-1">39 avaliações</p>
            </div>
            <div className="h-14 w-px bg-slate-100" />
            <div className="text-left">
              {[5,4,3,2,1].map(n => (
                <div key={n} className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-slate-500 w-2">{n}</span>
                  <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full"
                      style={{ width: n === 5 ? '100%' : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((r, i) => (
            <div
              key={i}
              className={`review-card bg-white rounded-2xl border border-slate-100 p-6 flex flex-col transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 120 + 200}ms` }}
            >
              {/* Google logo + stars */}
              <div className="flex items-center justify-between mb-4">
                <Stars />
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </div>

              {/* Quote */}
              <p className="text-slate-600 text-sm leading-relaxed flex-1 italic">
                "{r.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-slate-50">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ background: r.color }}
                >
                  {r.initials}
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{r.name}</p>
                  <p className="text-slate-400 text-xs">{r.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href={WA_MSG_AGENDAR}
            target="_blank"
            rel="noopener noreferrer"
            id="btn-reviews-cta"
            onClick={() => trackWhatsAppClick('reviews_cta')}
            className="inline-flex items-center gap-3 px-10 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl transition-all duration-200 hover:shadow-xl hover:scale-105 active:scale-95"
          >
            Quero dar meu próximo passo
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}

// ── Location & Contact Section ────────────────────────────────────────────────
function LocationSection() {
  const { ref, inView } = useInView();

  return (
    <section id="localizacao" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-blue-600 text-sm font-bold uppercase tracking-widest mb-3">Venha nos visitar</span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Localização e Contato
          </h2>
          <div className="section-divider mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Map */}
          <div className={`transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-100 h-80 lg:h-96">
              <iframe
                title="Localização Wilton Mendes — Edifício Atrium, São Francisco, Manaus"
                src="https://maps.google.com/maps?q=Edif%C3%ADcio+Atrium%2C+R.+Sobrinho+Maranh%C3%A3o%2C+310+-+S%C3%A3o+Francisco%2C+Manaus+-+AM%2C+69079-210&amp;t=&amp;z=16&amp;ie=UTF8&amp;iwloc=&amp;output=embed&amp;hl=pt-BR"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&amp;query=Edif%C3%ADcio+Atrium%2C+R.+Sobrinho+Maranh%C3%A3o%2C+310+-+S%C3%A3o+Francisco%2C+Manaus+-+AM%2C+69079-210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-blue-600 hover:text-blue-800 font-semibold text-sm transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              Abrir no Google Maps
            </a>
          </div>

          {/* Info */}
          <div className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>

            {/* Address card */}
            <div className="bg-slate-50 rounded-2xl p-6 mb-6 border border-slate-100">
              <h3 className="font-black text-slate-900 text-lg mb-4 flex items-center gap-2">
                <span className="text-2xl">📍</span> Endereço
              </h3>
              <p className="text-slate-700 font-semibold">Edifício Atrium</p>
              <p className="text-slate-600 text-sm">R. Sobrinho Maranhão, 310 · Loja 13, Térreo</p>
              <p className="text-slate-600 text-sm">São Francisco · Manaus – AM</p>
              <p className="text-slate-500 text-sm">CEP 69079-210</p>
            </div>

            {/* Hours */}
            <div className="bg-slate-50 rounded-2xl p-6 mb-6 border border-slate-100">
              <h3 className="font-black text-slate-900 text-lg mb-4 flex items-center gap-2">
                <span className="text-2xl">🕐</span> Horário de Atendimento
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-600 text-sm font-medium">Segunda a Sábado</span>
                  <span className="text-slate-900 text-sm font-bold">09:00 – 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 text-sm font-medium">Domingo</span>
                  <span className="text-slate-400 text-sm">Fechado</span>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 text-green-600">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-semibold">Atendimento também via WhatsApp</span>
              </div>
            </div>

            {/* Contact buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href={WA_MSG_GERAL}
                target="_blank"
                rel="noopener noreferrer"
                id="btn-contato-whatsapp"
                onClick={() => trackWhatsAppClick('location_whatsapp')}
                className="flex flex-col items-center gap-2 p-4 bg-green-500 hover:bg-green-600 text-white rounded-2xl transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95 text-center"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                <span className="text-xs font-bold">WhatsApp</span>
              </a>
              <a
                href="tel:+5592984138859"
                id="btn-contato-telefone"
                className="flex flex-col items-center gap-2 p-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95 text-center"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <span className="text-xs font-bold">Ligar</span>
              </a>
              <a
                href="mailto:wiltonmendesc@gmail.com"
                id="btn-contato-email"
                className="flex flex-col items-center gap-2 p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95 text-center"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <span className="text-xs font-bold">E-mail</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── FAQ Section ───────────────────────────────────────────────────────────────
function FAQSection() {
  const { ref, inView } = useInView();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block text-blue-600 text-sm font-bold uppercase tracking-widest mb-3">
            Tire suas dúvidas
          </span>
          <h2
            className="text-3xl sm:text-4xl font-black text-slate-900 mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Perguntas Frequentes
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-slate-500 max-w-2xl mx-auto text-base sm:text-lg">
            Informações essenciais sobre compra, financiamento, documentação e atendimento imobiliário em Manaus.
          </p>
        </div>

        {/* Accordion list (respostas mantidas no DOM para leitura por buscadores e LLMs) */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden transition-shadow hover:shadow-md"
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-base sm:text-lg font-bold text-slate-900">
                      {item.question}
                    </span>
                    <svg
                      className={`w-5 h-5 text-blue-600 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </h3>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-slate-600 text-sm sm:text-base leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── CTA Banner ────────────────────────────────────────────────────────────────
function CTABanner() {
  const { ref, inView } = useInView();
  return (
    <section className="py-20" style={{ background: 'linear-gradient(135deg, #050d1a 0%, #0a1628 50%, #1d3461 100%)' }}>
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-4 sm:px-6 text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <span className="inline-block text-amber-400 text-sm font-bold uppercase tracking-widest mb-4">O PRÓXIMO PASSO COMEÇA AQUI</span>
        <h2 className="text-3xl sm:text-5xl font-black text-white mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          Grandes conquistas começam <span className="gradient-text">com boas decisões.</span>
        </h2>
        <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
          Seja para morar, investir ou conquistar seu primeiro imóvel, estou preparado para ajudar você a encontrar a oportunidade certa em Manaus.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={WA_MSG_AGENDAR}
            target="_blank"
            rel="noopener noreferrer"
            id="btn-cta-banner-wa"
            onClick={() => trackWhatsAppClick('cta_banner')}
            className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-green-500 hover:bg-green-600 text-white font-black text-lg rounded-2xl transition-all duration-200 hover:shadow-2xl hover:shadow-green-500/30 hover:scale-105 active:scale-95"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
            Vamos conversar?
          </a>
          <a
            href="tel:+5592984138859"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-5 border-2 border-white/20 hover:border-white/50 text-white font-bold text-lg rounded-2xl transition-all duration-200 hover:bg-white/5"
          >
            <svg className="w-5 h-5 text-amber-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            {WILTON.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/wilton.jpg"
                alt="Wilton Mendes — Corretor de Imóveis em Manaus"
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                className="w-10 h-10 rounded-full object-cover object-top border-2 border-amber-400/40"
              />
              <div>
                <p className="text-white font-black text-sm leading-tight uppercase tracking-wide">
                  WILTON MENDES — NEGÓCIOS IMOBILIÁRIOS
                </p>
                <p className="text-amber-400 text-xs font-medium mt-0.5">
                  Do primeiro imóvel aos grandes investimentos.
                </p>
              </div>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Especialista no mercado imobiliário de Manaus e região, com consultoria personalizada e acompanhamento completo.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Serviços</p>
            <ul className="space-y-2">
              {['Compra e venda', 'Financiamento imobiliário', 'Regularização e documentação', 'Administração de imóveis'].map(s => (
                <li key={s}>
                  <a
                    href={WA_MSG_GERAL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick(`footer_service_${s.toLowerCase().replace(/\s+/g, '_')}`)}
                    className="text-slate-500 hover:text-slate-300 text-xs transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Contato</p>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Edifício Atrium · R. Sobrinho Maranhão, 310, Loja 13, São Francisco, Manaus/AM · CEP 69079-210</span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-amber-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href="tel:+5592984138859" className="hover:text-white transition-colors">(92) 98413-8859</a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-green-400 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <a
                  href={WA_BASE}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('footer_whatsapp')}
                  className="hover:text-white transition-colors"
                >
                  Atendimento via WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-amber-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a href="mailto:wiltonmendesc@gmail.com" className="hover:text-white transition-colors">wiltonmendesc@gmail.com</a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-amber-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>Segunda a Sábado: 09:00–18:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs text-center sm:text-left">
            © {CURRENT_YEAR} WILTON MENDES — NEGÓCIOS IMOBILIÁRIOS. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 text-xs text-slate-500">
            <span>
              {WILTON.name} | <strong className="text-slate-300">{WILTON.creci}</strong> · Manaus/AM
            </span>
            <Link to="/privacidade" className="hover:text-white transition-colors">
              Política de Privacidade
            </Link>
            <Link to="/termos" className="hover:text-white transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function LandingPage() {
  usePageMeta({
    title: 'Wilton Mendes | Corretor de Imóveis em Manaus – AM',
    description:
      'Minha Casa Minha Vida, imóveis de médio e alto padrão, lançamentos e investimentos em Manaus. Consultoria personalizada. CRECI-AM 7473.',
    canonicalPath: '/',
    robots: 'index, follow',
  });

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <DevelopersMarquee />
        <AudiencesSection />
        <ServicesSection />
        <AboutSection />
        <ReviewsSection />
        <LocationSection />
        <FAQSection />
        <CTABanner />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
