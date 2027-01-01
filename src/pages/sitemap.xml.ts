import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { site } from '../data/site';

const staticPaths = [
  '/',
  '/puntos-de-recarga',
  '/servicios',
  '/empresa',
  '/contact',
  '/empresa/certificaciones',
  '/empresa/precios-transparentes',
  '/empresa/respuesta-rapida',
  '/empresa/seguridad-rebt',
  '/legal/aviso-legal',
  '/legal/cookies',
  '/legal/privacidad',
];

export const GET: APIRoute = () => {
  const urls = [
    ...staticPaths,
    ...services
      .filter((service) => !service.dedicatedPage)
      .map((service) => `/servicios/${service.slug}`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (path) => `  <url>
    <loc>${new URL(path, site.url).href}</loc>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
