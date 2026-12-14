import { site } from './conteudo';

/** Monta o link do WhatsApp com uma mensagem pronta. */
export function linkWhatsApp(mensagem: string = site.contato.mensagemWhatsapp): string {
  return `https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

/** Mensagem do botão "Quero este" da página de produto. */
export function mensagemProduto(
  nomeProduto: string,
  opcoes: { url?: string; cor?: string; indisponivel?: boolean; emBreve?: boolean } = {},
): string {
  const { url, cor, indisponivel, emBreve } = opcoes;
  const linhas = emBreve
    ? [`Olá, Luianza! Quero ser avisado(a) quando este produto for lançado: *${nomeProduto}*.`]
    : indisponivel
    ? [`Olá, Luianza! Quero ser avisada quando este produto voltar: *${nomeProduto}*.`]
    : [`Olá, Luianza! Tenho interesse neste produto: *${nomeProduto}*.`];
  if (cor) linhas.push(`Cor: ${cor}`);
  if (url) linhas.push(url);
  if (!indisponivel && !emBreve) linhas.push('Pode me passar mais informações?');
  return linhas.join('\n');
}
