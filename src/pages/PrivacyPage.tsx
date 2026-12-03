import { Link } from 'react-router-dom';
import { WILTON } from '../config/broker';
import { usePageMeta } from '../lib/seo';

export default function PrivacyPage() {
  usePageMeta({
    title: 'Política de Privacidade | Wilton Mendes Imóveis',
    description:
      'Política de Privacidade e tratamento de dados pessoais conforme a LGPD para o site Wilton Mendes Imóveis em Manaus - AM.',
    canonicalPath: '/privacidade',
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
          Política de Privacidade
        </h1>
        <p className="text-sm text-slate-500 mb-8">
          Última atualização: 02 de dezembro de 2026 · Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 – LGPD).
        </p>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-8 shadow-sm leading-relaxed text-slate-700 text-sm sm:text-base">
          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">1. Controlador dos Dados</h2>
            <p>
              Este site é operado por <strong>{WILTON.brandName}</strong>, sob responsabilidade do corretor de imóveis{' '}
              <strong>{WILTON.name}</strong> ({WILTON.creci}), com atendimento em {WILTON.address.building},{' '}
              {WILTON.address.street}, {WILTON.address.neighborhood}, {WILTON.address.city}/{WILTON.address.state}, CEP{' '}
              {WILTON.address.postalCode}.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">2. Dados Coletados e Finalidade</h2>
            <p className="mb-3">
              Coletamos apenas os dados estritamente necessários para prestar consultoria imobiliária e responder às suas solicitações:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Contato voluntário:</strong> nome, telefone/WhatsApp, e-mail e preferências de imóvel fornecidos por você ao iniciar uma conversa pelo WhatsApp, ligação ou e-mail.
              </li>
              <li>
                <strong>Dados de navegação e mensuração:</strong> informações técnicas anônimas ou pseudonimizadas (páginas visitadas, origem da campanha e interações com botões de contato) usadas para melhorar a experiência e mensurar anúncios digitais.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">3. Cookies e Ferramentas de Análise</h2>
            <p>
              Podemos utilizar cookies e tags de mensuração (como Google Analytics / Google Tag Manager e Meta Pixel) para compreender como os visitantes encontram nossos imóveis e otimizar campanhas. Você pode gerenciar ou bloquear cookies diretamente nas configurações do seu navegador.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">4. Compartilhamento e Segurança</h2>
            <p>
              Não comercializamos nem alugamos seus dados pessoais. O compartilhamento ocorre apenas quando necessário para viabilizar simulações de financiamento bancário, análise documental em cartórios ou cumprimento de obrigações legais, sempre mediante sua ciência.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">5. Seus Direitos (Art. 18 da LGPD)</h2>
            <p>
              Você pode solicitar a qualquer momento a confirmação da existência de tratamento, acesso, correção, anonimização ou eliminação dos seus dados pessoais enviando mensagem para{' '}
              <a href={`mailto:${WILTON.email}`} className="text-blue-600 font-semibold hover:underline">
                {WILTON.email}
              </a>{' '}
              ou pelo telefone {WILTON.phoneDisplay}.
            </p>
          </section>
        </div>
      </main>

      <footer className="bg-slate-950 text-slate-500 py-6 text-xs">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 {WILTON.brandName} · {WILTON.creci}</p>
          <div className="flex items-center gap-4">
            <Link to="/" className="hover:text-white transition-colors">Início</Link>
            <Link to="/termos" className="hover:text-white transition-colors">Termos de Uso</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
