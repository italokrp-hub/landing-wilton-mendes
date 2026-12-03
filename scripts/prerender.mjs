import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const SITE_URL = 'https://www.wiltonmendesimoveis.com.br';

const routes = [
  {
    path: '/',
    outFile: path.join(distDir, 'index.html'),
    title: 'Wilton Mendes Imóveis | Corretor de Imóveis em Manaus - AM',
    description:
      'Wilton Mendes Imóveis (CRECI 7473): corretor de imóveis em Manaus - AM com avaliação 5.0 no Google. Compra, venda, lançamentos, financiamento e regularização imobiliária com atendimento personalizado.',
    canonical: SITE_URL,
    robots: 'index, follow',
    prerender: true,
  },
  {
    path: '/privacidade',
    outFile: path.join(distDir, 'privacidade', 'index.html'),
    title: 'Política de Privacidade | Wilton Mendes Imóveis',
    description:
      'Política de Privacidade e tratamento de dados pessoais conforme a LGPD para o site Wilton Mendes Imóveis em Manaus - AM.',
    canonical: `${SITE_URL}/privacidade`,
    robots: 'index, follow',
    prerender: true,
  },
  {
    path: '/termos',
    outFile: path.join(distDir, 'termos', 'index.html'),
    title: 'Termos de Uso | Wilton Mendes Imóveis',
    description:
      'Termos e condições de uso do portal Wilton Mendes Imóveis, consultoria imobiliária em Manaus - AM.',
    canonical: `${SITE_URL}/termos`,
    robots: 'index, follow',
    prerender: true,
  },
  {
    path: '/admin',
    outFile: path.join(distDir, 'admin', 'index.html'),
    title: 'Área Administrativa | Wilton Mendes Imóveis',
    description: 'Painel administrativo restrito de gestão de imóveis.',
    canonical: `${SITE_URL}/admin`,
    robots: 'noindex, nofollow',
    prerender: false,
  },
];

function applyHeadMeta(html, route) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${route.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${route.description}" />`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${route.robots}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${route.canonical}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${route.title}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${route.description}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${route.canonical}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${route.title}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${route.description}" />`
    );
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const serverEntryPath = path.join(ssrDir, 'entry-server.js');
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  try {
    for (const route of routes) {
      const appHtml = route.prerender ? render(route.path) : '';
      let pageHtml = template.replace(
        '<div id="root"></div>',
        `<div id="root">${appHtml}</div>`
      );
      pageHtml = applyHeadMeta(pageHtml, route);

      fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
      fs.writeFileSync(route.outFile, pageHtml, 'utf-8');
      console.log(`SSG generated: ${path.relative(rootDir, route.outFile)}`);
    }
  } finally {
    fs.rmSync(ssrDir, { recursive: true, force: true });
  }
}

main().catch(err => {
  console.error('SSG prerender failed:', err);
  process.exit(1);
});
