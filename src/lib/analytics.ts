declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    fbq?: (...args: unknown[]) => void;
  }
}

export interface PropertyAnalyticsPayload {
  id: string;
  title: string;
  code?: string;
  type?: string;
  purpose?: string;
  price?: number;
  neighborhood?: string;
  city?: string;
}

/**
 * Dispara evento padronizado `whatsapp_click` para GTM/GA4 (dataLayer)
 * e Meta Pixel (fbq), sem gerar erros caso ainda não estejam carregados.
 */
export function trackWhatsAppClick(
  origin: string,
  extra?: Record<string, unknown>
): void {
  if (typeof window === 'undefined') return;

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: 'whatsapp_click',
        origin,
        ...extra,
      });
    }

    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', 'whatsapp_click', {
        origin,
        ...extra,
      });
    }
  } catch {
    // Nunca interrompe a navegação do usuário caso scripts externos bloqueiem
  }
}

/**
 * Dispara evento padronizado `property_view` ao abrir detalhes de um imóvel.
 */
export function trackPropertyView(property: PropertyAnalyticsPayload): void {
  if (typeof window === 'undefined') return;

  const payload = {
    property_id: property.id,
    property_title: property.title,
    property_code: property.code,
    property_type: property.type,
    property_purpose: property.purpose,
    price: property.price,
    neighborhood: property.neighborhood,
    city: property.city,
  };

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: 'property_view',
        ...payload,
      });
    }

    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', 'property_view', payload);
    }
  } catch {
    // Nunca interrompe a visualização do modal
  }
}
