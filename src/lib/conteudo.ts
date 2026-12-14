/**
 * Lê e valida os textos editáveis (site.json e taxonomia.json).
 * Se faltar algum campo, o build mostra o erro com o caminho do campo.
 */
import { z } from 'astro/zod';
import siteJson from '../content/site.json';
import taxonomiaJson from '../content/taxonomia.json';
import { CATEGORIAS, INTENCOES, TRADICOES } from './taxonomia';

const perfil = z.object({ usuario: z.string(), url: z.url() });

const siteSchema = z.object({
  nome: z.string(),
  slogan: z.string(),
  descricao: z.string(),
  contato: z.object({
    /** Só números, com DDI e DDD: 55 + 11 + número */
    whatsapp: z.string().regex(/^\d{12,13}$/, 'Use só números: 55 + DDD + número'),
    whatsappExibicao: z.string(),
    mensagemWhatsapp: z.string(),
    email: z.email(),
    emailOrcamentos: z.email(),
    cidade: z.string(),
    uf: z.string(),
    regiao: z.string(),
    horario: z.string(),
  }),
  redes: z.object({
    instagram: perfil,
    instagramConnect: perfil,
  }),
  home: z.object({
    hero: z.object({
      rotulo: z.string(),
      titulo: z.string(),
      texto: z.string(),
      botaoPrincipal: z.string(),
      botaoSecundario: z.string(),
      imagem: z.string(),
      alt: z.string(),
    }),
    intencoes: z.object({ titulo: z.string(), texto: z.string() }),
    frentes: z.object({
      rotulo: z.string(),
      titulo: z.string(),
      texto: z.string(),
      itens: z.array(
        z.object({
          chave: z.enum(['velas-aromaticas', 'velas-luianza', 'espiritualidade', 'connect', 'empresas']),
          titulo: z.string(),
          texto: z.string(),
          botao: z.string(),
          link: z.string(),
          imagem: z.string(),
          alt: z.string(),
        }),
      ),
    }),
    connect: z.object({
      rotulo: z.string(),
      titulo: z.string(),
      texto: z.string(),
      semEncontro: z.string(),
      aviso: z.string(),
    }),
    depoimentos: z.object({
      rotulo: z.string(),
      titulo: z.string(),
      itens: z.array(z.object({ texto: z.string(), autora: z.string(), contexto: z.string().optional() })),
    }),
    empresas: z.object({
      rotulo: z.string(),
      titulo: z.string(),
      texto: z.string(),
      botao: z.string(),
      imagem: z.string(),
      alt: z.string(),
    }),
  }),
  sobre: z.object({
    titulo: z.string(),
    subtitulo: z.string(),
    paragrafos: z.array(z.string()).min(1),
    assinatura: z.string(),
  }),
});

const itemTaxonomia = z.object({ nome: z.string(), descricao: z.string() });
const taxonomiaSchema = z.object({
  intencoes: z.record(z.enum(INTENCOES), itemTaxonomia),
  categorias: z.record(z.enum(CATEGORIAS), itemTaxonomia),
  tradicoes: z.record(z.enum(TRADICOES), z.object({ nome: z.string() })),
});

function validar<T>(nome: string, schema: z.ZodType<T>, dados: unknown): T {
  const resultado = schema.safeParse(dados);
  if (!resultado.success) {
    throw new Error(`Erro em src/content/${nome}:\n${z.prettifyError(resultado.error)}`);
  }
  return resultado.data;
}

export const site = validar('site.json', siteSchema, siteJson);
export const taxonomia = validar('taxonomia.json', taxonomiaSchema, taxonomiaJson);
export type Site = typeof site;
