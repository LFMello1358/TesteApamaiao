// Cálculos da categoria (A ou B), feitos uma vez e usados pela página da categoria e
// pela página de cada time. Mesma lógica das antigas serie-a/serie-b:
// classificação geral = soma dos 3 turnos (pontos → vitórias → saldo → gols feitos),
// mata-mata pelo regulamento (montarMataMata), artilharia top 10, goleiros menos vazados.
// Só dados oficiais: nada de súmula (faltas, ausências).
// Os dados da temporada vêm só de ./dados-categoria.ts (dadosDaSerie).
import { classificacaoGeral, montarMataMata, posicao, Duelo } from '../../shared/campeonato/scout';
import { turnosDosJogos } from '../../shared/campeonato/temporada';
import {
  Artilheiro, Goleiro, Jogo, PlacarConfronto, PlacarJogoUnico, TimeElenco, TimeTurno,
} from '../../shared/models/campeonato.model';
import { dadosDaSerie, JogoAgenda, Serie, TimeInfo } from './dados-categoria';

export type { Serie } from './dados-categoria';
export type Fase = 'quartas' | 'semifinais' | 'final' | 'terceiro';

/** "França" → "franca" (endereço da página do time). */
export const slugTime = (nome: string) =>
  nome.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const rotaCategoria = (s: Serie) => `/categoria-${s.toLowerCase()}`;
export const rotaTime = (s: Serie, nome: string) => [rotaCategoria(s), 'times', dadosCategoria(s).info[nome]?.slug ?? slugTime(nome)];

/** Confronto do mata-mata já com datas, horários e mando (para a tela). */
export interface Confronto {
  fase: Fase;
  indice: number;          // índice usado no ?confronto= do Scout
  rotulo: string;
  timeA: TimeTurno | null; // mandante da ida (pior colocado)
  timeB: TimeTurno | null;
  /** Nome para exibir (time ou "4º colocado" / "A definir"). */
  nomeA: string;
  nomeB: string;
  /** O timeA joga a ida em casa? (semis/final: sim, timeA é o pior colocado; quartas: não). */
  aEmCasaNaIda: boolean;
  placar: PlacarConfronto;
  completo: boolean;
  totalA: number | null;
  totalB: number | null;
  vencedor: TimeTurno | null;
  perdedor: TimeTurno | null;
  empateAgregado: boolean;
  status: string;
  dataIda: string;  // AAAA-MM-DD ('' se ainda sem data)
  dataVolta: string;
  horarioIda: string;
  horarioVolta: string;
}

export interface TerceiroLugar {
  timeA: TimeTurno | null;
  timeB: TimeTurno | null;
  nomeA: string;
  nomeB: string;
  placar: PlacarJogoUnico;
  completo: boolean;
  vencedor: TimeTurno | null;
  perdedor: TimeTurno | null;
  empate: boolean;
  status: string;
  data: string;
  horario: string;
}

/** Jogo pronto para o cartão (1ª fase ou perna do mata-mata). Gols null = ainda não jogado. */
export interface JogoCartao {
  data: string; // AAAA-MM-DD
  turno?: number;
  horario?: string;
  rotulo?: string;
  mandante: string;
  visitante: string;
  golsM: number | null;
  golsV: number | null;
}

export interface DadosCategoria {
  serie: Serie;
  temporada: number;
  aviso: string | null;
  /** Times da temporada por nome (escudo, cores, slug, uniforme). */
  info: Record<string, TimeInfo>;
  bloqueios: { data: string; rotulo: string }[];
  turnos: TimeTurno[][];      // ordenados, [1º, 2º, 3º]
  geral: TimeTurno[];
  /** Algum jogo da 1ª fase já tem resultado? */
  iniciada: boolean;
  artilharia: Artilheiro[];   // completa, ordenada
  artilheirosTop: Artilheiro[];
  goleiros: Goleiro[];
  elenco: TimeElenco[];
  /** Times da categoria, em ordem alfabética. */
  times: TimeInfo[];
  jogos: JogoCartao[];        // 1ª fase, por data
  quartas: Confronto[];
  semifinais: Confronto[];
  final: Confronto;
  terceiro: TerceiroLugar;
  jogosMataMata: JogoCartao[];
  proximo: JogoCartao | null;
  pdfs: { rotulo: string; url: string }[];
  escudo: Record<string, string>;
}

const alfa = (a: string, b: string) => a.localeCompare(b, 'pt-BR', { sensitivity: 'base' });
const ordenarTurno = (t: TimeTurno[]) => t.map(x => ({ ...x, players: [] })).sort((a, b) =>
  b.points - a.points || b.wins - a.wins || b.SaldoGols - a.SaldoGols || b.goalsFor - a.goalsFor);

