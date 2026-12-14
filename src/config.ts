/**
 * Configurações gerais do site da Luianza.
 *
 * Os textos, contatos e links ficam em `src/content/site.json`.
 * Este arquivo só controla o comportamento do site.
 */

/** Endereço público do site (usado no sitemap, nos links canônicos e no Open Graph). */
export const SITE_URL = 'https://luianza.com.br';

/**
 * Mostra (true) ou esconde (false) a seção Espiritualidade.
 *
 * Com `false`: some do menu, da home, dos filtros e das listagens da loja,
 * e a página /espiritualidade e os produtos dessa categoria deixam de ser gerados
 * (e saem do sitemap). O conteúdo continua salvo em `src/content/products`.
 */
export const SHOW_SPIRITUALITY_SECTION = true;

/**
 * As Velas Luianza (fabricação própria) já estão à venda?
 * - false: aparecem como "Em breve", sem preço, e o botão vira "Avise-me no lançamento".
 * - true: aparecem normalmente, como os outros produtos.
 */
export const VELAS_LUIANZA_LANCADAS = false;

/**
 * Para onde vai o formulário de orçamento da página "Para empresas e escolas".
 * - 'whatsapp': abre o WhatsApp com a mensagem pronta.
 * - 'email': abre o programa de e-mail da pessoa com a mensagem pronta.
 */
export const QUOTE_FORM_MODE: 'whatsapp' | 'email' = 'whatsapp';

/**
 * Ferramentas de medição. Deixe vazio ('') para não carregar nada.
 * Se preencher, o site passa a mostrar um aviso de consentimento e só carrega
 * o script depois que a pessoa aceitar.
 */
export const ANALYTICS = {
  /** Ex.: 'G-XXXXXXXXXX' */
  googleAnalyticsId: '',
  /** Ex.: '123456789012345' */
  metaPixelId: '',
};
