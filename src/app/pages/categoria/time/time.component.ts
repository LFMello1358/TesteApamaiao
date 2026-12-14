import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { situacaoJogador } from '../../../shared/campeonato/situacao';
import { SituacaoJogoComponent } from '../situacao-jogo.component';
import { ElencoCampoComponent, funcaoDe } from './elenco-campo.component';
import { linkSecao } from '../../../shell/navegacao';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { SubnavCategoriaComponent } from '../../../shell/subnav-categoria.component';
import { JogoCartaoComponent } from '../jogo-cartao.component';
import { ConfrontoCartaoComponent } from '../confronto-cartao.component';
import { ScoutTimeComponent } from '../../scout/scout-time.component';
import { scoutDaSerie } from '../../scout/scout.dados';
import { cartoesDoTime, faltasDoTime, mediaCartoes, mediaCategoria, mediaFaltas, metricasDe } from '../../../shared/campeonato/metricas-time';
import { time2027 } from '../../../shared/data/2027/times-2027';
import { Confronto, JogoCartao, Serie, dadosCategoria, hojeIso, rotaCategoria, rotaTime } from '../categoria.dados';

type Res = 'V' | 'E' | 'D';
const RES_EXTENSO: Record<Res, string> = { V: 'Vitória', E: 'Empate', D: 'Derrota' };

/**
 * Página de um time da categoria: /categoria-a/times/:time (slug = id do time).
 * Escudo grande, posição e pontos, campanha (geral e por turno), jogos, caminho no mata-mata,
 * elenco (gols e cartões do ELENCO oficial — nada de súmula) e artilheiros do time.
 */
