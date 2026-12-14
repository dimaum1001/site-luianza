import { SHOW_SPIRITUALITY_SECTION } from '../config';

export interface ItemMenu {
  href: string;
  rotulo: string;
  /** Versão curta usada no menu de telas grandes (opcional). */
  curto?: string;
  /** Destaque visual no menu (brilho). */
  destaque?: boolean;
}

/** Itens do menu principal, na ordem em que aparecem. */
export const MENU: ItemMenu[] = [
  { href: '/connect', rotulo: 'Luianza Connect', destaque: true },
  { href: '/loja', rotulo: 'Loja' },
  { href: '/velas-luianza', rotulo: 'Velas Luianza' },
  ...(SHOW_SPIRITUALITY_SECTION ? [{ href: '/espiritualidade', rotulo: 'Espiritualidade' }] : []),
  { href: '/empresas', rotulo: 'Empresas e escolas', curto: 'Empresas' },
  { href: '/sobre', rotulo: 'Sobre' },
  { href: '/contato', rotulo: 'Contato' },
];

/** true se o link corresponde à página atual (ou a uma subpágina dela). */
export function estaAtivo(href: string, caminhoAtual: string): boolean {
  const atual = caminhoAtual.replace(/\/$/, '') || '/';
  return href === '/' ? atual === '/' : atual === href || atual.startsWith(`${href}/`);
}
