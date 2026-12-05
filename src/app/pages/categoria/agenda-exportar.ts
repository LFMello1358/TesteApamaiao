// Exportar jogos: texto para WhatsApp, arquivo .ics (RFC 5545) e link "Adicionar ao Google Agenda".
// Funções puras, sem Angular. Datas AAAA-MM-DD e horários HH:MM são do fuso America/Sao_Paulo.

export const FUSO = 'America/Sao_Paulo';
export const HORARIO_PREVISTO = '20:00';
export const DURACAO_MIN = 60;

/** Um jogo pronto para exportar. */
export interface EventoJogo {
  /** Identificador estável (vira o UID do .ics). */
  id: string;
  data: string;      // AAAA-MM-DD
  horario: string;   // HH:MM
  /** true = a planilha não tem horário; usamos o previsto (20h). */
  previsto: boolean;
  mandante: string;
  visitante: string;
  /** "1º turno · jogo 12", "Quartas 1 · ida"... */
  fase: string;
  local?: string;
}

const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const partes = (iso: string) => iso.split('-').map(Number) as [number, number, number];
export const diaSemana = (iso: string) => { const [a, m, d] = partes(iso); return DIAS[new Date(a, m - 1, d).getDay()]; };
export const ddmm = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
/** "20:00" → "20h", "20:30" → "20h30" */
export const horaCurta = (h: string) => h.endsWith(':00') ? h.slice(0, 2).replace(/^0/, '') + 'h' : h.replace(':', 'h').replace(/^0/, '');

/** "Seg 01/02 · 20h · X × Y" */
export function linhaJogo(e: EventoJogo): string {
  return `${diaSemana(e.data)} ${ddmm(e.data)} · ${horaCurta(e.horario)}${e.previsto ? '*' : ''} · ${e.mandante} × ${e.visitante}`;
}

/** Texto puro para colar no WhatsApp (negrito com *...*). */
export function textoLista(o: { titulo: string; eventos: EventoJogo[]; aviso: string | null; link: string; grupo?: (e: EventoJogo) => string }): string {
  const l: string[] = [`*${o.titulo}*`, `${o.eventos.length} jogos`, ''];
  let g = '';
  for (const e of o.eventos) {
    const ng = o.grupo?.(e) ?? '';
    if (ng && ng !== g) { if (g) l.push(''); l.push(`_${ng}_`); g = ng; }
    l.push(linhaJogo(e));
  }
  l.push('');
  if (o.eventos.some(e => e.previsto)) l.push(`* Horário previsto (${horaCurta(HORARIO_PREVISTO)}): a tabela oficial ainda não traz o horário de cada jogo.`);
  if (o.aviso) l.push(`Atenção: ${o.aviso} Tabela fictícia, sujeita a mudança.`);
  l.push(`Tabela completa: ${o.link}`);
  return l.join('\n');
}

// ---------------------------------------------------------------- .ics
const compacta = (data: string, hora: string) => `${data.replace(/-/g, '')}T${hora.replace(':', '')}00`;
function somaMin(data: string, hora: string, min: number): [string, string] {
  const [a, m, d] = partes(data);
  const [h, mi] = hora.split(':').map(Number);
  const t = new Date(Date.UTC(a, m - 1, d, h, mi + min));
  const p = (n: number) => String(n).padStart(2, '0');
  return [`${t.getUTCFullYear()}-${p(t.getUTCMonth() + 1)}-${p(t.getUTCDate())}`, `${p(t.getUTCHours())}:${p(t.getUTCMinutes())}`];
}
const inicio = (e: EventoJogo) => compacta(e.data, e.horario);
const fim = (e: EventoJogo) => { const [d, h] = somaMin(e.data, e.horario, DURACAO_MIN); return compacta(d, h); };

/** Escapa TEXT (RFC 5545 3.3.11): \ ; , e quebras de linha. */
const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

/** Dobra a linha em 75 octetos (UTF-8), sem partir caracteres; continuação começa com espaço. */
function dobrar(linha: string): string {
  const enc = new TextEncoder();
  const out: string[] = [];
  let atual = '', bytes = 0, limite = 75;
  for (const ch of linha) {
    const n = enc.encode(ch).length;
    if (bytes + n > limite) { out.push(atual); atual = ' '; bytes = 1; limite = 75; }
    atual += ch; bytes += n;
  }
  out.push(atual);
  return out.join('\r\n');
}

const VTIMEZONE = [
  'BEGIN:VTIMEZONE', `TZID:${FUSO}`, `X-LIC-LOCATION:${FUSO}`,
  'BEGIN:STANDARD', 'TZOFFSETFROM:-0300', 'TZOFFSETTO:-0300', 'TZNAME:-03', 'DTSTART:19700101T000000', 'END:STANDARD',
  'END:VTIMEZONE',
];

export function gerarIcs(o: { nome: string; eventos: EventoJogo[]; resumo: (e: EventoJogo) => string; descricao: (e: EventoJogo) => string; agora?: Date }): string {
  const agora = (o.agora ?? new Date()).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const l: string[] = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//APAMAIAO//Calendario de jogos 2027//PT-BR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    `X-WR-CALNAME:${esc(o.nome)}`, `X-WR-TIMEZONE:${FUSO}`, ...VTIMEZONE,
  ];
  for (const e of o.eventos) {
    l.push(
      'BEGIN:VEVENT',
      `UID:${e.id}@apamaiao`,
      `DTSTAMP:${agora}`,
      `DTSTART;TZID=${FUSO}:${inicio(e)}`,
      `DTEND;TZID=${FUSO}:${fim(e)}`,
      `SUMMARY:${esc(o.resumo(e))}`,
      `DESCRIPTION:${esc(o.descricao(e))}`,
      ...(e.local ? [`LOCATION:${esc(e.local)}`] : []),
      'STATUS:CONFIRMED', 'TRANSP:OPAQUE',
      'END:VEVENT',
    );
  }
  l.push('END:VCALENDAR');
  return l.map(dobrar).join('\r\n') + '\r\n';
}

/** Link "Adicionar ao Google Agenda" de um jogo. */
export function linkGoogle(e: EventoJogo, titulo: string, detalhes: string): string {
  const q = [
    'action=TEMPLATE',
    'text=' + encodeURIComponent(titulo),
    `dates=${inicio(e)}/${fim(e)}`,
    'ctz=' + encodeURIComponent(FUSO),
    'details=' + encodeURIComponent(detalhes),
    ...(e.local ? ['location=' + encodeURIComponent(e.local)] : []),
  ];
  return 'https://calendar.google.com/calendar/render?' + q.join('&');
}

/** Baixa um arquivo de texto no navegador. */
export function baixarArquivo(nome: string, conteudo: string, tipo: string): void {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  const a = document.createElement('a');
  a.href = url; a.download = nome; a.rel = 'noopener';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/** Copia texto (Clipboard API com reserva via textarea). */
export async function copiarTexto(texto: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(texto); return true; }
  } catch { /* cai na reserva */ }
  const ta = document.createElement('textarea');
  ta.value = texto; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; ta.style.left = '-9999px';
  document.body.appendChild(ta); ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  ta.remove();
  return ok;
}
