/**
 * Dados estruturados (schema.org) para o Google entender a Luianza:
 * negócio local, produtos e encontros.
 */
import { SITE_URL } from '../config';
import { site } from './conteudo';
import type { Encontro, Produto, StatusProduto } from './catalogo';
import { isoSaoPaulo } from './formato';
import { CONVIDADA_PADRAO } from './encontros';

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


/** Dados estruturados de um encontro. Só gera quando há data definida. */
export function eventoJsonLd(e: Encontro, url = `${SITE_URL}/connect`) {
  const d = e.data;
  if (!d.data) return undefined;
  const { nome, endereco, bairro, cidade, uf } = d.local;
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: d.titulo,
    description: d.tema,
    startDate: isoSaoPaulo(d.data, d.inicio),
    ...(d.fim ? { endDate: isoSaoPaulo(d.data, d.fim) } : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: nome ?? `${cidade} – ${uf}`,
      address: {
        '@type': 'PostalAddress',
        ...(endereco ? { streetAddress: endereco } : {}),
        ...(bairro ? { addressLocality: `${bairro}, ${cidade}` } : { addressLocality: cidade }),
        addressRegion: uf,
        addressCountry: 'BR',
      },
    },
    organizer: { '@id': ID_NEGOCIO },
    performer: { '@type': 'Person', name: d.convidada.nome ?? CONVIDADA_PADRAO },
    isAccessibleForFree: d.gratuito,
    ...(d.gratuito || d.preco
      ? {
          offers: {
            '@type': 'Offer',
            url: d.inscricao ?? url,
            price: d.gratuito ? 0 : d.preco,
            priceCurrency: 'BRL',
            availability: 'https://schema.org/InStock',
          },
        }
      : {}),
    url,
  };
}

/** Trilha de navegação (breadcrumb) para o Google. */
export function trilhaJsonLd(itens: { nome: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.nome,
      item: new URL(item.href, SITE_URL).href,
    })),
  };
}

/** Dados estruturados de um produto. O preço só entra quando estiver preenchido. */
export function produtoJsonLd(p: Produto, url: string, imagens: string[], status: StatusProduto = 'disponivel') {
  const d = p.data;
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: d.nome,
    description: d.resumo,
    image: imagens,
    url,
    sku: p.id,
    brand: { '@type': 'Brand', name: site.nome },
    ...(d.preco && status !== 'em-breve'
      ? {
          offers: {
            '@type': 'Offer',
            url,
            price: d.preco.toFixed(2),
            priceCurrency: 'BRL',
            availability: status === 'disponivel' ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            seller: { '@id': ID_NEGOCIO },
          },
        }
      : {}),
  };
}
