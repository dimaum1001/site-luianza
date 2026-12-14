const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** Preço em reais ou "Consulte" quando não houver preço. */
export function formatarPreco(preco?: number): string {
  return typeof preco === 'number' ? moeda.format(preco) : 'Consulte';
}

/**
 * Datas vindas do YAML (AAAA-MM-DD) são lidas como meia-noite UTC.
 * Formatamos em UTC para o dia não "voltar" por causa do fuso de São Paulo.
 */
export function formatarData(data: Date, opcoes: Intl.DateTimeFormatOptions = {}): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
    ...opcoes,
  }).format(data);
}

export function formatarDiaSemana(data: Date): string {
  return new Intl.DateTimeFormat('pt-BR', { weekday: 'long', timeZone: 'UTC' }).format(data);
}

/** "14:00" → "14h", "14:30" → "14h30" */
export function formatarHora(hora: string): string {
  const [h, m] = hora.split(':');
  return m === '00' ? `${Number(h)}h` : `${Number(h)}h${m}`;
}

/** Data/hora ISO com o fuso de São Paulo, para o schema.org. */
export function isoSaoPaulo(data: Date, hora?: string): string {
  const dia = data.toISOString().slice(0, 10);
  return hora ? `${dia}T${hora}:00-03:00` : dia;
}
