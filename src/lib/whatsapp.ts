import { site } from './conteudo';

/** Monta o link do WhatsApp com uma mensagem pronta. */
export function linkWhatsApp(mensagem: string = site.contato.mensagemWhatsapp): string {
  return `https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

/** Mensagem do botão "Quero este" da página de produto. */
export function mensagemProduto(nomeProduto: string, url?: string): string {
  const linhas = [`Olá, Luianza! Tenho interesse neste produto: *${nomeProduto}*.`];
  if (url) linhas.push(url);
  linhas.push('Pode me passar mais informações?');
  return linhas.join('\n');
}
