import { site } from './conteudo';

/** Monta o link do WhatsApp com uma mensagem pronta. */
export function linkWhatsApp(mensagem: string = site.contato.mensagemWhatsapp): string {
  return `https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

/** Mensagem do botão "Quero este" da página de produto. */
export function mensagemProduto(
  nomeProduto: string,
  opcoes: { url?: string; cor?: string; indisponivel?: boolean } = {},
): string {
  const { url, cor, indisponivel } = opcoes;
  const linhas = indisponivel
    ? [`Olá, Luianza! Quero ser avisada quando este produto voltar: *${nomeProduto}*.`]
    : [`Olá, Luianza! Tenho interesse neste produto: *${nomeProduto}*.`];
  if (cor) linhas.push(`Cor: ${cor}`);
  if (url) linhas.push(url);
  if (!indisponivel) linhas.push('Pode me passar mais informações?');
  return linhas.join('\n');
}
