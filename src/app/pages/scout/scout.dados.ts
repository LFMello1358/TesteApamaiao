// Dados do Scout da temporada inteira (1ª fase + mata-mata), por categoria.
// Fonte única: dadosDaSerie (pages/categoria/dados-categoria.ts) + súmulas 2027.
// Classificação: calculada dos RESULTADOS dos jogos (shared/campeonato/temporada.ts), nunca de tabela digitada.
// Probabilidades: modelo de Poisson (shared/campeonato/scout.ts) alimentado só com resultados de 2027.
// Só dados oficiais/derivados: gols por jogador e cartões das súmulas; nada de ausências na tela.
import { SUMULAS_2027_A, SUMULAS_2027_B } from '../../shared/data/2027/sumulas-2027';
import { Jogo, PlacarConfronto, PlacaresMataMata, SumulaDoJogo, TimeTurno } from '../../shared/models/campeonato.model';
import {
  ChanceTitulo, Duelo, Historico, MataMata, Marcador, Modelo, ProbJogo, artilhariaDasSumulas, chancesTitulo, classificacaoGeral,
  criarModelo, disciplina, historico, jogosDoTime, marcadoresDoTime, montarMataMata, posicao, probAvancar, probJogo, resumoTime,
} from '../../shared/campeonato/scout';
import { ChanceCorrida, VAGAS_MATA_MATA, corridaClassificacao, turnosDosJogos } from '../../shared/campeonato/temporada';
import { FonteSerie, Serie, TimeInfo, dadosDaSerie } from '../categoria/dados-categoria';
import { hojeIso } from '../categoria/categoria.dados';

export type { Serie } from '../categoria/dados-categoria';
export type FaseMM = 'quartas' | 'semifinais' | 'final' | 'terceiro';
/** Grupo do seletor de rodadas: turno 1..3 ou a fase final. */
export type Grupo = 1 | 2 | 3 | 'final';

/** Mínimo de resultados na categoria para mostrar probabilidades. */
export const MIN_RESULTADOS_PROB = 5;
export const INICIO_TEMPORADA = '01/02/2027';

export interface JogoScout {
  /** Chave única: "n12", "quartas-0-ida", "terceiro-0-unico". */
  id: string;
  /** Número do jogo na tabela (1..165) — só na 1ª fase. */
  n: number | null;
  grupo: Grupo;
  turno: 1 | 2 | 3 | null;
  fase: FaseMM | null;
  indice: number | null;
  perna: 'ida' | 'volta' | 'unico' | null;
  rotulo: string;
  data: string;
  horario: string;
  mandante: string;
  visitante: string;
  /** Os dois lados já são times (no mata-mata, só depois da classificação). */
  definido: boolean;
  golsM: number | null;
  golsV: number | null;
  /** Segunda-feira da semana do jogo (AAAA-MM-DD). */
  semana: string;
}

export interface ScoutSerie {
  serie: Serie;
  temporada: number;
  aviso: string | null;
  hoje: string;
  info: Record<string, TimeInfo>;
  times: { name: string; icon: string }[];
  agenda: JogoScout[];
  /** Jogos com resultado (1ª fase + mata-mata), por data. */
  resultados: Jogo[];
  resultadosFase1: Jogo[];
  turnos: TimeTurno[][];
  geral: TimeTurno[];
  /** Algum resultado na categoria? */
  iniciada: boolean;
  /** Os 165 jogos da 1ª fase têm resultado (classificados definidos). */
  faseFinal: boolean;
  probAtivas: boolean;
  modelo: Modelo;
  placares: PlacaresMataMata;
  mataMata: MataMata;
  sumulas: SumulaDoJogo[];
  proximo: JogoScout | null;
}

const NOME_FASE: Record<FaseMM, string> = { quartas: 'Quartas', semifinais: 'Semifinal', final: 'Final', terceiro: 'Disputa de 3º lugar' };

