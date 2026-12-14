/** Textos e links derivados de um encontro do Luianza Connect. */
import type { Encontro } from './catalogo';
import { formatarData, formatarDiaSemana, formatarHora, formatarPreco } from './formato';
import { linkWhatsApp } from './whatsapp';

export const CONVIDADA_PADRAO = 'Profissional convidada';

export function textoData(e: Encontro): string {
  const { data } = e.data;
  if (!data) return 'Data a confirmar';
  const dia = formatarData(data);
  return `${formatarDiaSemana(data).replace(/^./, (c) => c.toUpperCase())}, ${dia}`;
}

export function textoHorario(e: Encontro): string | undefined {
  const { inicio, fim } = e.data;
  if (inicio && fim) return `Das ${formatarHora(inicio)} às ${formatarHora(fim)}`;
  if (inicio) return `A partir das ${formatarHora(inicio)}`;
  return undefined;
}

export function textoLocal(e: Encontro): string {
  const { nome, endereco, bairro, cidade, uf } = e.data.local;
  const partes = [nome, endereco, bairro].filter(Boolean);
  const cidadeUf = `${cidade} – ${uf}`;
  return partes.length ? `${partes.join(', ')} · ${cidadeUf}` : `Local a confirmar · ${cidadeUf}`;
}

/** Nome da convidada só quando preenchido; senão, "Profissional convidada". */
export function convidada(e: Encontro): { titulo: string; detalhe?: string } {
  const { nome, profissao, registro } = e.data.convidada;
  if (nome) {
    return { titulo: nome, detalhe: [profissao, registro].filter(Boolean).join(' · ') || undefined };
  }
  return { titulo: CONVIDADA_PADRAO, detalhe: profissao };
}

export function textoValor(e: Encontro): string {
  return e.data.gratuito ? 'Gratuito' : formatarPreco(e.data.preco);
}

/** Link de inscrição: o link externo (ex.: Sympla) ou, se não houver, o WhatsApp com mensagem pronta. */
export function inscricao(e: Encontro): { href: string; externo: boolean; viaWhatsApp: boolean } {
  if (e.data.inscricao) return { href: e.data.inscricao, externo: true, viaWhatsApp: false };
  const quando = e.data.data ? ` do dia ${formatarData(e.data.data)}` : '';
  const mensagem = `Olá! Quero participar do ${e.data.titulo}${quando}. Como faço a inscrição?`;
  return { href: linkWhatsApp(mensagem), externo: true, viaWhatsApp: true };
}
