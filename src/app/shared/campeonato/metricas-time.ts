// Indicadores por jogo de um time e médias da categoria (só dados reais: tabela e súmulas).
import { SumulaDoJogo, TimeTurno } from '../models/campeonato.model';

export interface MetricasTime {
  jogos: number;
  gpJ: number; gcJ: number; sgJ: number;
  /** Pontos em campo por jogo (3 por vitória, 1 por empate; sem bônus de turno). */
  ptsJ: number;
  pctV: number; pctE: number; pctD: number;
}

export interface FaltasTime {
  /** Jogos da súmula com falta por tempo registrada. */
  jogos: number;
  t1: number; t2: number; total: number;
  t1J: number; t2J: number; totalJ: number;
}

export interface CartoesTime { jogos: number; amarelos: number; vermelhos: number; amarelosJ: number; vermelhosJ: number; }

const div = (a: number, b: number) => (b ? a / b : 0);

export function metricasDe(t: TimeTurno): MetricasTime | null {
  if (!t.games) return null;
  const g = t.games;
  return {
    jogos: g, gpJ: t.goalsFor / g, gcJ: t.goalsAgainst / g, sgJ: (t.goalsFor - t.goalsAgainst) / g,
    ptsJ: (t.wins * 3 + t.draws) / g, pctV: (t.wins / g) * 100, pctE: (t.draws / g) * 100, pctD: (t.losses / g) * 100,
  };
}

/** Média da categoria: média simples entre os times que já jogaram. */
export function mediaCategoria(geral: TimeTurno[]): MetricasTime | null {
  const ms = geral.map(metricasDe).filter((m): m is MetricasTime => !!m);
  if (!ms.length) return null;
  const media = (f: (m: MetricasTime) => number) => ms.reduce((s, m) => s + f(m), 0) / ms.length;
  return {
    jogos: ms.reduce((s, m) => s + m.jogos, 0),
    gpJ: media(m => m.gpJ), gcJ: media(m => m.gcJ), sgJ: media(m => m.sgJ), ptsJ: media(m => m.ptsJ),
    pctV: media(m => m.pctV), pctE: media(m => m.pctE), pctD: media(m => m.pctD),
  };
}

/** Faltas do time por tempo; null se nenhuma súmula do time registra faltas por tempo. */
export function faltasDoTime(sumulas: SumulaDoJogo[], time: string): FaltasTime | null {
  let jogos = 0, t1 = 0, t2 = 0;
  for (const s of sumulas) {
    const f = s.faltasTempo?.find(x => x.time === time);
    if (!f) continue;
    jogos++; t1 += f.t1; t2 += f.t2;
  }
  return jogos ? { jogos, t1, t2, total: t1 + t2, t1J: t1 / jogos, t2J: t2 / jogos, totalJ: (t1 + t2) / jogos } : null;
}

export function mediaFaltas(sumulas: SumulaDoJogo[], times: string[]): FaltasTime | null {
  const fs = times.map(t => faltasDoTime(sumulas, t)).filter((f): f is FaltasTime => !!f);
  if (!fs.length) return null;
  const media = (f: (x: FaltasTime) => number) => fs.reduce((s, x) => s + f(x), 0) / fs.length;
  return { jogos: fs.reduce((s, f) => s + f.jogos, 0), t1: 0, t2: 0, total: 0, t1J: media(f => f.t1J), t2J: media(f => f.t2J), totalJ: media(f => f.totalJ) };
}

export function cartoesDoTime(sumulas: SumulaDoJogo[], time: string): CartoesTime | null {
  const js = sumulas.filter(j => j.mandante === time || j.visitante === time);
  if (!js.length) return null;
  const conta = (f: (j: SumulaDoJogo) => { time: string }[]) => js.reduce((s, j) => s + f(j).filter(x => x.time === time).length, 0);
  const amarelos = conta(j => j.amarelos), vermelhos = conta(j => j.vermelhos);
  return { jogos: js.length, amarelos, vermelhos, amarelosJ: div(amarelos, js.length), vermelhosJ: div(vermelhos, js.length) };
}

export function mediaCartoes(sumulas: SumulaDoJogo[], times: string[]): CartoesTime | null {
  const cs = times.map(t => cartoesDoTime(sumulas, t)).filter((c): c is CartoesTime => !!c);
  if (!cs.length) return null;
  const media = (f: (c: CartoesTime) => number) => cs.reduce((s, c) => s + f(c), 0) / cs.length;
  return { jogos: cs.reduce((s, c) => s + c.jogos, 0), amarelos: 0, vermelhos: 0, amarelosJ: media(c => c.amarelosJ), vermelhosJ: media(c => c.vermelhosJ) };
}