/** Segunda-feira da semana de uma data AAAA-MM-DD. */
export function segundaDaSemana(iso: string): string {
  const [a, m, d] = iso.split('-').map(Number);
  const dt = new Date(a, m - 1, d);
  dt.setDate(dt.getDate() - ((dt.getDay() + 6) % 7));
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function placarPerna(d: Duelo, fase: FaseMM, perna: 'ida' | 'volta'): { m: string; v: string; gm: number | null; gv: number | null } {
  // Quartas: timeA é o melhor colocado e a ida é na casa do pior (timeB). Semis/final: timeA é o pior colocado.
  const p = d.placar;
  const aEmCasaNaIda = fase !== 'quartas';
  const nA = d.timeA?.name ?? '', nB = d.timeB?.name ?? '';
  if (perna === 'ida') return aEmCasaNaIda ? { m: nA, v: nB, gm: p.idaA, gv: p.idaB } : { m: nB, v: nA, gm: p.idaB, gv: p.idaA };
  return aEmCasaNaIda ? { m: nB, v: nA, gm: p.voltaB, gv: p.voltaA } : { m: nA, v: nB, gm: p.voltaA, gv: p.voltaB };
}

function placeholder(rotulo: string, lado: 0 | 1, fase: FaseMM, indice: number): string {
  const pos = rotulo.match(/(\d+)º x (\d+)º/);
  if (pos) return `${pos[lado + 1]}º colocado`;
  if (fase === 'semifinais') return lado === 0 ? `Vencedor ${indice === 0 ? '3º×6º / 2º×7º' : '4º×5º'}` : `Vencedor ${indice === 0 ? '2º×7º / 3º×6º' : '1º×8º'}`;
  if (fase === 'final') return lado === 0 ? 'Vencedor da Semifinal 1' : 'Vencedor da Semifinal 2';
  return 'A definir';
}

function montar(serie: Serie, fonte: FonteSerie, sumulas: SumulaDoJogo[], hoje: string): ScoutSerie {
  const info: Record<string, TimeInfo> = {};
  for (const t of fonte.times) info[t.nome] = t;
  const nomes = new Set(fonte.jogos.flatMap(j => [j.mandante, j.visitante]));
  const times = [...nomes].sort((a, b) => a.localeCompare(b, 'pt-BR')).map(n => ({ name: n, icon: info[n]?.escudo ?? '' }));

  // 1ª fase: um resultado só conta com gols e data já passada (mesma regra da página da categoria).
  const ordenados = [...fonte.jogos].sort((a, b) => a.data.localeCompare(b.data));
  const agenda1: JogoScout[] = ordenados.map((j, i) => {
    const g = j.gols;
    const jogado = !!g && g[0] != null && g[1] != null && j.data <= hoje;
    const n = (j as { n?: number }).n ?? i + 1;
    return {
      id: 'n' + n, n, grupo: j.turno, turno: j.turno, fase: null, indice: null, perna: null, rotulo: `${j.turno}º turno · jogo ${n}`,
      data: j.data, horario: '', mandante: j.mandante, visitante: j.visitante, definido: true,
      golsM: jogado ? g![0] : null, golsV: jogado ? g![1] : null, semana: segundaDaSemana(j.data),
    };
  });
  const resultadosFase1: Jogo[] = agenda1.filter(j => j.golsM !== null)
    .map(j => ({ turno: j.turno!, data: j.data, mandante: j.mandante, visitante: j.visitante, gols: [j.golsM!, j.golsV!] }));

  const turnos = turnosDosJogos(times, fonte.jogos, resultadosFase1);
  const geral = classificacaoGeral(turnos);
  const faseFinal = resultadosFase1.length > 0 && resultadosFase1.length >= fonte.jogos.length;
  const mataMata = montarMataMata(faseFinal ? geral : [], fonte.placares);

  // Mata-mata: pernas com datas do calendário oficial; nomes só depois da classificação.
  const cal = fonte.calendario;
  const agendaMM: JogoScout[] = [];
  const pernas = (d: Duelo, fase: FaseMM, indice: number, c: { ida: { data: string; horario: string }; volta: { data: string; horario: string } } | undefined | null) => {
    if (!c) return;
    for (const perna of ['ida', 'volta'] as const) {
      const pp = placarPerna(d, fase, perna);
      const defin = !!d.timeA && !!d.timeB;
      const ph = (lado: 0 | 1) => placeholder(d.rotulo, lado, fase, indice);
      // sem times definidos: ida na casa do pior colocado (lado 1 nas quartas, lado 0 nas outras fases)
      const casaIda: 0 | 1 = fase === 'quartas' ? 1 : 0;
      const [m, v] = defin ? [pp.m, pp.v] : perna === 'ida' ? [ph(casaIda), ph((1 - casaIda) as 0 | 1)] : [ph((1 - casaIda) as 0 | 1), ph(casaIda)];
      const rot = fase === 'quartas' ? `Quartas ${d.rotulo.replace(' x ', '×')}` : fase === 'semifinais' ? `Semifinal ${indice + 1}` : 'Final';
      const data = c[perna].data;
      agendaMM.push({
        id: `${fase}-${indice}-${perna}`, n: null, grupo: 'final', turno: null, fase, indice, perna, rotulo: `${rot} · ${perna}`,
        data, horario: c[perna].horario, mandante: m, visitante: v, definido: defin,
        golsM: defin ? pp.gm : null, golsV: defin ? pp.gv : null, semana: data ? segundaDaSemana(data) : '',
      });
    }
  };
  mataMata.quartas.forEach((d, i) => pernas(d, 'quartas', i, cal.quartas[i]));
  mataMata.semifinais.forEach((d, i) => pernas(d, 'semifinais', i, cal.semifinais[i]));
  pernas(mataMata.final, 'final', 0, cal.final);
  if (cal.terceiro) {
    const tA = mataMata.semifinais[0].perdedor, tB = mataMata.semifinais[1].perdedor;
    const pl = fonte.placares.terceiroLugar, defin = !!tA && !!tB;
    agendaMM.push({
      id: 'terceiro-0-unico', n: null, grupo: 'final', turno: null, fase: 'terceiro', indice: 0, perna: 'unico', rotulo: NOME_FASE.terceiro,
      data: cal.terceiro.data, horario: cal.terceiro.horario,
      mandante: tA?.name ?? 'Perdedor da Semifinal 1', visitante: tB?.name ?? 'Perdedor da Semifinal 2', definido: defin,
      golsM: defin ? pl.golsA : null, golsV: defin ? pl.golsB : null, semana: segundaDaSemana(cal.terceiro.data),
    });
  }
  agendaMM.sort((a, b) => a.data.localeCompare(b.data) || a.horario.localeCompare(b.horario));
  const resultadosMM: Jogo[] = agendaMM.filter(j => j.definido && j.golsM !== null && j.golsV !== null)
    .map(j => ({ turno: 3, data: j.data, mandante: j.mandante, visitante: j.visitante, gols: [j.golsM!, j.golsV!], fase: j.fase!, perna: j.perna! }));

  const agenda = [...agenda1, ...agendaMM];
  const resultados = [...resultadosFase1, ...resultadosMM];
  const proximo = agenda.find(j => j.golsM === null && !!j.data && j.data >= hoje) ?? null;

  return {
    serie, temporada: fonte.temporada, aviso: fonte.aviso, hoje, info, times, agenda, resultados, resultadosFase1, turnos, geral,
    iniciada: resultados.length > 0, faseFinal, probAtivas: resultados.length >= MIN_RESULTADOS_PROB,
    modelo: criarModelo(resultados), placares: fonte.placares, mataMata, sumulas, proximo,
  };
}


const cache = new Map<string, ScoutSerie>();
export function scoutDaSerie(serie: Serie): ScoutSerie {
  let s = cache.get(serie);
  if (!s) {
    s = montar(serie, dadosDaSerie(serie), serie === 'A' ? SUMULAS_2027_A : SUMULAS_2027_B, hojeIso());
    cache.set(serie, s);
  }
  return s;
}

// ----------------------------------------------------------------------------
// Corrida pela classificação e chances de título (memorizadas)
// ----------------------------------------------------------------------------

const cacheCorrida = new WeakMap<ScoutSerie, Map<string, ChanceCorrida> | null>();
/** Chance de G-8 e de 1º lugar (Monte Carlo, 3.000 simulações). null = ainda sem dados suficientes ou fase encerrada. */
export function corrida(s: ScoutSerie): Map<string, ChanceCorrida> | null {
  if (!cacheCorrida.has(s)) {
    const r = s.probAtivas && !s.faseFinal
      ? new Map(corridaClassificacao(s.modelo, s.times, dadosDaSerie(s.serie).jogos, s.resultadosFase1, 3000).map(c => [c.nome, c]))
      : null;
    cacheCorrida.set(s, r);
  }
  return cacheCorrida.get(s)!;
}

const cacheTitulo = new WeakMap<ScoutSerie, ChanceTitulo[] | null>();
/** Chances de semifinal, final e título (só na fase final). */
export function chancesNaFaseFinal(s: ScoutSerie): ChanceTitulo[] | null {
  if (!cacheTitulo.has(s)) cacheTitulo.set(s, s.faseFinal ? chancesTitulo(s.modelo, s.geral, s.mataMata) : null);
  return cacheTitulo.get(s)!;
}

/** Eliminados no mata-mata (perderam um confronto já decidido). */
export function eliminados(s: ScoutSerie): Set<string> {
  return new Set([...s.mataMata.quartas, ...s.mataMata.semifinais, s.mataMata.final].map(d => d.perdedor?.name).filter((n): n is string => !!n));
}

// ----------------------------------------------------------------------------
// Raio-X
// ----------------------------------------------------------------------------

export type Res = 'V' | 'E' | 'D';
export interface FormaItem { r: Res; adv: string; gp: number; gc: number; data: string; }

export interface LadoRaioX {
  nome: string;
  escudo: string;
  slug: string;
  pos: number | null;
  pontos: number;
  jogos: number;
  vitorias: number;
  empates: number;
  derrotas: number;
  golsPro: number;
  golsContra: number;
  aproveitamento: number;
  forma: FormaItem[];
  marcadores: Marcador[];
}

export interface LinhaComparativo { rotulo: string; a: number; b: number; fmt: 'int' | 'pct' | 'dec' | 'pos'; maior: boolean; }

export interface RaioX {
  /** 'antes' = jogo já disputado (números de antes dele); 'agora' = até o último resultado. */
  base: 'antes' | 'agora';
  nResultados: number;
  a: LadoRaioX;
  b: LadoRaioX;
  prob: ProbJogo | null;
  h2h: Historico;
  comparativo: LinhaComparativo[];
}

function ladoRaioX(s: ScoutSerie, nome: string, geral: TimeTurno[], resultados: Jogo[], sumulas: SumulaDoJogo[], comPos: boolean): LadoRaioX {
  const r = resumoTime(nome, geral, resultados, []);
  return {
    nome, escudo: s.info[nome]?.escudo ?? '', slug: s.info[nome]?.slug ?? '',
    pos: comPos ? r.posicao : null, pontos: r.pontos, jogos: r.jogos, vitorias: r.vitorias, empates: r.empates, derrotas: r.derrotas,
    golsPro: r.golsPro, golsContra: r.golsContra, aproveitamento: r.aproveitamento,
    forma: forma(resultados, nome),
    marcadores: marcadoresDoTime(sumulas, nome, 3),
  };
}

export function forma(resultados: Jogo[], nome: string, n = 5): FormaItem[] {
  return jogosDoTime(resultados, nome).slice(-n).map(j => ({ r: j.resultado, adv: j.adversario, gp: j.gp, gc: j.gc, data: j.jogo.data }));
}

/** Raio-X de dois times: tudo calculado com os resultados anteriores a `antesDe` (ou todos, se null). */
export function raioX(s: ScoutSerie, a: string, b: string, antesDe: string | null): RaioX {
  const resultados = antesDe ? s.resultados.filter(j => j.data < antesDe) : s.resultados;
  const fase1 = resultados.filter(j => !j.fase);
  const sumulas = antesDe ? s.sumulas.filter(j => j.data < antesDe) : s.sumulas;
  const geral = antesDe ? classificacaoGeral(turnosDosJogos(s.times, dadosDaSerie(s.serie).jogos, fase1)) : s.geral;
  // campanha da 1ª fase + jogos do mata-mata (pontos/TPG ficam os da 1ª fase)
  const geralTemp = geral.map(t => {
    const r = { ...t };
    for (const j of resultados.filter(x => x.fase && (x.mandante === t.name || x.visitante === t.name))) {
      const casa = j.mandante === t.name, gp = j.gols[casa ? 0 : 1], gc = j.gols[casa ? 1 : 0];
      r.games++; r.goalsFor += gp; r.goalsAgainst += gc; r.SaldoGols += gp - gc;
      if (gp > gc) r.wins++; else if (gp === gc) r.draws++; else r.losses++;
    }
    return r;
  });
  const comPos = fase1.length > 0;
  const la = ladoRaioX(s, a, geralTemp, resultados, sumulas, comPos);
  const lb = ladoRaioX(s, b, geralTemp, resultados, sumulas, comPos);
  if (comPos) { la.pos = posicao(geral, a) + 1; lb.pos = posicao(geral, b) + 1; }
  const prob = resultados.length >= MIN_RESULTADOS_PROB ? probJogo(antesDe ? criarModelo(resultados) : s.modelo, a, b) : null;
  const ra = resumoTime(a, geralTemp, resultados, []), rb = resumoTime(b, geralTemp, resultados, []);
  const comparativo: LinhaComparativo[] = [];
  if (resultados.length) {
    if (la.pos && lb.pos) comparativo.push({ rotulo: 'Posição na classificação', a: la.pos, b: lb.pos, fmt: 'pos', maior: false });
    comparativo.push(
      { rotulo: 'Pontos (TPG)', a: geral.find(t => t.name === a)?.points ?? 0, b: geral.find(t => t.name === b)?.points ?? 0, fmt: 'int', maior: true },
      { rotulo: 'Aproveitamento', a: ra.aproveitamento, b: rb.aproveitamento, fmt: 'pct', maior: true },
      { rotulo: 'Gols marcados por jogo', a: ra.mediaGolsPro, b: rb.mediaGolsPro, fmt: 'dec', maior: true },
      { rotulo: 'Gols sofridos por jogo', a: ra.mediaGolsContra, b: rb.mediaGolsContra, fmt: 'dec', maior: false },
      { rotulo: 'Jogos sem sofrer gol', a: ra.semSofrerGols, b: rb.semSofrerGols, fmt: 'int', maior: true },
      { rotulo: 'Maior sequência invicta', a: ra.invencibilidade, b: rb.invencibilidade, fmt: 'int', maior: true },
    );
    const da = disciplina(sumulas, a), db = disciplina(sumulas, b);
    if (da.jogos && db.jogos) {
      comparativo.push(
        { rotulo: 'Amarelos por jogo', a: da.amarelosPorJogo, b: db.amarelosPorJogo, fmt: 'dec', maior: false },
        { rotulo: 'Expulsões', a: da.vermelhos, b: db.vermelhos, fmt: 'int', maior: false },
      );
    }
  }
  return { base: antesDe ? 'antes' : 'agora', nResultados: resultados.length, a: la, b: lb, prob, h2h: historico(resultados, a, b), comparativo };
}

/** Confronto de ida e volta do mata-mata: chance de avançar (com o placar já disputado) e o que falta. */
export interface RaioXConfronto {
  fase: FaseMM;
  indice: number;
  titulo: string;
  duelo: Duelo;
  pernas: JogoScout[];
  vantagem: string | null;
  chanceA: number | null;
  totalA: number | null;
  totalB: number | null;
  raio: RaioX | null;
  precisa: { casa: string; fora: string; precisaCasa: string; precisaFora: string; ida: string } | null;
}

export function duelos(s: ScoutSerie, fase: FaseMM): Duelo[] {
  return fase === 'quartas' ? s.mataMata.quartas : fase === 'semifinais' ? s.mataMata.semifinais : fase === 'final' ? [s.mataMata.final] : [];
}

export function raioXConfronto(s: ScoutSerie, fase: FaseMM, indice: number): RaioXConfronto | null {
  const lista = duelos(s, fase);
  if (!lista.length) return null;
  const i = Math.min(Math.max(0, indice), lista.length - 1);
  const d = lista[i];
  const pernas = s.agenda.filter(j => j.fase === fase && j.indice === i);
  const titulo = fase === 'quartas' ? `Quartas de final · ${d.rotulo.replace(' x ', ' × ')}` : fase === 'semifinais' ? `Semifinal ${i + 1}` : 'Final';
  const base: RaioXConfronto = { fase, indice: i, titulo, duelo: d, pernas, vantagem: null, chanceA: null, totalA: null, totalB: null, raio: null, precisa: null };
  if (!d.timeA || !d.timeB) return base;
  const a = d.timeA.name, b = d.timeB.name;
  const vantagemA = posicao(s.geral, a) <= posicao(s.geral, b);
  const p = d.placar;
  const soma = (x: number | null, y: number | null) => (x ?? 0) + (y ?? 0);
  const algum = p.idaA !== null || p.voltaA !== null;
  return {
    ...base,
    vantagem: vantagemA ? a : b,
    chanceA: s.probAtivas && !d.completo ? probAvancar(s.modelo, a, b, p, vantagemA) : null,
    totalA: algum ? soma(p.idaA, p.voltaA) : null,
    totalB: algum ? soma(p.idaB, p.voltaB) : null,
    // Raio-X do próximo jogo do confronto (mandante à esquerda); depois do fim, da volta.
    raio: (() => { const pj = pernas.find(j => j.golsM === null) ?? pernas.at(-1); return pj?.definido ? raioX(s, pj.mandante, pj.visitante, null) : raioX(s, a, b, null); })(),
    precisa: situacaoDaVolta(a, b, vantagemA, p),
  };
}

function situacaoDaVolta(a: string, b: string, vantagemA: boolean, p: PlacarConfronto) {
  if (p.idaA === null || p.idaB === null || (p.voltaA !== null && p.voltaB !== null)) return null;
  const casa = vantagemA ? a : b, fora = vantagemA ? b : a;
  const saldoA = p.idaA - p.idaB;
  const precisa = (time: string) => {
    const ehA = time === a;
    const saldo = ehA ? saldoA : -saldoA;
    const temVantagem = ehA ? vantagemA : !vantagemA;
    const m = -saldo + (temVantagem ? 0 : 1);
    if (m <= -1) return `avança com empate, vitória ou até perdendo por ${-m} gol${-m > 1 ? 's' : ''}`;
    if (m === 0) return 'avança com empate ou vitória';
    if (m === 1) return 'precisa vencer por qualquer placar';
    return `precisa vencer por ${m} gols de diferença`;
  };
  const lider = saldoA === 0 ? null : (saldoA > 0 ? a : b);
  return {
    casa, fora, precisaCasa: precisa(casa), precisaFora: precisa(fora),
    ida: lider ? `${lider} venceu a ida por ${Math.max(p.idaA, p.idaB)} a ${Math.min(p.idaA, p.idaB)}` : `A ida terminou empatada em ${p.idaA} a ${p.idaB}`,
  };
}

// ----------------------------------------------------------------------------
// Destaques e artilharia
// ----------------------------------------------------------------------------

/** Artilheiros da categoria: artilharia oficial se houver; senão, a soma das súmulas. */
export function artilheiros(s: ScoutSerie, limite = 10): { jogador: string; time: string; gols: number }[] {
  const oficial = dadosDaSerie(s.serie).artilharia;
  if (oficial.length) {
    return [...oficial].sort((a, b) => b.goals - a.goals || a.name.localeCompare(b.name, 'pt-BR')).slice(0, limite)
      .map(a => ({ jogador: a.name, time: a.time, gols: a.goals }));
  }
  return artilhariaDasSumulas(s.sumulas, limite).map(m => ({ jogador: m.jogador, time: m.time, gols: m.gols }));
}

/** Artilheiros de um time (artilharia oficial se houver; senão, súmulas). */
export function artilheirosDoTime(s: ScoutSerie, time: string, limite = 3): { jogador: string; gols: number }[] {
  const oficial = dadosDaSerie(s.serie).artilharia.filter(a => a.time === time);
  if (oficial.length) return [...oficial].sort((a, b) => b.goals - a.goals).slice(0, limite).map(a => ({ jogador: a.name, gols: a.goals }));
  return marcadoresDoTime(s.sumulas, time, limite).map(m => ({ jogador: m.jogador, gols: m.gols }));
}

/** Súmula de um jogo (para mostrar os gols do jogo depois que ele acontece). */
export function sumulaDoJogo(s: ScoutSerie, j: JogoScout): SumulaDoJogo | null {
  return s.sumulas.find(x => x.data === j.data && x.mandante === j.mandante && x.visitante === j.visitante) ?? null;
}

export { VAGAS_MATA_MATA };
