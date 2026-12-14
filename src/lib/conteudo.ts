/**
 * Lê e valida os textos editáveis (site.json e taxonomia.json).
 * Se faltar algum campo, o build mostra o erro com o caminho do campo.
 */
import { z } from 'astro/zod';
import siteJson from '../content/site.json';
import taxonomiaJson from '../content/taxonomia.json';
import connectJson from '../content/connect.json';
import lojaJson from '../content/loja.json';
import velasJson from '../content/velas-luianza.json';
import espiritualidadeJson from '../content/espiritualidade.json';
import empresasJson from '../content/empresas.json';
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
    seo: z.object({ descricao: z.string() }),
    hero: z.object({
      rotulo: z.string(),
      titulo: z.string(),
      texto: z.string(),
      selo: z.string().optional(),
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
    seo: z.object({ titulo: z.string(), descricao: z.string() }),
    rotulo: z.string(),
    titulo: z.string(),
    subtitulo: z.string(),
    paragrafos: z.array(z.string()).min(1),
    assinatura: z.string(),
    imagem: z.string(),
    alt: z.string(),
    citacao: z.string().optional(),
    valores: z.object({
      titulo: z.string(),
      itens: z.array(
        z.object({ icone: z.enum(['chama', 'coracao', 'folha', 'brilho']), titulo: z.string(), texto: z.string() }),
      ),
    }),
    chamada: z.object({ titulo: z.string(), texto: z.string() }),
  }),
  pagina404: z.object({
    rotulo: z.string(),
    titulo: z.string(),
    texto: z.string(),
    sugestoes: z.string(),
    links: z.array(z.object({ href: z.string(), texto: z.string() })),
    contato: z.string(),
  }),
  contatoPagina: z.object({
    seo: z.object({ titulo: z.string(), descricao: z.string() }),
    rotulo: z.string(),
    titulo: z.string(),
    texto: z.string(),
    atalhos: z.object({
      titulo: z.string(),
      itens: z.array(z.object({ rotulo: z.string(), mensagem: z.string() })),
    }),
  }),
});

const itemTaxonomia = z.object({ nome: z.string(), descricao: z.string() });
const taxonomiaSchema = z.object({
  intencoes: z.record(z.enum(INTENCOES), itemTaxonomia),
  categorias: z.record(z.enum(CATEGORIAS), itemTaxonomia),
  tradicoes: z.record(z.enum(TRADICOES), z.object({ nome: z.string() })),
});

const texto = z.object({ titulo: z.string(), texto: z.string() });
const fotoJson = z.object({ imagem: z.string(), alt: z.string().min(3) });

const connectSchema = z.object({
  seo: z.object({ titulo: z.string(), descricao: z.string() }),
  abertura: z.object({
    rotulo: z.string(),
    titulo: z.string(),
    texto: z.string(),
    destaque: z.string().optional(),
    imagem: z.string(),
    alt: z.string(),
  }),
  propositoResumo: z.object({ rotulo: z.string(), titulo: z.string(), texto: z.string(), botao: z.string() }),
  pilares: z.object({
    titulo: z.string(),
    itens: z.array(texto.extend({ icone: z.enum(['coracao', 'folha', 'chama', 'brilho', 'pessoas', 'pessoa']) })),
  }),
  comoFunciona: z.object({ rotulo: z.string(), titulo: z.string(), passos: z.array(texto) }),
  proximo: z.object({ rotulo: z.string(), titulo: z.string(), semEncontro: z.string(), outros: z.string() }),
  convidada: z.object({ titulo: z.string() }),
  galeria: z.object({ rotulo: z.string(), titulo: z.string(), fotos: z.array(fotoJson) }),
  perguntas: z.object({
    rotulo: z.string(),
    titulo: z.string(),
    itens: z.array(
      z.object({
        pergunta: z.string(),
        resposta: z.string(),
        link: z.object({ href: z.string(), texto: z.string() }).optional(),
      }),
    ),
  }),
  chamada: texto,
  aviso: z.string(),
  proposito: z.object({
    seo: z.object({ titulo: z.string(), descricao: z.string() }),
    abertura: z.object({ rotulo: z.string(), titulo: z.string(), texto: z.string(), imagem: z.string(), alt: z.string() }),
    porque: z.object({ titulo: z.string(), paragrafos: z.array(z.string()).min(1), destaque: z.string().optional() }),
    objetivos: z.object({
      titulo: z.string(),
      itens: z.array(texto.extend({ icone: z.enum(['coracao', 'folha', 'chama', 'brilho', 'pessoas', 'pessoa', 'relogio']) })),
    }),
    paraQuem: texto,
    eNaoE: z.object({
      titulo: z.string(),
      e: z.object({ titulo: z.string(), itens: z.array(z.string()) }),
      naoE: z.object({ titulo: z.string(), itens: z.array(z.string()) }),
    }),
    compromissos: z.object({ titulo: z.string(), itens: z.array(z.string()) }),
    comeco: texto,
    palavra: z.object({ titulo: z.string(), texto: z.string(), assinatura: z.string() }),
    chamada: texto,
  }),
});