@Component({
  selector: 'app-time',
  imports: [RouterLink, SubnavCategoriaComponent, JogoCartaoComponent, ConfrontoCartaoComponent, ScoutTimeComponent, SituacaoJogoComponent, ElencoCampoComponent],
  templateUrl: './time.component.html',
  styleUrl: './time.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeComponent {
  private readonly rota = inject(ActivatedRoute);

  readonly serie: Serie = this.rota.snapshot.data['serie'] === 'B' ? 'B' : 'A';
  readonly d = dadosCategoria(this.serie);
  readonly base = rotaCategoria(this.serie);
  readonly resExtenso = RES_EXTENSO;
  readonly hoje = hojeIso();

  private readonly slug = toSignal(this.rota.paramMap.pipe(map(p => p.get('time') ?? '')), { initialValue: '' });

  readonly time = computed(() => this.d.times.find(t => t.slug === this.slug()) ?? null);
  readonly nome = computed(() => this.time()?.nome ?? '');

  readonly vizinhos = computed(() => {
    const i = this.d.times.findIndex(t => t.slug === this.slug());
    const n = this.d.times.length;
    return i < 0 ? null : { ant: this.d.times[(i - 1 + n) % n], prox: this.d.times[(i + 1) % n] };
  });

  readonly geral = computed(() => {
    const i = this.d.geral.findIndex(t => t.name === this.nome());
    return i < 0 ? null : { pos: i + 1, t: this.d.geral[i] };
  });
  readonly porTurno = computed(() => this.d.turnos.map((turno, k) => {
    const i = turno.findIndex(t => t.name === this.nome());
    return { rotulo: `${k + 1}º turno`, pos: i + 1, t: i >= 0 ? turno[i] : null };
  }));

  readonly jogos = computed<JogoCartao[]>(() => this.d.jogos.filter(j => j.mandante === this.nome() || j.visitante === this.nome()));
  readonly jogosPorTurno = computed(() => [1, 2, 3].map(t => ({ turno: t, jogos: this.jogos().filter(j => j.turno === t) })).filter(g => g.jogos.length));
  readonly jogosMata = computed(() => this.d.jogosMataMata.filter(j => j.mandante === this.nome() || j.visitante === this.nome()));
  readonly proximo = computed(() => [...this.jogos(), ...this.jogosMata()]
    .filter(j => j.golsM === null && !!j.data && j.data >= this.hoje)
    .sort((a, b) => a.data.localeCompare(b.data))[0] ?? null);
  readonly mandos = computed(() => {
    const j = this.jogos();
    return { casa: j.filter(x => x.mandante === this.nome()).length, fora: j.filter(x => x.visitante === this.nome()).length };
  });

  /** Últimos 5 resultados (mais recente por último). */
  readonly forma = computed(() => [...this.jogos(), ...this.jogosMata()]
    .filter(j => j.golsM !== null)
    .sort((a, b) => a.data.localeCompare(b.data))
    .slice(-5)
    .map(j => {
      const casa = j.mandante === this.nome();
      const gp = casa ? j.golsM! : j.golsV!, gc = casa ? j.golsV! : j.golsM!;
      const r: Res = gp > gc ? 'V' : gp < gc ? 'D' : 'E';
      return { r, adv: casa ? j.visitante : j.mandante, gp, gc, data: j.data };
    }));

  readonly confrontos = computed<Confronto[]>(() =>
    [...this.d.quartas, ...this.d.semifinais, this.d.final].filter(c => c.timeA?.name === this.nome() || c.timeB?.name === this.nome()));
  readonly noTerceiro = computed(() => this.d.terceiro.timeA?.name === this.nome() || this.d.terceiro.timeB?.name === this.nome());
  readonly resultadoMata = computed(() => {
    if (!this.d.mataVisivel) return null;
    const n = this.nome();
    if (this.d.final.vencedor?.name === n) return 'Campeão';
    if (this.d.final.perdedor?.name === n) return 'Vice-campeão';
    if (this.d.terceiro.vencedor?.name === n) return '3º lugar';
    const g = this.geral();
    if (this.d.quartas[0].timeA && g && g.pos > 8) return 'Fora do mata-mata';
    return null;
  });

  readonly elenco = computed(() => this.d.elenco.find(e => e.name === this.nome())?.players ?? []);
  readonly funcao = funcaoDe;
  readonly goleiros = computed(() => this.elenco().filter(p => /goleiro/i.test(p.position)));
  readonly linha = computed(() => this.elenco().filter(p => !/goleiro/i.test(p.position)));

  readonly linkScout = linkSecao(this.serie, 'scout');
  readonly linkTabela = linkSecao(this.serie, 'tabela');

  /** Rola até um bloco da página (links "Neste time"). */
  ir(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  irElenco(f: 'suspenso' | 'pendurado'): void {
    this.filtroElenco.set(this.contagens()[f] ? f : (f === 'pendurado' ? 'suspenso' : 'pendurado'));
    this.ir('tp-elenco');
  }

  /** Filtro do elenco: todos, só suspensos ou só pendurados (o motivo da suspensão nunca é mostrado). */
  readonly filtroElenco = signal<'todos' | 'suspenso' | 'pendurado'>('todos');
  readonly situacao = situacaoJogador;
  readonly contagens = computed(() => {
    const e = this.elenco();
    return {
      todos: e.length,
      suspenso: e.filter(p => situacaoJogador(p) === 'suspenso').length,
      pendurado: e.filter(p => situacaoJogador(p) === 'pendurado').length,
    };
  });
  readonly elencoLista = computed(() => {
    const f = this.filtroElenco();
    const todos = this.goleiros().concat(this.linha());
    return f === 'todos' ? todos : todos.filter(p => situacaoJogador(p) === f);
  });
  readonly artilheiros = computed(() => this.d.artilharia
    .map((a, i) => ({ ...a, pos: i + 1 }))
    .filter(a => a.time === this.nome()));

  readonly sigla = computed(() => time2027(this.slug())?.sigla ?? '');
  /** Números do time na 1ª fase (null antes do primeiro jogo). */
  readonly est = computed(() => {
    const g = this.geral()?.t;
    if (!g || !g.games) return null;
    const maxGols = Math.max(1, ...this.d.geral.map(x => Math.max(x.goalsFor, x.goalsAgainst)));
    return {
      aprov: Math.round(((g.wins * 3 + g.draws) / (g.games * 3)) * 100),
      gp: g.goalsFor, gc: g.goalsAgainst, sg: g.SaldoGols, v: g.wins, e: g.draws, d: g.losses,
      gpPct: (g.goalsFor / maxGols) * 100, gcPct: (g.goalsAgainst / maxGols) * 100,
      media: (g.goalsFor / g.games).toFixed(1).replace('.', ','),
    };
  });

  /** Indicador: valor do time, média da categoria e se está acima/abaixo (melhorSeMaior null = neutro). */
  private ind(rotulo: string, v: number, m: number | null, fmt: 'dec' | 'pct' | 'sin', melhorSeMaior: boolean | null) {
    const txt = (x: number) => fmt === 'pct' ? Math.round(x) + '%' : (fmt === 'sin' && x > 0 ? '+' : '') + x.toFixed(2).replace('.', ',');
    const eps = fmt === 'pct' ? 0.5 : 0.005;
    const dir = m === null || melhorSeMaior === null || Math.abs(v - m) < eps ? 'igual' : (v > m) === melhorSeMaior ? 'melhor' : 'pior';
    const escala = Math.max(Math.abs(v), Math.abs(m ?? 0), 0.01);
    const p = (x: number) => Math.max(0, Math.min(100, (Math.max(0, x) / escala) * 100));
    return { rotulo, valor: txt(v), media: m === null ? null : txt(m), dir, pv: p(v), pm: m === null ? 0 : p(m) };
  }
  private readonly sumulas = computed(() => scoutDaSerie(this.serie).sumulas);
  private readonly nomesTimes = computed(() => this.d.geral.map(t => t.name));

  /** Métricas por jogo da fase de classificação vs média da categoria (null antes do 1º jogo). */
  readonly metricas = computed(() => {
    const t = this.geral()?.t;
    const m = t ? metricasDe(t) : null;
    if (!m) return null;
    const c = mediaCategoria(this.d.geral);
    return [
      this.ind('Gols pró/J', m.gpJ, c?.gpJ ?? null, 'dec', true),
      this.ind('Gols contra/J', m.gcJ, c?.gcJ ?? null, 'dec', false),
      this.ind('Saldo/J', m.sgJ, c?.sgJ ?? null, 'sin', true),
      this.ind('Pontos/J (em campo)', m.ptsJ, c?.ptsJ ?? null, 'dec', true),
      this.ind('% vitórias', m.pctV, c?.pctV ?? null, 'pct', true),
      this.ind('% empates', m.pctE, c?.pctE ?? null, 'pct', null),
      this.ind('% derrotas', m.pctD, c?.pctD ?? null, 'pct', false),
    ];
  });
  readonly faltas = computed(() => {
    const f = faltasDoTime(this.sumulas(), this.nome());
    if (!f) return null;
    const c = mediaFaltas(this.sumulas(), this.nomesTimes());
    const dec = (x: number) => x.toFixed(1).replace('.', ',');
    return {
      jogos: f.jogos, t1: f.t1, t2: f.t2, total: f.total, t1J: dec(f.t1J), t2J: dec(f.t2J), totalJ: dec(f.totalJ),
      mediaJ: c ? dec(c.totalJ) : null,
    };
  });
  readonly cartoes = computed(() => {
    const c = cartoesDoTime(this.sumulas(), this.nome());
    if (!c) return null;
    const m = mediaCartoes(this.sumulas(), this.nomesTimes());
    const dec = (x: number) => x.toFixed(2).replace('.', ',');
    return { jogos: c.jogos, amarelos: c.amarelos, vermelhos: c.vermelhos, amJ: dec(c.amarelosJ), vmJ: dec(c.vermelhosJ), mediaAm: m ? dec(m.amarelosJ) : null, mediaVm: m ? dec(m.vermelhosJ) : null };
  });

  readonly uniformeM = computed(() => this.time()?.uniforme?.('mandante', 150) ?? '');
  readonly uniformeV = computed(() => this.time()?.uniforme?.('visitante', 150) ?? '');

  linkTime(nome: string): string[] { return rotaTime(this.serie, nome); }
  sinal(n: number): string { return n > 0 ? `+${n}` : `${n}`; }
}
