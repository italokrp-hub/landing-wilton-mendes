import { Link } from 'react-router-dom';
import { WILTON } from '../config/broker';
import { usePageMeta } from '../lib/seo';

export default function TermsPage() {
  usePageMeta({
    title: 'Termos de Uso | Wilton Mendes Imóveis',
    description:
      'Termos e condições de uso do portal Wilton Mendes Imóveis, consultoria imobiliária em Manaus - AM.',
    canonicalPath: '/termos',
    robots: 'index, follow',
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <header className="bg-slate-950 text-white py-5 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={WILTON.photo}
              alt="Wilton Mendes, corretor de imóveis em Manaus"
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover object-top border-2 border-amber-400 shrink-0"
            />
            <div>
              <p className="text-sm font-black leading-none text-white">{WILTON.brandName}</p>
              <p className="text-[11px] text-slate-400 mt-1">Manaus – AM · {WILTON.creci}</p>
            </div>
          </Link>
          <Link
            to="/"
            className="text-xs sm:text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors"
          >
            ← Voltar ao site
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <h1
          className="text-3xl sm:text-4xl font-black text-slate-900 mb-3"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Termos de Uso
        </h1>
        <p className="text-sm text-slate-500 mb-8">
          Última atualização: 02 de dezembro de 2026 · {WILTON.brandName}
        </p>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-8 shadow-sm leading-relaxed text-slate-700 text-sm sm:text-base">
          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">1. Aceitação dos Termos</h2>
            <p>
              Ao acessar e navegar pelo site <strong>{WILTON.site}</strong>, você concorda com estes Termos de Uso e com a nossa{' '}
              <Link to="/privacidade" className="text-blue-600 font-semibold hover:underline">
                Política de Privacidade
              </Link>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">2. Natureza das Informações Imobiliárias</h2>
            <p>
              As descrições, valores, metragens, condições de financiamento, prazos de entrega e disponibilidade de imóveis apresentados neste portal têm caráter informativo e podem sofrer alterações por parte dos proprietários ou construtoras sem aviso prévio. A confirmação oficial é feita no atendimento personalizado com o corretor responsável ({WILTON.name} · {WILTON.creci}).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">3. Propriedade Intelectual</h2>
            <p>
              Os textos, identidade visual, fotografias institucionais e organização de conteúdo deste site pertencem a {WILTON.brandName} ou aos respectivos titulares autorizados, sendo vedada a reprodução comercial sem autorização prévia.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">4. Links Externos e Atendimento</h2>
            <p>
              Os botões de contato direcionam para serviços externos como WhatsApp, Google Maps e Instagram, sujeitos também aos termos e políticas das respectivas plataformas.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">5. Contato e Foro</h2>
            <p>
              Dúvidas sobre estes termos podem ser enviadas para{' '}
              <a href={`mailto:${WILTON.email}`} className="text-blue-600 font-semibold hover:underline">
                {WILTON.email}
              </a>
              . Fica eleito o foro da Comarca de Manaus, Estado do Amazonas, para dirimir eventuais controvérsias decorrentes destes Termos.
            </p>
          </section>
        </div>
      </main>

      <footer className="bg-slate-950 text-slate-500 py-6 text-xs">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 {WILTON.brandName} · {WILTON.creci}</p>
          <div className="flex items-center gap-4">
            <Link to="/" className="hover:text-white transition-colors">Início</Link>
            <Link to="/privacidade" className="hover:text-white transition-colors">Política de Privacidade</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
