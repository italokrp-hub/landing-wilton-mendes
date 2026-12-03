// Wilton Mendes Imóveis — Consultoria Imobiliária em Manaus/AM
// WhatsApp: (92) 98413-8859

export const SITE_URL = 'https://www.wiltonmendesimoveis.com.br';

export const WILTON = {
  name: 'Wilton Mendes',
  brandName: 'Wilton Mendes Imóveis',
  firstName: 'Wilton',
  phone: '92984138859',
  phoneDisplay: '(92) 98413-8859',
  phoneIntl: '+55-92-98413-8859',
  whatsapp: '5592984138859',
  creci: 'CRECI-AM 7473',
  experience: 'Profissional com amplo conhecimento no mercado imobiliário',
  site: 'www.wiltonmendesimoveis.com.br',
  url: SITE_URL,
  instagram: '@wiltonmendescorretor',
  instagramUrl: 'https://instagram.com/wiltonmendescorretor',
  email: 'wiltonmendesc@gmail.com',
  photo: '/images/wilton.jpg',
  rating: '5.0',
  reviewCount: '39',
  address: {
    building: 'Edifício Atrium',
    street: 'R. Sobrinho Maranhão, 310, Loja 13, Térreo',
    neighborhood: 'São Francisco',
    city: 'Manaus',
    state: 'AM',
    postalCode: '69079-210',
    country: 'BR',
  },
  hours: {
    weekdays: 'Segunda a Sábado: 09:00 – 18:00',
    opens: '09:00',
    closes: '18:00',
  },
} as const;

export const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || '';
