/**
 * Identificadores fixos usados nos arquivos de produtos.
 * Os nomes e as descrições que aparecem no site ficam em src/content/taxonomia.json.
 */
import { SHOW_SPIRITUALITY_SECTION } from '../config';

export const INTENCOES = [
  'calma',
  'protecao',
  'gratidao',
  'prosperidade',
  'amor',
  'recomeco',
  'devocao',
] as const;

export const CATEGORIAS = ['velas-aromaticas', 'velas-luianza', 'espiritualidade', 'kits'] as const;

export const TRADICOES = ['catolica', 'matriz-africana', 'espiritualista', 'todas-as-fes'] as const;

export type Intencao = (typeof INTENCOES)[number];
export type Categoria = (typeof CATEGORIAS)[number];
export type Tradicao = (typeof TRADICOES)[number];

/** Categorias que aparecem no site, respeitando SHOW_SPIRITUALITY_SECTION. */
export const CATEGORIAS_VISIVEIS: readonly Categoria[] = CATEGORIAS.filter(
  (c) => SHOW_SPIRITUALITY_SECTION || c !== 'espiritualidade',
);
