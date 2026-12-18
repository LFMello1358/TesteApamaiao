import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, computed, inject, linkedSignal, viewChildren } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SubnavCategoriaComponent } from '../../shell/subnav-categoria.component';
import { linkSecao } from '../../shell/navegacao';
import {
  curiosidades, eficienciaArtilheiros, eficienciaGoleiros, maioresAtuacoes, metricasPorJogo, montarMataMata, Duelo, PLACAR_VAZIO,
} from '../../shared/campeonato/scout';
import { dadosDaSerie } from '../categoria/dados-categoria';
import { NOTAS_FASE_FINAL_2027 } from '../../shared/data/2027/tabela-2027';
import { PlacaresMataMata } from '../../shared/models/campeonato.model';
import { dadosCategoria, dataCurta, hora, rotaTime } from '../categoria/categoria.dados';
import { HORARIO_PREVISTO } from '../categoria/agenda-exportar';
import {
  FaseMM, Grupo, INICIO_TEMPORADA, JogoScout, LinhaComparativo, MIN_RESULTADOS_PROB, VAGAS_MATA_MATA, artilheiros, chancesNaFaseFinal,
  corrida, eliminados, raioX, raioXConfronto, scoutDaSerie, sumulaDoJogo,
} from './scout.dados';

type Selecao = { tipo: 'jogo'; jogo: JogoScout } | { tipo: 'confronto'; fase: FaseMM; indice: number };

const GRUPOS: { id: Grupo; rotulo: string }[] = [
  { id: 1, rotulo: '1º turno' }, { id: 2, rotulo: '2º turno' }, { id: 3, rotulo: '3º turno' }, { id: 'final', rotulo: 'Fase final' },
];
const FASES: FaseMM[] = ['quartas', 'semifinais', 'final', 'terceiro'];
const RES_EXTENSO = { V: 'Vitória', E: 'Empate', D: 'Derrota' } as const;

function placaresVazios(): PlacaresMataMata {
  return { quartas: { q1: PLACAR_VAZIO, q2: PLACAR_VAZIO, q3: PLACAR_VAZIO, q4: PLACAR_VAZIO }, semifinais: { s1: PLACAR_VAZIO, s2: PLACAR_VAZIO }, final: PLACAR_VAZIO, terceiroLugar: { golsA: null, golsB: null } };
}

/**
 * Scout da temporada (/categoria-a|b/scout): todas as rodadas e fases de 2027.
 * Seletor de rodadas (turno → semana → jogo), Raio-X do jogo (?jogo=n) ou do confronto do mata-mata
 * (?fase=&confronto=, links antigos), corrida pela classificação / chances de título e destaques da semana.
 * Dados: scout.dados.ts (classificação calculada dos resultados; Poisson só com resultados de 2027).
 */
