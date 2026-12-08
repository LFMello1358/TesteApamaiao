// Tudo o que a home mostra e depende da temporada fica aqui: título da hero, letreiro, números,
// placar, times e escudos. O componente lê só HOME_TEMPORADA — para outra temporada, troque este arquivo.

import { NOTICIAS } from '../../shared/data/noticias';
import { INICIO_2027, JOGOS_2027_A, JOGOS_2027_B, Jogo2027 } from '../../shared/data/2027/tabela-2027';
import { AVISO_FICTICIO_2027, TIMES_2027, time2027 } from '../../shared/data/2027/times-2027';

export type Cat = 'A' | 'B';

/** Um jogo do placar da hero. hora null = horário ainda não definido; gols null = ainda não jogado. */
export interface JogoHome {
  rotulo: string;   // ex.: "Jogo 1 · 1º turno"
  data: string;     // AAAA-MM-DD
  hora: string | null;
  mandante: string;
  visitante: string;
  golsM: number | null;
  golsV: number | null;
}

export interface PlacarCategoria {
  fase: string;        // contexto curto, ex.: "1º turno"
  jogos: JogoHome[];   // em ordem de data; o destaque é o de hoje/próximo sem placar
  nota: string | null; // rodapé do cartão
  link: string;
  linkTexto: string;
  linkQuery?: Record<string, string>;
}

/** Item do letreiro da hero. */
export interface ItemLetreiro {
  id: string;
  tag: string;
  texto: string;
  link: string | string[];
  query?: Record<string, string>;
}

export interface TimeHome { id: string; nome: string; escudo: string; }

export interface TemporadaHome {
  titulo: string;        // parte grande do h1
  destaque: string;      // ano, em ouro
  selo: string;          // modalidade (selo ao lado do ano)
  apoio: string;         // linha de apoio do h1
  aviso: string | null;  // aviso discreto perto do placar (ex.: times fictícios)
  placarTitulo: string;
  placar: Record<Cat, PlacarCategoria>;
  letreiro: ItemLetreiro[];
  numeros: { valor: string; rotulo: string }[];
  numerosTitulo: string;
  times: TimeHome[];
  timesLink: { link: string; query: Record<string, string> };
  escudo: (time: string) => string | null;
}

/* ------------------------------ 2027 ------------------------------ */

const dataBR = (iso: string) => iso.slice(8, 10) + '/' + iso.slice(5, 7);

function jogosHome(jogos: Jogo2027[]): JogoHome[] {
  return jogos.map(j => ({
    rotulo: `Jogo ${j.n} · ${j.turno}º turno`,
    data: j.data,
    hora: null, // a tabela 2027 ainda não define horário da fase classificatória
    mandante: j.mandante,
    visitante: j.visitante,
    golsM: j.gols ? j.gols[0] : null,
    golsV: j.gols ? j.gols[1] : null,
  }));
}

function placar2027(cat: Cat, jogos: Jogo2027[]): PlacarCategoria {
  return {
    fase: 'Fase classificatória',
    jogos: jogosHome(jogos),
    nota: null,
    link: cat === 'A' ? '/categoria-a' : '/categoria-b',
    linkTexto: `Ver tabela da Categoria ${cat}`,
  };
}

/** Sem notícias da temporada, o letreiro mostra só avisos factuais de 2027. */
function letreiro2027(): ItemLetreiro[] {
  if (NOTICIAS.length) {
    return [...NOTICIAS]
      .sort((x, y) => y.data.localeCompare(x.data) || x.categoria.localeCompare(y.categoria))
      .slice(0, 6)
      .map(n => ({ id: n.id, tag: 'Cat. ' + n.categoria, texto: n.titulo, link: ['/noticias', n.id] }));
  }
  return [
    { id: 'tabela', tag: '2027', texto: `Tabela 2027 publicada: estreia em ${dataBR(INICIO_2027)}`, link: '/categoria-a' },
    { id: 'convocados-b', tag: 'Cat. B', texto: 'Saiu a lista de convocados 2027 da Categoria B', link: '/convocados-2027', query: { cat: 'B' } },
    { id: 'ficticios', tag: 'Aviso', texto: 'Times fictícios até o sorteio oficial', link: '/categoria-a', query: { aba: 'times' } },
  ];
}

function numeros2027(): { valor: string; rotulo: string }[] {
  const turnos = new Set(JOGOS_2027_A.map(j => j.turno)).size;
  return [
    { valor: String(JOGOS_2027_A.length), rotulo: 'jogos por categoria' },
    { valor: String(TIMES_2027.length), rotulo: 'times' },
    { valor: String(turnos), rotulo: 'turnos' },
    { valor: dataBR(INICIO_2027), rotulo: 'início' },
  ];
}

export const HOME_2027: TemporadaHome = {
  titulo: 'APAMAIÃO',
  destaque: '2027',
  selo: '',
  apoio: 'Campeonato de Pais e Mestres do Abel',
  aviso: AVISO_FICTICIO_2027,
  placarTitulo: 'Próximo jogo',
  placar: { A: placar2027('A', JOGOS_2027_A), B: placar2027('B', JOGOS_2027_B) },
  letreiro: letreiro2027(),
  numeros: numeros2027(),
  numerosTitulo: 'Números da temporada 2027',
  times: TIMES_2027.map(t => ({ id: t.id, nome: t.nome, escudo: t.escudo })),
  timesLink: { link: '/categoria-a', query: { aba: 'times' } },
  escudo: nome => time2027(nome)?.escudo ?? null,
};

/** Temporada exibida na home. */
export const HOME_TEMPORADA: TemporadaHome = HOME_2027;

/* ------------------------- lógica comum ------------------------- */

export function hojeISO(agora: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${agora.getFullYear()}-${pad(agora.getMonth() + 1)}-${pad(agora.getDate())}`;
}

const chave = (j: JogoHome) => j.data + (j.hora ?? '').padStart(3, '0');

/**
 * Jogo em destaque: o de hoje ou o próximo por data que ainda não tem placar;
 * sem nenhum pendente, o último jogado. Funciona igual com ou sem resultados lançados.
 */
export function jogoDestaque(jogos: JogoHome[], agora: Date): JogoHome | null {
  if (!jogos.length) return null;
  const hoje = hojeISO(agora);
  const ordem = [...jogos].sort((x, y) => chave(x).localeCompare(chave(y)));
  return ordem.find(j => j.data >= hoje && j.golsM === null)
    ?? [...ordem].reverse().find(j => j.golsM !== null)
    ?? ordem[ordem.length - 1];
}
