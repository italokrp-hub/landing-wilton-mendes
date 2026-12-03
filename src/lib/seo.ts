import { useEffect } from 'react';
import { SITE_URL } from '../config/broker';

export interface PageMetaOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  robots?: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Atualiza dinamicamente title, description, canonical e robots da rota atual.
 */
export function usePageMeta({
  title,
  description,
  canonicalPath = '/',
  robots = 'index, follow',
}: PageMetaOptions) {
  useEffect(() => {
    const normalizedPath = canonicalPath === '/' ? '/' : canonicalPath;
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertCanonical(canonicalUrl);
  }, [title, description, canonicalPath, robots]);
}
