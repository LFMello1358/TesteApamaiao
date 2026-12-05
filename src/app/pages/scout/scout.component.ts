import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, linkedSignal, viewChildren } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SubnavCategoriaComponent } from '../../shell/subnav-categoria.component';
import { linkSecao } from '../../shell/navegacao';
import { curiosidades, maioresAtuacoes, montarMataMata, Duelo, PLACAR_VAZIO } from '../../shared/campeonato/scout';
import { NOTAS_FASE_FINAL_2027 } from '../../shared/data/2027/tabela-2027';
import { PlacaresMataMata } from '../../shared/models/campeonato.model';
import { dataCurta, hora, rotaTime } from '../categoria/categoria.dados';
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
  readonly linkJogos = linkSecao(this.serie, 'jogos');
  readonly grupos = GRUPOS;
  readonly notas = NOTAS_FASE_FINAL_2027;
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
    const porN = n ? this.s.agenda.find(j => j.n === n) : undefined;
    if (porN) return { tipo: 'jogo', jogo: porN };
    const f = q.get('fase') as FaseMM | null;
    if (f && FASES.includes(f)) {
      if (f === 'terceiro') return { tipo: 'jogo', jogo: this.s.agenda.find(j => j.fase === 'terceiro')! };
      return { tipo: 'confronto', fase: f, indice: Math.max(0, Number(q.get('confronto')) || 0) };
    }
    const p = this.s.proximo ?? this.s.agenda.filter(j => j.golsM !== null).at(-1) ?? this.s.agenda[0];
    return p.fase && p.fase !== 'terceiro' ? { tipo: 'confronto', fase: p.fase, indice: p.indice ?? 0 } : { tipo: 'jogo', jogo: p };
  });

  /** Jogo de referência da seleção (no confronto: a próxima perna, ou a última). */
  readonly jogoRef = computed<JogoScout>(() => {
    const sel = this.selecao();
    if (sel.tipo === 'jogo') return sel.jogo;
    const pernas = this.s.agenda.filter(j => j.fase === sel.fase && j.indice === Math.min(sel.indice, sel.fase === 'quartas' ? 3 : sel.fase === 'semifinais' ? 1 : 0));
    return pernas.find(j => j.golsM === null) ?? pernas.at(-1) ?? this.s.agenda[0];
  });

  readonly grupo = linkedSignal<Grupo>(() => this.jogoRef().grupo);
  readonly semanas = computed(() => [...new Set(this.s.agenda.filter(j => j.grupo === this.grupo() && j.semana).map(j => j.semana))].sort());
  readonly semana = linkedSignal<string>(() => {
    const ref = this.jogoRef(), lista = this.semanas();
    if (ref.grupo === this.grupo() && lista.includes(ref.semana)) return ref.semana;
    const jogos = this.s.agenda.filter(j => j.grupo === this.grupo());
    const prox = jogos.find(j => j.golsM === null && j.data >= this.s.hoje);
    return prox?.semana ?? (jogos.every(j => j.golsM !== null) ? lista.at(-1)! : lista[0]);
  });
  readonly idxSemana = computed(() => this.semanas().indexOf(this.semana()));
  readonly jogosDaSemana = computed(() => this.s.agenda.filter(j => j.grupo === this.grupo() && j.semana === this.semana()));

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

  // ---------- ações ----------
  escolherGrupo(g: Grupo): void { this.grupo.set(g); }
  teclaAba(ev: KeyboardEvent): void {
    const i = GRUPOS.findIndex(g => g.id === this.grupo());
    const n = GRUPOS.length;
    const novo = ev.key === 'ArrowRight' ? (i + 1) % n : ev.key === 'ArrowLeft' ? (i - 1 + n) % n : ev.key === 'Home' ? 0 : ev.key === 'End' ? n - 1 : -1;
    if (novo < 0) return;
    ev.preventDefault();
    this.grupo.set(GRUPOS[novo].id);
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
