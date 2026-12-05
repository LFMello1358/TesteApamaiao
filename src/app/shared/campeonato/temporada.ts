// Tabelas dos turnos calculadas a partir dos RESULTADOS dos jogos (nada digitado à mão) e a
// "corrida pela classificação" (Monte Carlo sobre os jogos que faltam, com o modelo de Poisson).
// Funções puras, sem Angular. Regulamento: 3 turnos; vitória 3, empate 1; campeão do turno +3 e
// vice +1 no TPG (só quando o turno termina); desempate pontos → vitórias → saldo → gols feitos.
import { Jogo, TimeTurno } from '../models/campeonato.model';
import { Modelo, golsEsperados } from './scout';

/** Jogo da agenda da 1ª fase (gols só quando já tem resultado). */
export interface JogoDaAgenda { turno: 1 | 2 | 3; data: string; mandante: string; visitante: string; gols?: [number, number] | null; }

export const BONUS_CAMPEAO_TURNO = 3;
export const BONUS_VICE_TURNO = 1;
export const VAGAS_MATA_MATA = 8;

export const ordemTabela = (a: TimeTurno, b: TimeTurno) =>
  b.points - a.points || b.wins - a.wins || b.SaldoGols - a.SaldoGols || b.goalsFor - a.goalsFor;

function linhaZerada(t: { name: string; icon: string }): TimeTurno {
  return { name: t.name, icon: t.icon, points: 0, games: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, SaldoGols: 0, woLosses: 0, players: [] };
}

/**
 * Tabela de um turno a partir dos resultados. Com `completo`, o campeão ganha +3 e o vice +1
 * (o bônus entra depois de ordenar; a ordem do turno não muda).
 */
export function tabelaDoTurno(times: { name: string; icon: string }[], resultados: Jogo[], turno: number, completo: boolean): TimeTurno[] {
  const mapa = new Map(times.map(t => [t.name, linhaZerada(t)]));
  for (const j of resultados) {
    if (j.fase || j.turno !== turno) continue;
    const [gm, gv] = j.gols;
    for (const [nome, gp, gc] of [[j.mandante, gm, gv], [j.visitante, gv, gm]] as const) {
      const l = mapa.get(nome);
      if (!l) continue;
      l.games++; l.goalsFor += gp; l.goalsAgainst += gc; l.SaldoGols += gp - gc;
      if (gp > gc) { l.wins++; l.points += 3; } else if (gp === gc) { l.draws++; l.points += 1; } else l.losses++;
    }
  }
  const tabela = [...mapa.values()].sort(ordemTabela);
  if (completo && tabela.length > 1) {
    tabela[0].points += BONUS_CAMPEAO_TURNO;
    tabela[1].points += BONUS_VICE_TURNO;
  }
  return tabela;
}

/** As três tabelas de turno ([1º, 2º, 3º]) calculadas dos resultados; o turno só recebe bônus quando todos os jogos dele têm placar. */
export function turnosDosJogos(times: { name: string; icon: string }[], agenda: JogoDaAgenda[], resultados: Jogo[]): TimeTurno[][] {
  return [1, 2, 3].map(t => {
    const total = agenda.filter(j => j.turno === t).length;
    const feitos = resultados.filter(j => !j.fase && j.turno === t).length;
    return tabelaDoTurno(times, resultados, t, total > 0 && feitos >= total);
  });
}

// ----------------------------------------------------------------------------
// Corrida pela classificação (Monte Carlo)
// ----------------------------------------------------------------------------

export interface ChanceCorrida {
  nome: string;
  /** Probabilidade de terminar a 1ª fase entre os 8 primeiros. */
  top8: number;
  /** Probabilidade de terminar a 1ª fase em 1º lugar. */
  primeiro: number;
  /** Posição média na classificação final (1 = melhor). */
  posMedia: number;
}