function confronto(d: Duelo, fase: Fase, indice: number, ida: string, volta: string, hIda: string, hVolta: string): Confronto {
  // Quartas: timeA é o melhor colocado (4º em "4º x 5º"); a ida é na casa do pior (timeB).
  const pos = d.rotulo.match(/(\d+)º x (\d+)º/);
  const nomeA = d.timeA?.name ?? (pos ? `${pos[1]}º colocado` : 'A definir');
  const nomeB = d.timeB?.name ?? (pos ? `${pos[2]}º colocado` : 'A definir');
  const totalA = d.completo ? d.placar.idaA! + d.placar.voltaA! : null;
  const totalB = d.completo ? d.placar.idaB! + d.placar.voltaB! : null;
  const empateAgregado = d.completo && totalA === totalB;
  let status = 'Aguardando resultados';
  if (!d.timeA || !d.timeB) status = fase === 'quartas' ? 'Aguardando o fim da fase de classificação' : 'Aguardando a fase anterior';
  else if (d.vencedor) status = (fase === 'final' ? 'Campeão: ' : 'Classificado: ') + d.vencedor.name + (empateAgregado ? ' (vantagem do empate)' : '');
  return {
    fase, indice, rotulo: d.rotulo, timeA: d.timeA, timeB: d.timeB, nomeA, nomeB, aEmCasaNaIda: fase !== 'quartas', placar: d.placar, completo: d.completo,
    totalA, totalB, vencedor: d.vencedor, perdedor: d.perdedor, empateAgregado, status,
    dataIda: ida, dataVolta: volta, horarioIda: hIda, horarioVolta: hVolta,
  };
}

