// Adaptadores da temporada 2027 nos MESMOS formatos que as páginas de 2026 já usam
// (serie-a.data.ts, jogos-serie-a.ts, calendario-mata-mata.ts): para trocar de temporada,
// a página só troca os imports.
// Sorteio ainda não saiu: classificação e elenco mostram as equipes (zeradas); a tabela de jogos
// usa as posições da planilha (TIME 1 a TIME 11) e não tem ligação com elas.
import { Artilheiro, Goleiro, Jogo, PlacaresMataMata, TimeElenco, TimeTurno } from '../../models/campeonato.model';
import { TIMES_2027 } from './times-2027';
import { FASE_FINAL_2027, Jogo2027, JOGOS_2027_A, JOGOS_2027_B } from './tabela-2027';

export interface DatasConfronto { ida: string; volta: string; }
export interface CalendarioMataMata { quartas: DatasConfronto[]; semifinais: DatasConfronto[]; final: DatasConfronto; }

/** Os 11 times em ordem alfabética (como nas tabelas de 2026). */
const TIMES_ORDENADOS = [...TIMES_2027].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
function turnoZerado(): TimeTurno[] {
  return TIMES_ORDENADOS.map(t => ({
    name: t.nome, icon: t.escudo, points: 0, games: 0, wins: 0, draws: 0, losses: 0,
    goalsFor: 0, goalsAgainst: 0, SaldoGols: 0, woLosses: 0, players: [],
  }));
}

export const TURNO_1_2027_A: TimeTurno[] = turnoZerado();
export const TURNO_2_2027_A: TimeTurno[] = turnoZerado();
export const TURNO_3_2027_A: TimeTurno[] = turnoZerado();
export const TURNO_1_2027_B: TimeTurno[] = turnoZerado();
export const TURNO_2_2027_B: TimeTurno[] = turnoZerado();
export const TURNO_3_2027_B: TimeTurno[] = turnoZerado();

/** Elenco: as equipes (fictícias) sem jogadores até o sorteio oficial. */
export const ELENCO_2027_A: TimeElenco[] = turnoZerado();
export const ELENCO_2027_B: TimeElenco[] = turnoZerado();

export const ARTILHARIA_2027_A: Artilheiro[] = [];
export const ARTILHARIA_2027_B: Artilheiro[] = [];
export const GOLEIROS_2027_A: Goleiro[] = [];
export const GOLEIROS_2027_B: Goleiro[] = [];

/**
 * Resultados no formato de jogos-serie-X.ts: só os jogos que já têm placar
 * (Jogo.gols é obrigatório). Hoje fica vazio; enche sozinho quando JOGOS_2027_X ganhar gols.
 * Para a agenda completa (com os jogos a disputar), use JOGOS_2027_A/B de tabela-2027.ts.
 */
function comPlacar(jogos: Jogo2027[]): Jogo[] {
  return jogos.filter(j => j.gols).map(j => ({
    turno: j.turno, data: j.data, mandante: j.mandante, visitante: j.visitante, gols: j.gols as [number, number],
  }));
}
export const JOGOS_SERIE_A_2027: Jogo[] = comPlacar(JOGOS_2027_A);
export const JOGOS_SERIE_B_2027: Jogo[] = comPlacar(JOGOS_2027_B);

function placaresVazios(): PlacaresMataMata {
  const c = () => ({ idaA: null, idaB: null, voltaA: null, voltaB: null });
  return {
    quartas: { q1: c(), q2: c(), q3: c(), q4: c() },
    semifinais: { s1: c(), s2: c() },
    final: c(),
    terceiroLugar: { golsA: null, golsB: null },
  };
}
export const PLACARES_MATA_MATA_2027_A: PlacaresMataMata = placaresVazios();
export const PLACARES_MATA_MATA_2027_B: PlacaresMataMata = placaresVazios();

/**
 * Datas do mata-mata 2027 no formato de calendario-mata-mata.ts (cada categoria tem a sua).
 * Quartas na ordem da planilha: q1 = 4º×5º, q2 = 3º×6º, q3 = 2º×7º, q4 = 1º×8º.
 */
function calendario(serie: 'A' | 'B'): CalendarioMataMata {
  const datas = (fase: string, perna: string) => FASE_FINAL_2027[serie].filter(j => j.fase === fase && j.perna === perna).map(j => j.data);
  const par = (fase: string) => {
    const ida = datas(fase, 'ida'), volta = datas(fase, 'volta');
    return ida.map((d, i) => ({ ida: d, volta: volta[i] }));
  };
  return { quartas: par('quartas'), semifinais: par('semifinais'), final: par('final')[0] };
}
export const CALENDARIO_MATA_MATA_2027: Record<'A' | 'B', CalendarioMataMata> = { A: calendario('A'), B: calendario('B') };