/** Gerador pseudoaleatório com semente (mulberry32): mesmo resultado a cada carga da página. */
function gerador(semente: number): () => number {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Distribuição acumulada de Poisson (0..12 gols) para sortear placares rápido. */
function acumulada(lambda: number): Float64Array {
  const n = 13, c = new Float64Array(n);
  let p = Math.exp(-lambda), s = 0;
  for (let k = 0; k < n; k++) { s += p; c[k] = s; p = p * lambda / (k + 1); }
  return c;
}
function sortear(c: Float64Array, u: number): number {
  for (let k = 0; k < c.length; k++) if (u < c[k]) return k;
  return c.length - 1;
}

/**
 * Simula `sims` vezes os jogos que faltam na 1ª fase (placar sorteado pelo modelo de Poisson),
 * monta os três turnos com bônus e conta quantas vezes cada time termina no G-8 e em 1º.
 */
export function corridaClassificacao(
  m: Modelo, times: { name: string; icon: string }[], agenda: JogoDaAgenda[], resultados: Jogo[], sims = 3000, semente = 2027,
): ChanceCorrida[] {
  const nomes = times.map(t => t.name);
  const idx = new Map(nomes.map((n, i) => [n, i]));
  const N = nomes.length;
  const feitos = new Set(resultados.filter(j => !j.fase).map(j => `${j.turno}|${j.data}|${j.mandante}|${j.visitante}`));
  const faltam = agenda.filter(j => !feitos.has(`${j.turno}|${j.data}|${j.mandante}|${j.visitante}`) && idx.has(j.mandante) && idx.has(j.visitante))
    .map(j => ({ t: j.turno - 1, a: idx.get(j.mandante)!, b: idx.get(j.visitante)!, ca: acumulada(golsEsperados(m, j.mandante, j.visitante)), cb: acumulada(golsEsperados(m, j.visitante, j.mandante)) }));

  // base: o que já foi jogado, por turno (pontos, vitórias, saldo, gols feitos)
  const base = [0, 1, 2].map(() => ({ p: new Float64Array(N), v: new Float64Array(N), s: new Float64Array(N), g: new Float64Array(N) }));
  for (const j of resultados) {
    if (j.fase) continue;
    const a = idx.get(j.mandante), b = idx.get(j.visitante), t = base[j.turno - 1];
    if (a === undefined || b === undefined || !t) continue;
    somar(t, a, b, j.gols[0], j.gols[1]);
  }

  const rnd = gerador(semente);
  const top8 = new Float64Array(N), primeiro = new Float64Array(N), somaPos = new Float64Array(N);
  const turnos = [0, 1, 2].map(() => ({ p: new Float64Array(N), v: new Float64Array(N), s: new Float64Array(N), g: new Float64Array(N) }));
  const tot = { p: new Float64Array(N), v: new Float64Array(N), s: new Float64Array(N), g: new Float64Array(N) };
  const ordem = Array.from({ length: N }, (_, i) => i);
  const cmp = (x: typeof tot) => (i: number, k: number) => x.p[k] - x.p[i] || x.v[k] - x.v[i] || x.s[k] - x.s[i] || x.g[k] - x.g[i] || i - k;

  for (let s = 0; s < sims; s++) {
    for (let t = 0; t < 3; t++) for (const c of ['p', 'v', 's', 'g'] as const) turnos[t][c].set(base[t][c]);
    for (const j of faltam) somar(turnos[j.t], j.a, j.b, sortear(j.ca, rnd()), sortear(j.cb, rnd()));
    for (const c of ['p', 'v', 's', 'g'] as const) tot[c].fill(0);
    for (let t = 0; t < 3; t++) {
      const tt = turnos[t];
      ordem.sort(cmp(tt));
      tot.p[ordem[0]] += BONUS_CAMPEAO_TURNO;
      tot.p[ordem[1]] += BONUS_VICE_TURNO;
      for (let i = 0; i < N; i++) { tot.p[i] += tt.p[i]; tot.v[i] += tt.v[i]; tot.s[i] += tt.s[i]; tot.g[i] += tt.g[i]; }
    }
    ordem.sort(cmp(tot));
    primeiro[ordem[0]]++;
    for (let r = 0; r < N; r++) { somaPos[ordem[r]] += r + 1; if (r < VAGAS_MATA_MATA) top8[ordem[r]]++; }
  }
  return nomes.map((nome, i) => ({ nome, top8: top8[i] / sims, primeiro: primeiro[i] / sims, posMedia: somaPos[i] / sims }));
}

function somar(t: { p: Float64Array; v: Float64Array; s: Float64Array; g: Float64Array }, a: number, b: number, ga: number, gb: number) {
  t.s[a] += ga - gb; t.s[b] += gb - ga; t.g[a] += ga; t.g[b] += gb;
  if (ga > gb) { t.p[a] += 3; t.v[a]++; } else if (ga < gb) { t.p[b] += 3; t.v[b]++; } else { t.p[a]++; t.p[b]++; }
}