function montar(serie: Serie): DadosCategoria {
  const f = dadosDaSerie(serie);
  const cal = f.calendario;
  const hoje = hojeIso();
  // Turnos calculados dos RESULTADOS da agenda (mesma fonte do Scout): um resultado só conta
  // com gols e data já passada. Os arrays TURNO_* digitados ficam só como lista de times/escudos.
  const escudos = new Map<string, string>();
  for (const t of f.times) escudos.set(t.nome, t.escudo);
  for (const t of f.turnos.flat()) if (!escudos.has(t.name)) escudos.set(t.name, t.icon);
  const nomesTimes = [...new Set([...f.turnos.flat().map(t => t.name), ...f.jogos.flatMap(j => [j.mandante, j.visitante])])].sort(alfa);
  const resultados: Jogo[] = f.jogos
    .filter(j => !!j.gols && j.gols[0] != null && j.gols[1] != null && j.data <= hoje)
    .map(j => ({ turno: j.turno, data: j.data, mandante: j.mandante, visitante: j.visitante, gols: j.gols as [number, number] }));
  const turnosCalc = turnosDosJogos(nomesTimes.map(n => ({ name: n, icon: escudos.get(n) ?? '' })), f.jogos, resultados);
  const turnos = turnosCalc.map(ordenarTurno);
  const geral = classificacaoGeral(turnosCalc);
  const iniciada = geral.some(t => t.wins + t.draws + t.losses > 0);
  // Sem jogo na 1ª fase, o chaveamento fica "a definir" (não monta com a tabela zerada).
  const mm = montarMataMata(iniciada ? geral : [], f.placares);

  const vazio = { ida: { data: '', horario: '' }, volta: { data: '', horario: '' } };
  const mk = (d: Duelo, fase: Fase, i: number, c = vazio) => confronto(d, fase, i, c.ida.data, c.volta.data, c.ida.horario, c.volta.horario);
  const quartas = mm.quartas.map((d, i) => mk(d, 'quartas', i, cal.quartas[i]));
  const semifinais = mm.semifinais.map((d, i) => mk({ ...d, rotulo: `Semifinal ${i + 1}` }, 'semifinais', i, cal.semifinais[i]));
  const final = mk(mm.final, 'final', 0, cal.final ?? vazio);

  // 3º lugar: jogo único entre os perdedores das semifinais; empate favorece o melhor TPG (2.4.3).
  const pl = f.placares.terceiroLugar;
  const tA = mm.semifinais[0].perdedor, tB = mm.semifinais[1].perdedor;
  const completo = pl.golsA !== null && pl.golsB !== null;
  const empate = completo && pl.golsA === pl.golsB;
  let vT: TimeTurno | null = null;
  if (tA && tB && completo) vT = empate ? (posicao(geral, tA.name) <= posicao(geral, tB.name) ? tA : tB) : (pl.golsA! > pl.golsB! ? tA : tB);
  const terceiro: TerceiroLugar = {
    timeA: tA, timeB: tB, nomeA: tA?.name ?? 'Perdedor da Semifinal 1', nomeB: tB?.name ?? 'Perdedor da Semifinal 2', placar: pl, completo, vencedor: vT, perdedor: vT ? (vT === tA ? tB : tA) : null, empate,
    data: cal.terceiro?.data ?? '', horario: cal.terceiro?.horario ?? '',
    status: !tA || !tB ? 'Aguardando semifinais' : !completo ? 'Aguardando resultado'
      : '3º lugar: ' + vT!.name + (empate ? ' (vantagem do empate)' : ''),
  };

  // Pernas do mata-mata como jogos; a ida é na casa do pior colocado, a volta na do melhor.
  const pernas = (c: Confronto, nome: string): JogoCartao[] => {
    if (!c.dataIda && !c.dataVolta) return [];
    const p = c.placar;
    const [m1, v1, gm1, gv1] = c.aEmCasaNaIda ? [c.nomeA, c.nomeB, p.idaA, p.idaB] : [c.nomeB, c.nomeA, p.idaB, p.idaA];
    const [m2, v2, gm2, gv2] = c.aEmCasaNaIda ? [c.nomeB, c.nomeA, p.voltaB, p.voltaA] : [c.nomeA, c.nomeB, p.voltaA, p.voltaB];
    return [
      { data: c.dataIda, horario: c.horarioIda, rotulo: `${nome} · ida`, mandante: m1, visitante: v1, golsM: gm1, golsV: gv1 },
      { data: c.dataVolta, horario: c.horarioVolta, rotulo: `${nome} · volta`, mandante: m2, visitante: v2, golsM: gm2, golsV: gv2 },
    ];
  };
  const jogosMataMata: JogoCartao[] = [
    ...quartas.flatMap((c, i) => pernas(c, `Quartas ${i + 1}`)),
    ...semifinais.flatMap((c, i) => pernas(c, `Semifinal ${i + 1}`)),
    ...pernas(final, 'Final'),
    ...(terceiro.data ? [{ data: terceiro.data, horario: terceiro.horario, rotulo: 'Disputa de 3º lugar', mandante: terceiro.nomeA, visitante: terceiro.nomeB, golsM: pl.golsA, golsV: pl.golsB }] : []),
  ].sort((a, b) => a.data.localeCompare(b.data) || (a.horario ?? '').localeCompare(b.horario ?? ''));

  // 1ª fase: um resultado só conta se houver gols e a data já tiver passado (jogos futuros = agendados).
  const jogos: JogoCartao[] = [...f.jogos].sort((a, b) => a.data.localeCompare(b.data)).map((j: JogoAgenda) => {
    const g = j.gols as [number, number] | null | undefined;
    const jogado = !!g && g[0] != null && g[1] != null && j.data <= hoje;
    return { data: j.data, turno: j.turno, mandante: j.mandante, visitante: j.visitante, golsM: jogado ? g![0] : null, golsV: jogado ? g![1] : null };
  });

  const proximo = [...jogos, ...jogosMataMata]
    .filter(j => j.data && j.data >= hoje && j.golsM === null)
    .sort((a, b) => a.data.localeCompare(b.data))[0] ?? null;

  const artilharia = f.artilharia.map(a => ({ ...a })).sort((a, b) => b.goals - a.goals || alfa(a.name, b.name));
  const goleiros = f.goleiros.map(g => ({ ...g })).sort((a, b) => a.goalsConceded - b.goalsConceded || alfa(a.name, b.name));

  const info: Record<string, TimeInfo> = {};
  for (const t of f.times) info[t.nome] = t;
  // times que só aparecem nas tabelas (sem cadastro): escudo da tabela, sem cores
  for (const t of [...f.turnos.flat(), ...f.elenco]) info[t.name] ??= { nome: t.name, slug: slugTime(t.name), escudo: t.icon, cores: [] };
  const nomes = new Set([...f.turnos.flat().map(t => t.name), ...f.jogos.flatMap(j => [j.mandante, j.visitante])]);
  const times = [...nomes].filter(n => info[n]).sort(alfa).map(n => info[n]);
  const escudo: Record<string, string> = {};
  for (const n in info) escudo[n] = info[n].escudo;

  return {
    serie, temporada: f.temporada, aviso: f.aviso, info, bloqueios: f.bloqueios, turnos, geral, iniciada, artilharia, artilheirosTop: artilharia.slice(0, 10),
    goleiros: goleiros.slice(0, 11), elenco: [...f.elenco].sort((a, b) => alfa(a.name, b.name)), times,
    jogos, quartas, semifinais, final, terceiro, jogosMataMata, proximo, pdfs: f.pdfs, escudo,
  };
}

const cache: Partial<Record<Serie, DadosCategoria>> = {};
export function dadosCategoria(serie: Serie): DadosCategoria {
  return cache[serie] ??= montar(serie);
}

// ---------- formatação de datas (AAAA-MM-DD é data local, sem fuso) ----------
const DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const partes = (iso: string) => iso.split('-').map(Number) as [number, number, number];
/** "2026-12-10" → "qui, 10/12" */
export function dataCurta(iso: string): string {
  if (!iso) return 'Data a definir';
  const [a, m, d] = partes(iso);
  return `${DIAS[new Date(a, m - 1, d).getDay()]}, ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}`;
}
/** "2026-02-02" → "fevereiro de 2026" */
export function mesAno(iso: string): string {
  if (!iso) return 'Data a definir';
  const [a, m] = partes(iso);
  return `${MESES[m - 1]} de ${a}`;
}
/** "21:00" → "21h" */
export const hora = (h?: string) => h ? h.replace(':00', 'h').replace(':', 'h') : '';
/** Hoje em AAAA-MM-DD (data local). */
export function hojeIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