@Component({
  selector: 'app-scout',
  imports: [RouterLink, SubnavCategoriaComponent],
  templateUrl: './scout.component.html',
  styleUrl: './scout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScoutComponent {
  private readonly rota = inject(ActivatedRoute);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly serie: 'A' | 'B' = this.rota.snapshot.data['serie'] === 'B' ? 'B' : 'A';
  readonly s = scoutDaSerie(this.serie);
  /** Mata-mata só aparece quando faltam 8 rodadas ou menos para acabar o 3º turno. */
  readonly mataVisivel = dadosCategoria(this.serie).mataVisivel;
  private readonly agenda = this.mataVisivel ? this.s.agenda : this.s.agenda.filter(j => !j.fase);
  readonly linkJogos = linkSecao(this.serie, 'jogos');
  readonly grupos = this.mataVisivel ? GRUPOS : GRUPOS.filter(g => g.id !== 'final');
  readonly notas = NOTAS_FASE_FINAL_2027[this.serie];
  readonly inicio = INICIO_TEMPORADA;
  readonly minProb = MIN_RESULTADOS_PROB;
  readonly vagas = VAGAS_MATA_MATA;
  readonly resExtenso = RES_EXTENSO;
  readonly dataCurta = dataCurta;
  readonly hora = hora;

  private readonly qp = toSignal(this.rota.queryParamMap, { initialValue: this.rota.snapshot.queryParamMap });
  private readonly abas = viewChildren<ElementRef<HTMLButtonElement>>('aba');

  /** Jogo/confronto aberto no Raio-X: ?jogo=n, ?fase=&confronto= (links antigos) ou o próximo jogo. */
  readonly selecao = computed<Selecao>(() => {
    const q = this.qp();
    const n = Number(q.get('jogo'));
    const porN = n ? this.agenda.find(j => j.n === n) : undefined;
    if (porN) return { tipo: 'jogo', jogo: porN };
    const f = q.get('fase') as FaseMM | null;
    if (this.mataVisivel && f && FASES.includes(f)) {
      if (f === 'terceiro') return { tipo: 'jogo', jogo: this.agenda.find(j => j.fase === 'terceiro')! };
      return { tipo: 'confronto', fase: f, indice: Math.max(0, Number(q.get('confronto')) || 0) };
    }
    const prox = this.s.proximo && (this.mataVisivel || !this.s.proximo.fase) ? this.s.proximo : undefined;
    const p = prox ?? this.agenda.filter(j => j.golsM !== null).at(-1) ?? this.agenda[0];
    return p.fase && p.fase !== 'terceiro' ? { tipo: 'confronto', fase: p.fase, indice: p.indice ?? 0 } : { tipo: 'jogo', jogo: p };
  });

  /** Jogo de referência da seleção (no confronto: a próxima perna, ou a última). */
  readonly jogoRef = computed<JogoScout>(() => {
    const sel = this.selecao();
    if (sel.tipo === 'jogo') return sel.jogo;
    const pernas = this.agenda.filter(j => j.fase === sel.fase && j.indice === Math.min(sel.indice, sel.fase === 'quartas' ? 3 : sel.fase === 'semifinais' ? 1 : 0));
    return pernas.find(j => j.golsM === null) ?? pernas.at(-1) ?? this.agenda[0];
  });

  readonly grupo = linkedSignal<Grupo>(() => this.jogoRef().grupo);
  readonly semanas = computed(() => [...new Set(this.agenda.filter(j => j.grupo === this.grupo() && j.semana).map(j => j.semana))].sort());
  readonly semana = linkedSignal<string>(() => {
    const ref = this.jogoRef(), lista = this.semanas();
    if (ref.grupo === this.grupo() && lista.includes(ref.semana)) return ref.semana;
    const jogos = this.agenda.filter(j => j.grupo === this.grupo());
    const prox = jogos.find(j => j.golsM === null && j.data >= this.s.hoje);
    return prox?.semana ?? (jogos.every(j => j.golsM !== null) ? lista.at(-1)! : lista[0]);
  });
  readonly idxSemana = computed(() => this.semanas().indexOf(this.semana()));
  readonly jogosDaSemana = computed(() => this.agenda.filter(j => j.grupo === this.grupo() && j.semana === this.semana()));

  // ---------- Raio-X ----------
  readonly raioJogo = computed(() => {
    const sel = this.selecao();
    if (sel.tipo !== 'jogo') return null;
    const j = sel.jogo;
    const jogado = j.golsM !== null;
    const sumula = jogado ? sumulaDoJogo(this.s, j) : null;
    return {
      jogo: j, jogado,
      raio: j.definido ? raioX(this.s, j.mandante, j.visitante, jogado ? j.data : null) : null,
      gols: sumula ? sumula.gols.filter(g => !g.contra) : [],
      contra: sumula ? sumula.gols.filter(g => g.contra) : [],
      amarelos: sumula?.amarelos ?? [],
      vermelhos: sumula?.vermelhos ?? [],
    };
  });
  readonly raioConfronto = computed(() => {
    const sel = this.selecao();
    return sel.tipo === 'confronto' ? raioXConfronto(this.s, sel.fase, sel.indice) : null;
  });
  readonly raio = computed(() => this.raioJogo()?.raio ?? this.raioConfronto()?.raio ?? null);

  // ---------- Corrida / chances ----------
  readonly corrida = computed(() => {
    const c = corrida(this.s);
    return this.s.geral.map((t, i) => ({ pos: i + 1, t, c: c?.get(t.name) ?? null }));
  });
  readonly temCorrida = computed(() => !!corrida(this.s));
  readonly titulo = computed(() => {
    const ch = chancesNaFaseFinal(this.s);
    if (!ch) return null;
    const fora = eliminados(this.s);
    const lista = ch.map(c => ({ ...c, eliminado: fora.has(c.time.name) }));
    return [...lista.filter(c => !c.eliminado), ...lista.filter(c => c.eliminado)];
  });
  /** Chaveamento: o oficial na fase final; antes, "se a fase terminasse hoje". */
  readonly chave = computed(() => {
    const mm = this.s.faseFinal ? this.s.mataMata : montarMataMata(this.s.iniciada ? this.s.geral : [], placaresVazios());
    const col = (fase: FaseMM, ds: Duelo[]) => ds.map((d, i) => ({ fase, i, d, nomes: this.nomesDuelo(d, fase, i) }));
    return [
      { id: 'quartas' as FaseMM, nome: 'Quartas', itens: col('quartas', mm.quartas) },
      { id: 'semifinais' as FaseMM, nome: 'Semifinais', itens: col('semifinais', mm.semifinais) },
      { id: 'final' as FaseMM, nome: 'Final', itens: col('final', [mm.final]) },
    ];
  });

  // ---------- Destaques ----------
  readonly resultadosSemana = computed(() => this.jogosDaSemana().filter(j => j.golsM !== null));
  readonly atuacoesSemana = computed(() => {
    const dias = new Set(this.resultadosSemana().map(j => j.data));
    return maioresAtuacoes(this.s.sumulas.filter(x => dias.has(x.data)), 5);
  });
  readonly artilheiros = artilheiros(this.s, 5);
  readonly curiosidades = this.s.resultadosFase1.length ? curiosidades(this.s.resultadosFase1, this.s.geral).slice(0, 6) : [];

  // ---------- Estatísticas da categoria ----------
  readonly secoes = [
    { id: 'sc-rod', rotulo: 'Jogos da semana' }, { id: 'raio-x', rotulo: 'Raio-X' },
    { id: 'corrida', rotulo: 'Classificação' }, { id: 'estatisticas', rotulo: 'Estatísticas' },
    { id: 'artilharia', rotulo: 'Artilharia/Muralhas' }, { id: 'numeros', rotulo: 'Apamaião em Números' }, { id: 'destaques', rotulo: 'Destaques' },
  ].filter(x => x.id !== 'corrida' || this.mataVisivel);
  readonly estat = (() => {
    const s = this.s;
    const ativos = s.geral.filter(t => t.games > 0);
    const gols = s.resultados.reduce((n, j) => n + j.gols[0] + j.gols[1], 0);
    const maxAtq = Math.max(0, ...ativos.map(t => t.goalsFor));
    const minDef = ativos.length ? Math.min(...ativos.map(t => t.goalsAgainst)) : 0;
    const linhas = (s.iniciada ? s.geral : s.times.map(t => ({ name: t.name, games: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, points: 0 })))
      .map(t => ({ nome: t.name, j: t.games, v: t.wins, e: t.draws, d: t.losses, gp: t.goalsFor, gc: t.goalsAgainst, pts: t.points }));
    const maxGols = Math.max(1, ...linhas.map(l => Math.max(l.gp, l.gc)));
    const art = artilheiros(s, 8);
    return {
      jogos: s.resultados.length, gols, media: s.resultados.length ? (gols / s.resultados.length).toFixed(1).replace('.', ',') : '0',
      ataque: ativos.length ? ativos.filter(t => t.goalsFor === maxAtq).map(t => ({ nome: t.name, gols: t.goalsFor, jogos: t.games })) : [],
      defesa: ativos.length ? ativos.filter(t => t.goalsAgainst === minDef).map(t => ({ nome: t.name, gols: t.goalsAgainst, jogos: t.games })) : [],
      linhas, maxGols, maxJ: Math.max(1, ...linhas.map(l => l.j)), artilharia: art, maxArt: Math.max(1, ...art.map(a => a.gols)),
    };
  })();

  // ---------- Artilharia/Muralhas ----------
  /** Top 12 artilheiros com eficiência (1ª fase em azul, mata-mata em vermelho). */
  readonly artEf = eficienciaArtilheiros(artilheiros(this.s, 12), this.s.sumulas, this.s.resultados);
  readonly artMax = Math.max(1, ...this.artEf.map(a => a.gols));
  readonly muralhas = eficienciaGoleiros(dadosDaSerie(this.serie).goleiros, this.s.sumulas, this.s.resultados);

  // ---------- Apamaião em Números ----------
  readonly metricas = metricasPorJogo(this.s.resultados, this.s.times.map(t => t.name));
  readonly bolhas = (() => {
    const W = 640, H = 420, L = 54, R = 24, T = 22, B = 50;
    const m = this.metricas;
    if (!m.length) return null;
    const xMax = Math.max(1, Math.ceil(Math.max(...m.map(l => l.golsProPorJogo)) * 1.15 * 2) / 2);
    const yMax = Math.max(1, Math.ceil(Math.max(...m.map(l => l.golsContraPorJogo)) * 1.15 * 2) / 2);
    const px = (v: number) => L + (v / xMax) * (W - L - R);
    const py = (v: number) => T + (v / yMax) * (H - T - B);   // invertido: 0 gol sofrido fica no topo
    const tpg = (n: string) => this.s.geral.find(t => t.name === n)?.points ?? 0;
    const maxTpg = Math.max(1, ...m.map(l => tpg(l.time)));
    const mediaX = m.reduce((n, l) => n + l.golsProPorJogo, 0) / m.length;
    const mediaY = m.reduce((n, l) => n + l.golsContraPorJogo, 0) / m.length;
    const passos = (max: number) => Array.from({ length: Math.floor(max / 0.5) + 1 }, (_, i) => i * 0.5).filter(v => v % 1 === 0 || max <= 3);
    return {
      W, H, L, R, T, B, mediaX: px(mediaX), mediaY: py(mediaY), mx: mediaX, my: mediaY,
      xs: passos(xMax).map(v => ({ v, p: px(v) })), ys: passos(yMax).map(v => ({ v, p: py(v) })),
      pontos: m.map(l => {
        const t = tpg(l.time), info = this.s.info[l.time];
        return { time: l.time, tpg: t, x: px(l.golsProPorJogo), y: py(l.golsContraPorJogo), r: 10 + 15 * Math.sqrt(t / maxTpg),
          cor: info?.cores?.[0] ?? '#3b4ff0', escudo: info?.escudo ?? '', gp: l.golsProPorJogo, gc: l.golsContraPorJogo };
      }),
    };
  })();
  dec(x: number, casas = 2): string { return x.toFixed(casas).replace('.', ','); }
  pctNum(x: number): string { return Math.round(x * 100) + '%'; }
  sinal(x: number): string { return (x > 0 ? '+' : x < 0 ? '−' : '') + this.dec(Math.abs(x)); }

  media(gols: number, jogos: number): string { return jogos ? (gols / jogos).toFixed(1).replace('.', ',') : '0'; }
  pctDe(x: number, max: number): number { return max ? Math.max(0, Math.min(100, (x / max) * 100)) : 0; }

  irPara(id: string): void {
    const el = this.host.nativeElement.querySelector<HTMLElement>('#' + id);
    if (!el) return;
    el.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  constructor() {
    // /scout#estatisticas (links da categoria): leva à seção depois de desenhar
    afterNextRender(() => {
      const f = this.rota.snapshot.fragment;
      if (f) this.host.nativeElement.querySelector<HTMLElement>('#' + CSS.escape(f))?.scrollIntoView({ block: 'start' });
    });
  }

  readonly previsto = hora(HORARIO_PREVISTO);

  // ---------- ações ----------
  escolherGrupo(g: Grupo): void { this.grupo.set(g); }
  teclaAba(ev: KeyboardEvent): void {
    const i = this.grupos.findIndex(g => g.id === this.grupo());
    const n = this.grupos.length;
    const novo = ev.key === 'ArrowRight' ? (i + 1) % n : ev.key === 'ArrowLeft' ? (i - 1 + n) % n : ev.key === 'Home' ? 0 : ev.key === 'End' ? n - 1 : -1;
    if (novo < 0) return;
    ev.preventDefault();
    this.grupo.set(this.grupos[novo].id);
    this.abas()[novo]?.nativeElement.focus();
  }
  mudarSemana(delta: number): void {
    const l = this.semanas(), i = this.idxSemana() + delta;
    if (i >= 0 && i < l.length) this.semana.set(l[i]);
  }
  escolherSemana(ev: Event): void { this.semana.set((ev.target as HTMLSelectElement).value); }

  /** Parâmetros do link de um jogo para o Raio-X. */
  params(j: JogoScout): Record<string, string | number | null> {
    if (j.n) return { jogo: j.n, fase: null, confronto: null };
    return { jogo: null, fase: j.fase, confronto: j.fase === 'terceiro' ? null : j.indice };
  }
  selecionado(j: JogoScout): boolean {
    const sel = this.selecao();
    return sel.tipo === 'jogo' ? sel.jogo.id === j.id : j.fase === sel.fase && j.indice === sel.indice;
  }
  /** Depois de escolher um jogo, leva o Raio-X para a tela (útil no celular). */
  irParaRaioX(): void {
    setTimeout(() => this.host.nativeElement.querySelector<HTMLElement>('#raio-x')?.scrollIntoView({ block: 'start' }));
  }

  // ---------- formatação ----------
  escudo(nome: string): string { return this.s.info[nome]?.escudo ?? ''; }
  linkTime(nome: string): string[] | null { return this.s.info[nome] ? rotaTime(this.serie, nome) : null; }
  semanaRotulo(seg: string): string {
    if (!seg) return 'Data a definir';
    const [a, m, d] = seg.split('-').map(Number);
    const fim = new Date(a, m - 1, d + 4);
    const dd = (x: number) => String(x).padStart(2, '0');
    return `${dd(d)}/${dd(m)} a ${dd(fim.getDate())}/${dd(fim.getMonth() + 1)}`;
  }
  pct(x: number): string {
    if (x <= 0) return '0%';
    if (x >= 1) return '100%';
    if (x < 0.01) return '<1%';
    if (x > 0.99) return '>99%';
    return Math.round(x * 100) + '%';
  }
  largura(x: number): string { return Math.max(0, Math.min(100, x * 100)).toFixed(1) + '%'; }
  valor(l: LinhaComparativo, v: number): string {
    return l.fmt === 'pct' ? this.pct(v) : l.fmt === 'dec' ? v.toFixed(1).replace('.', ',') : l.fmt === 'pos' ? v + 'º' : String(v);
  }
  /** Fatia do lado A na barra do comparativo (quem é melhor ocupa mais). */
  fatia(l: LinhaComparativo): number {
    const a = l.fmt === 'pos' ? 1 / l.a : l.a, b = l.fmt === 'pos' ? 1 / l.b : l.b;
    if (a + b === 0) return 0.5;
    const f = a / (a + b);
    return l.maior || l.fmt === 'pos' ? f : 1 - f;
  }
  melhor(l: LinhaComparativo): 'a' | 'b' | null {
    if (l.a === l.b) return null;
    return (l.maior ? l.a > l.b : l.a < l.b) ? 'a' : 'b';
  }
  private nomesDuelo(d: Duelo, fase: FaseMM, i: number): [string, string] {
    const pos = d.rotulo.match(/(\d+)º x (\d+)º/);
    const SEMI = [['3º melhor das quartas', '2º melhor das quartas'], ['4º melhor das quartas', '1º melhor das quartas']];
    const ph = (k: 0 | 1) => pos ? `${pos[k + 1]}º colocado` : fase === 'final' ? `Vencedor da Semifinal ${k + 1}` : SEMI[i]?.[k] ?? 'A definir';
    return [d.timeA?.name ?? ph(0), d.timeB?.name ?? ph(1)];
  }
}
