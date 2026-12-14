/**
 * Dados estruturados (schema.org) para o Google entender a Luianza:
 * negócio local, produtos e encontros.
 */
import { SITE_URL } from '../config';
import { site } from './conteudo';

export const ID_NEGOCIO = `${SITE_URL}/#negocio`;

export function negocioLocal() {
  const { contato, redes } = site;
  return {
    '@context': 'https://schema.org',
    '@type': 'Store',
    '@id': ID_NEGOCIO,
    name: site.nome,
    slogan: site.slogan,
    description: site.descricao,
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
    image: `${SITE_URL}/og-default.jpg`,
    telephone: `+${contato.whatsapp}`,
    email: contato.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: contato.cidade,
      addressRegion: contato.uf,
      addressCountry: 'BR',
    },
    areaServed: { '@type': 'City', name: contato.cidade },
    sameAs: [redes.instagram.url, redes.instagramConnect.url],
  };
}
