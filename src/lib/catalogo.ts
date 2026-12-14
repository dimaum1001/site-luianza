import { getCollection, type CollectionEntry } from 'astro:content';
import { SHOW_SPIRITUALITY_SECTION, VELAS_LUIANZA_LANCADAS } from '../config';

export type Produto = CollectionEntry<'products'>;
export type Encontro = CollectionEntry<'events'>;

const ordenar = (a: Produto, b: Produto) =>
  Number(b.data.destaque) - Number(a.data.destaque) ||
  a.data.ordem - b.data.ordem ||
  a.data.nome.localeCompare(b.data.nome, 'pt-BR');

/**
 * Produtos que aparecem no site.
 * Com SHOW_SPIRITUALITY_SECTION = false, os itens da categoria Espiritualidade ficam de fora.
 */
export async function getProdutos(): Promise<Produto[]> {
  const todos = await getCollection(
    'products',
    (p) => SHOW_SPIRITUALITY_SECTION || p.data.categoria !== 'espiritualidade',
  );
  return todos.sort(ordenar);
}

export type StatusProduto = 'disponivel' | 'indisponivel' | 'em-breve';

/** "em-breve" para as Velas Luianza enquanto VELAS_LUIANZA_LANCADAS = false. */
export function statusProduto(p: Produto): StatusProduto {
  if (p.data.categoria === 'velas-luianza' && !VELAS_LUIANZA_LANCADAS) return 'em-breve';
  return p.data.disponivel ? 'disponivel' : 'indisponivel';
}

/** Início do dia de hoje (UTC), para comparar com as datas dos encontros. */
function hoje(): Date {
  const agora = new Date();
  return new Date(Date.UTC(agora.getUTCFullYear(), agora.getUTCMonth(), agora.getUTCDate()));
}

/** Encontros publicados: primeiro os próximos (por data), depois os sem data, depois os que já passaram. */
export async function getEncontros(): Promise<{ proximos: Encontro[]; passados: Encontro[] }> {
  const todos = await getCollection('events', (e) => e.data.publicado);
  const corte = hoje().getTime();
  const proximos = todos
    .filter((e) => !e.data.data || e.data.data.getTime() >= corte)
    .sort((a, b) => (a.data.data?.getTime() ?? Infinity) - (b.data.data?.getTime() ?? Infinity));
  const passados = todos
    .filter((e) => e.data.data && e.data.data.getTime() < corte)
    .sort((a, b) => b.data.data!.getTime() - a.data.data!.getTime());
  return { proximos, passados };
}

export async function getProximoEncontro(): Promise<Encontro | undefined> {
  return (await getEncontros()).proximos[0];
}