const lojaSchema = z.object({
  seo: z.object({ titulo: z.string(), descricao: z.string() }),
  rotulo: z.string(),
  titulo: z.string(),
  texto: z.string(),
  navegacao: z.object({ intencoes: z.string(), categorias: z.string(), todos: z.string() }),
  filtroTradicao: z.object({ rotulo: z.string(), todas: z.string(), ajuda: z.string() }),
  vazio: z.string(),
  produto: z.object({
    botao: z.string(),
    botaoIndisponivel: z.string(),
    botaoEmBreve: z.string(),
    indisponivel: z.string(),
    emBreve: z.string(),
    escolhaCor: z.string(),
    intencoes: z.string(),
    tradicao: z.string(),
    tamanho: z.string(),
    relacionados: z.string(),
    aviso: z.string(),
  }),
});

const seoSchema = z.object({ titulo: z.string(), descricao: z.string() });

const velasSchema = z.object({
  seo: seoSchema,
  emBreve: z.object({ rotulo: z.string(), texto: z.string(), botao: z.string(), mensagem: z.string() }),
  abertura: z.object({ rotulo: z.string(), titulo: z.string(), texto: z.string(), imagem: z.string(), alt: z.string() }),
  historia: z.object({
    rotulo: z.string(),
    titulo: z.string(),
    paragrafos: z.array(z.string()).min(1),
    imagem: z.string(),
    alt: z.string(),
  }),
  processo: z.object({ titulo: z.string(), passos: z.array(texto) }),
  produtos: z.object({ rotulo: z.string(), titulo: z.string(), botaoDetalhes: z.string() }),
  cores: z.object({ rotulo: z.string(), titulo: z.string(), texto: z.string() }),
  cuidados: z.object({ titulo: z.string(), itens: z.array(z.string()) }),
  quantidade: z.object({ titulo: z.string(), texto: z.string(), botao: z.string(), mensagem: z.string() }),
});

const espiritualidadeSchema = z.object({
  seo: seoSchema,
  rotulo: z.string(),
  titulo: z.string(),
  texto: z.string(),
  boasVindas: z.object({ titulo: z.string(), paragrafos: z.array(z.string()).min(1) }),
  velas: z.object({ titulo: z.string(), texto: z.string(), botao: z.string() }),
  encomenda: z.object({ titulo: z.string(), texto: z.string(), botao: z.string(), mensagem: z.string() }),
});

const empresasSchema = z.object({
  seo: seoSchema,
  abertura: z.object({
    rotulo: z.string(),
    titulo: z.string(),
    texto: z.string(),
    botao: z.string(),
    imagem: z.string(),
    alt: z.string(),
  }),
  ofertas: z.object({
    titulo: z.string(),
    itens: z.array(
      texto.extend({
        icone: z.enum(['presente', 'pessoas', 'calendario', 'chama', 'coracao', 'folha', 'brilho']),
        detalhes: z.array(z.string()),
      }),
    ),
  }),
  comoFunciona: z.object({ titulo: z.string(), passos: z.array(texto) }),
  formulario: z.object({
    rotulo: z.string(),
    titulo: z.string(),
    texto: z.string(),
    nome: z.string(),
    organizacao: z.string(),
    tipo: z.object({ rotulo: z.string(), opcoes: z.array(z.string()).min(1) }),
    interesse: z.object({ rotulo: z.string(), opcoes: z.array(z.string()).min(1) }),
    quantidade: z.string(),
    data: z.string(),
    dataAjuda: z.string(),
    cidade: z.string(),
    mensagem: z.string(),
    mensagemAjuda: z.string(),
    botaoWhatsapp: z.string(),
    botaoEmail: z.string(),
    assuntoEmail: z.string(),
    obrigatorio: z.string(),
    erro: z.string(),
    sucesso: z.string(),
    semJavascript: z.string(),
  }),
  perguntas: z.object({
    titulo: z.string(),
    itens: z.array(z.object({ pergunta: z.string(), resposta: z.string() })),
  }),
  chamada: z.object({ titulo: z.string(), texto: z.string(), mensagem: z.string() }),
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
export const connect = validar('connect.json', connectSchema, connectJson);
export const loja = validar('loja.json', lojaSchema, lojaJson);
export const velasLuianza = validar('velas-luianza.json', velasSchema, velasJson);
export const espiritualidade = validar('espiritualidade.json', espiritualidadeSchema, espiritualidadeJson);
export const empresas = validar('empresas.json', empresasSchema, empresasJson);
export type Site = typeof site;
