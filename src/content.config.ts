/**
 * Formato (schema) dos produtos e dos encontros.
 * Se algum arquivo em src/content/products ou src/content/events tiver um campo
 * errado ou faltando, o build para e mostra exatamente qual arquivo e qual campo.
 */
import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIAS, INTENCOES, TRADICOES } from './lib/taxonomia';

const foto = (image: SchemaContext['image']) =>
  z.object({
    src: image(),
    /** Descrição da foto para quem usa leitor de tela. Obrigatória. */
    alt: z.string().min(3, 'Descreva a foto no campo "alt".'),
  });

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      nome: z.string(),
      categoria: z.enum(CATEGORIAS),
      intencoes: z.array(z.enum(INTENCOES)).default([]),
      tradicao: z.enum(TRADICOES).optional(),
      /** Frase curta que aparece nos cards. O texto longo fica abaixo do "---". */
      resumo: z.string(),
      /** Ex.: "250 g", "Caixa com 8 varetas" */
      tamanho: z.string().optional(),
      cores: z
        .array(
          z.object({
            nome: z.string(),
            /** Cor para a bolinha de amostra, ex.: "#F4D35E". Opcional. */
            hex: z
              .string()
              .regex(/^#[0-9a-fA-F]{6}$/, 'Use o formato #RRGGBB')
              .optional(),
          }),
        )
        .default([]),
      /** Preço em reais, ex.: 49.9. Deixe sem preencher para mostrar "Consulte". */
      preco: z.number().positive().optional(),
      fotos: z.array(foto(image)).min(1, 'Coloque pelo menos uma foto.'),
      disponivel: z.boolean().default(true),
      /** Aparece primeiro nas listagens. */
      destaque: z.boolean().default(false),
      /** Ordem nas listagens (menor aparece antes). */
      ordem: z.number().default(100),
    }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      tema: z.string(),
      /** Formato AAAA-MM-DD. Deixe sem preencher para mostrar "Data a confirmar". */
      data: z.coerce.date().optional(),
      /** Formato HH:MM, ex.: "14:00" */
      inicio: z
        .string()
        .regex(/^\d{2}:\d{2}$/, 'Use o formato HH:MM')
        .optional(),
      fim: z
        .string()
        .regex(/^\d{2}:\d{2}$/, 'Use o formato HH:MM')
        .optional(),
      local: z
        .object({
          nome: z.string().optional(),
          endereco: z.string().optional(),
          bairro: z.string().optional(),
          cidade: z.string().default('São Paulo'),
          uf: z.string().default('SP'),
          /** Link do Google Maps (opcional). */
          mapa: z.url().optional(),
        })
        .default({ cidade: 'São Paulo', uf: 'SP' }),
      /**
       * Profissional convidada. Nome, foto e registro só aparecem no site se preenchidos.
       * Sem nome, o site mostra "Profissional convidada".
       */
      convidada: z
        .object({
          nome: z.string().optional(),
          /** Ex.: "Psicóloga" */
          profissao: z.string().optional(),
          /** Ex.: "CRP 06/123456" */
          registro: z.string().optional(),
          bio: z.string().optional(),
          foto: foto(image).optional(),
          instagram: z.url().optional(),
        })
        .default({}),
      vagas: z.number().int().positive().optional(),
      /** Link externo de inscrição (Sympla, Google Forms…). Vazio → botão abre o WhatsApp. */
      inscricao: z.url().optional(),
      gratuito: z.boolean().default(true),
      /** Preço em reais quando o encontro for pago. */
      preco: z.number().positive().optional(),
      fotos: z.array(foto(image)).default([]),
      /** false = o encontro não aparece no site. */
      publicado: z.boolean().default(true),
    }),
});

export const collections = { products, events };
