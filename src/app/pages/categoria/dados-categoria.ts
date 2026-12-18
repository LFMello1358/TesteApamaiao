// ÚNICO ponto de entrada dos dados da temporada para a página da categoria e a página do time.
// Para trocar de temporada, troque só os imports e o objeto de dadosDaSerie (mesmas formas).
// Temporada atual: 2027 (datas oficiais, times FICTÍCIOS até o sorteio; nenhum placar inventado).
import {
  ARTILHARIA_2027_A, ARTILHARIA_2027_B, ELENCO_2027_A, ELENCO_2027_B, GOLEIROS_2027_A, GOLEIROS_2027_B,
  PLACARES_MATA_MATA_2027_A, PLACARES_MATA_MATA_2027_B,
  TURNO_1_2027_A, TURNO_1_2027_B, TURNO_2_2027_A, TURNO_2_2027_B, TURNO_3_2027_A, TURNO_3_2027_B,
} from '../../shared/data/2027/adaptador-2027';
import { AVISO_FICTICIO_2027, TIMES_2027, recorteUniforme } from '../../shared/data/2027/times-2027';
import { BLOQUEIOS_2027, FASE_FINAL_2027, JOGOS_2027_A, JOGOS_2027_B } from '../../shared/data/2027/tabela-2027';
import { Artilheiro, Goleiro, PlacaresMataMata, TimeElenco, TimeTurno } from '../../shared/models/campeonato.model';

export type Serie = 'A' | 'B';

/** Jogo da 1ª fase na agenda (gols só depois que o jogo acontece). */
export interface JogoAgenda {
  turno: 1 | 2 | 3;
  data: string; // AAAA-MM-DD
  mandante: string;
  visitante: string;
  gols?: [number, number] | null;
  /** WO: lado que perdeu (placar 6x0 em `gols`). */
  wo?: 'mandante' | 'visitante';
}

/** Data + horário de cada perna do mata-mata. */
export interface Perna { data: string; horario: string; }
export interface CalendarioFinal {
  /** Na ordem q1 = 4º×5º, q2 = 3º×6º, q3 = 2º×7º, q4 = 1º×8º. */
  quartas: { ida: Perna; volta: Perna }[];
  semifinais: { ida: Perna; volta: Perna }[];
  final: { ida: Perna; volta: Perna } | null;
  terceiro: Perna | null;
}

export interface TimeInfo {
  nome: string;
  slug: string;
  escudo: string;
  /** Cores do uniforme mandante (para o cartão de jogo). */
  cores: string[];
  /** CSS do recorte da arte de uniformes (vazio se não houver). */
  uniforme?: (variante: 'mandante' | 'visitante', largura: number) => string;
}

export interface FonteSerie {
  temporada: number;
  /** Aviso fixo (ex.: times fictícios). null = sem aviso. */
  aviso: string | null;
  times: TimeInfo[];
  turnos: TimeTurno[][];          // [1º, 2º, 3º] (sem ordem)
  elenco: TimeElenco[];
  artilharia: Artilheiro[];
  goleiros: Goleiro[];
  placares: PlacaresMataMata;
  jogos: JogoAgenda[];            // agenda completa da 1ª fase
  calendario: CalendarioFinal;
  /** Datas sem jogo (feriados, eventos do colégio). */
  bloqueios: { data: string; rotulo: string }[];
  /** PDFs oficiais da tabela de jogos (vazio = sem botão). */
  pdfs: { rotulo: string; url: string }[];
}

const hhmm = (h: string) => /^\d{1,2}h$/.test(h) ? h.replace('h', ':00').padStart(5, '0') : h;

function calendario2027(serie: Serie): CalendarioFinal {
  const pernas = (fase: string, perna: string): Perna[] =>
    FASE_FINAL_2027[serie].filter(j => j.fase === fase && j.perna === perna).map(j => ({ data: j.data, horario: hhmm(j.horario) }));
  const par = (fase: string) => {
    const ida = pernas(fase, 'ida'), volta = pernas(fase, 'volta');
    return ida.map((p, i) => ({ ida: p, volta: volta[i] ?? { data: '', horario: '' } }));
  };
  // A planilha lista as quartas como 5º×4º, 6º×3º, 7º×2º, 8º×1º — a mesma ordem q1..q4.
  return { quartas: par('quartas'), semifinais: par('semifinais'), final: par('final')[0] ?? null, terceiro: pernas('terceiro', 'unico')[0] ?? null };
}

const TIMES: TimeInfo[] = TIMES_2027.map(t => ({
  nome: t.nome, slug: t.id, escudo: t.escudo, cores: t.cores,
  uniforme: (v, l) => recorteUniforme(t.id, v, l),
}));
const BLOQUEIOS = BLOQUEIOS_2027.map(b => ({ data: b.data, rotulo: b.rotulo }));

export function dadosDaSerie(serie: Serie): FonteSerie {
  const comum = { temporada: 2027, aviso: AVISO_FICTICIO_2027, times: TIMES, bloqueios: BLOQUEIOS, pdfs: [] };
  return serie === 'A'
    ? {
      ...comum,
      calendario: calendario2027('A'), turnos: [TURNO_1_2027_A, TURNO_2_2027_A, TURNO_3_2027_A], elenco: ELENCO_2027_A,
      artilharia: ARTILHARIA_2027_A, goleiros: GOLEIROS_2027_A, placares: PLACARES_MATA_MATA_2027_A, jogos: JOGOS_2027_A,
    }
    : {
      ...comum,
      calendario: calendario2027('B'), turnos: [TURNO_1_2027_B, TURNO_2_2027_B, TURNO_3_2027_B], elenco: ELENCO_2027_B,
      artilharia: ARTILHARIA_2027_B, goleiros: GOLEIROS_2027_B, placares: PLACARES_MATA_MATA_2027_B, jogos: JOGOS_2027_B,
    };
}
