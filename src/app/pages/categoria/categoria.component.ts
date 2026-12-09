import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChild, viewChildren } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { SubnavCategoriaComponent } from '../../shell/subnav-categoria.component';
import { TimeTurno } from '../../shared/models/campeonato.model';
import { JogoCartao, Serie, dadosCategoria, dataCurta, hojeIso, rotaCategoria, rotaTime } from './categoria.dados';
import { JogoCartaoComponent } from './jogo-cartao.component';
import { SituacaoJogoComponent } from './situacao-jogo.component';
import { ConfrontoCartaoComponent } from './confronto-cartao.component';
import { CalendarioJogosComponent } from './calendario-jogos.component';
import { ChaveMataComponent } from './chave-mata.component';
import { REGULAMENTO } from '../regulamento/regulamento.data';

export type Aba = 'tabela' | 'jogos' | 'mata-mata' | 'artilharia' | 'times';
type FiltroJogos = 'mata' | 1 | 2 | 3;
type FiltroTabela = 'geral' | 0 | 1 | 2;

const ABAS: { id: Aba; rotulo: string }[] = [
  { id: 'jogos', rotulo: 'Jogos' },
  { id: 'tabela', rotulo: 'Classificação' },
  { id: 'mata-mata', rotulo: 'Mata-mata' },
  { id: 'artilharia', rotulo: 'Artilharia/Muralhas' },
  { id: 'times', rotulo: 'Equipes' },
];

/** Sub-abas de Jogos (?jogos=). O calendário (id 'rodadas') é o padrão. */
export type ModoJogos = 'proximos' | 'ao-vivo' | 'finalizados' | 'rodadas';
const MODOS: { id: ModoJogos; rotulo: string }[] = [
  { id: 'rodadas', rotulo: 'Calendário' }, { id: 'proximos', rotulo: 'Próximos' },
  { id: 'ao-vivo', rotulo: 'Ao vivo' }, { id: 'finalizados', rotulo: 'Finalizados' },
];

/** Critérios de desempate do regulamento (capítulo 3), sem o número ("1° - "). */
const DESEMPATE: string[] = (REGULAMENTO.find(c => c.numero === '3')?.itens ?? [])
  .flatMap(i => i.blocos.filter(b => b.tipo === 'li').map(b => b.texto.replace(/^\s*\d+\s*[°º]\s*-\s*/, '').replace(/;$|\.$/, '')));

type ItemSemana =
  | { tipo: 'jogo'; jogo: JogoCartao }
  | { tipo: 'bloqueio'; de: string; ate: string; rotulo: string };

interface Semana { n: number; inicio: string; fim: string; itens: ItemSemana[]; atual: boolean; }

// ---------- datas locais (AAAA-MM-DD) ----------
const paraData = (iso: string) => { const [a, m, d] = iso.split('-').map(Number); return new Date(a, m - 1, d); };
const paraIso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const somaDias = (iso: string, n: number) => { const d = paraData(iso); d.setDate(d.getDate() + n); return paraIso(d); };
/** Segunda-feira da semana da data. */
const segunda = (iso: string) => { const d = paraData(iso); return somaDias(iso, -((d.getDay() + 6) % 7)); };
const ddmm = (iso: string) => iso ? `${iso.slice(8, 10)}/${iso.slice(5, 7)}` : '';

/**
 * Página única das categorias (/categoria-a e /categoria-b, data.serie).
 * Abas com link próprio (?aba=tabela|jogos|mata-mata|artilharia|times).
 * Aba padrão: Mata-mata enquanto ele está em disputa; Tabela durante os turnos; Jogos antes da estreia.
 */
@Component({
  selector: 'app-categoria',
  imports: [RouterLink, PdfViewerModule, SubnavCategoriaComponent, JogoCartaoComponent, ConfrontoCartaoComponent, CalendarioJogosComponent, ChaveMataComponent, SituacaoJogoComponent],
  templateUrl: './categoria.component.html',
  styleUrl: './categoria.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoriaComponent {
  private readonly rota = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly serie: Serie = this.rota.snapshot.data['serie'] === 'B' ? 'B' : 'A';
  readonly d = dadosCategoria(this.serie);
  readonly abas = ABAS.filter(a => a.id !== 'mata-mata' || this.d.terceiroIniciado || !!this.d.quartas[0].timeA || !!this.d.final.vencedor);
  readonly hoje = hojeIso();
  readonly dataCurta = dataCurta;
  readonly ddmm = ddmm;

  /** O Mata-mata só aparece a partir do início do 3º turno (ou se a chave já está montada). */
  readonly mataLiberado = this.d.terceiroIniciado || !!this.d.quartas[0].timeA || !!this.d.final.vencedor;
  readonly abasVisiveis = this.abas;
  readonly abaPadrao: Aba = this.d.final.vencedor ? 'tabela'
    : this.d.quartas[0].timeA && this.mataLiberado ? 'mata-mata'
      : this.d.iniciada ? 'tabela' : 'jogos';
  readonly aba = toSignal(
    this.rota.queryParamMap.pipe(map(q => {
      const a = q.get('aba') as Aba | null;
      if (a === 'mata-mata' && !this.mataLiberado) return 'tabela' as Aba; // ?aba= direto cai na tabela
      return a && ABAS.some(x => x.id === a) ? a : this.abaPadrao;
    })),
    { initialValue: this.abaPadrao },
  );
  /** Item ativo da faixa da categoria. */
  readonly secao = computed(() => (this.aba() === 'times' ? 'times' : 'jogos'));

  // ---------- Resumo ----------
  readonly totalJogos = this.d.jogos.length;
  readonly jogados = this.d.jogos.filter(j => j.golsM !== null).length;
  readonly faseAtual = this.d.final.vencedor ? 'Temporada encerrada'
    : this.d.quartas[0].timeA ? 'Mata-mata'
      : this.d.iniciada ? 'Fase de classificação' : 'Pré-temporada';
  readonly campeao = this.d.final.vencedor;
  readonly faseTerminou = this.totalJogos > 0 && this.jogados === this.totalJogos;
  readonly scout = `${rotaCategoria(this.serie)}/scout`;
  readonly desempate = DESEMPATE;

  // ---------- Tabela ----------
  readonly classificados = 8;
  readonly filtroTabela = signal<FiltroTabela>('geral');
  readonly filtrosTabela: { id: FiltroTabela; rotulo: string }[] = [
    { id: 'geral', rotulo: 'Geral' }, { id: 0, rotulo: '1º turno' }, { id: 1, rotulo: '2º turno' }, { id: 2, rotulo: '3º turno' },
  ];
  readonly tabela = computed(() => {
    const f = this.filtroTabela();
    return f === 'geral' ? this.d.geral : this.d.turnos[f];
  });
  /** Colunas condicionais: G8 e 1º só na classificação geral, a partir do 3º turno. */
  readonly mostraChances = computed(() => this.filtroTabela() === 'geral' && !!this.d.corrida);
  chance(nome: string) { return this.d.corrida?.[nome] ?? null; }
  /** "37%"; nunca 0%/100% enquanto ainda há dúvida ("<1%" / ">99%"). */
  pct(v: number): string {
    const p = Math.round(v * 100);
    return p === 0 && v > 0 ? '<1%' : p === 100 && v < 1 ? '>99%' : `${p}%`;
  }
  /** Aproveitamento: pontos ganhos em campo (3V + 1E) ÷ (jogos × 3). */
  aprov(t: TimeTurno): string {
    const j = t.wins + t.draws + t.losses;
    return j ? `${Math.round((t.wins * 3 + t.draws) / (j * 3) * 100)}%` : '–';
  }
  readonly tituloTabela = computed(() => {
    const f = this.filtroTabela();
    return f === 'geral' ? 'Classificação geral' : `Classificação do ${f + 1}º turno`;
  });

  // ---------- Jogos: Próximos / Ao vivo / Finalizados / Rodadas ----------
  readonly modos = MODOS;
  readonly modoJogos = toSignal(
    this.rota.queryParamMap.pipe(map(q => {
      const m = q.get('jogos') as ModoJogos | null;
      if (m && MODOS.some(x => x.id === m)) return m;
      // links antigos do calendário (?time=, ?visao=) continuam abrindo o calendário
      return 'rodadas'; // padrão: calendário (pedido do usuário)
    })),
    { initialValue: 'rodadas' as ModoJogos },
  );
  private readonly todosJogos = [...this.d.jogos, ...this.d.jogosMataMata.filter(j => !!j.data)]
    .sort((a, b) => a.data.localeCompare(b.data) || (a.horario ?? '').localeCompare(b.horario ?? ''));
  readonly aoVivo = this.todosJogos.filter(j => j.data === this.hoje && j.golsM === null);
  readonly finalizados = this.todosJogos.filter(j => j.golsM !== null).reverse();
  /** Próximos 12 jogos (depois de hoje), agrupados por dia. */
  readonly proximos = (() => {
    const lista = this.todosJogos.filter(j => j.data > this.hoje && j.golsM === null).slice(0, 12);
    const dias = new Map<string, JogoCartao[]>();
    for (const j of lista) dias.set(j.data, [...(dias.get(j.data) ?? []), j]);
    return [...dias].map(([data, jogos]) => ({ data, jogos }));
  })();
  readonly restantes = this.todosJogos.filter(j => j.data > this.hoje && j.golsM === null).length;
  readonly finalizadosPorDia = (() => {
    const dias = new Map<string, JogoCartao[]>();
    for (const j of this.finalizados) dias.set(j.data, [...(dias.get(j.data) ?? []), j]);
    return [...dias].map(([data, jogos]) => ({ data, jogos }));
  })();
  readonly primeiroJogo = this.todosJogos[0] ?? null;

  escolherModo(m: ModoJogos): void {
    this.router.navigate([], { relativeTo: this.rota, queryParams: { jogos: m }, queryParamsHandling: 'merge', replaceUrl: true });
  }
  teclaModo(ev: KeyboardEvent): void {
    const i = MODOS.findIndex(m => m.id === this.modoJogos());
    const n = ev.key === 'ArrowRight' ? (i + 1) % MODOS.length : ev.key === 'ArrowLeft' ? (i - 1 + MODOS.length) % MODOS.length : -1;
    if (n < 0) return;
    ev.preventDefault();
    const grupo = ev.currentTarget as HTMLElement | null;
    this.escolherModo(MODOS[n].id);
    queueMicrotask(() => grupo?.querySelectorAll<HTMLButtonElement>('button')[n]?.focus());
  }

  // ---------- Jogos (rodadas) ----------
  readonly filtrosJogos: { id: FiltroJogos; rotulo: string }[] = [
    { id: 1, rotulo: '1º turno' }, { id: 2, rotulo: '2º turno' }, { id: 3, rotulo: '3º turno' },
    ...(this.d.jogosMataMata.length ? [{ id: 'mata' as const, rotulo: 'Mata-mata' }] : []),
  ];
  readonly filtroJogos = signal<FiltroJogos>(this.filtroInicial());
  /** Aba Jogos: calendário mensal (com "Meu time") ou a lista por semana. */
  readonly visaoJogos = signal<'calendario' | 'lista'>(this.rota.snapshot.queryParamMap.get('visao') === 'lista' ? 'lista' : 'calendario');
  private readonly primeiraSegunda = this.d.jogos.length ? segunda(this.d.jogos[0].data) : '';

  readonly semanas = computed<Semana[]>(() => {
    const f = this.filtroJogos();
    const jogos = f === 'mata' ? this.d.jogosMataMata : this.d.jogos.filter(j => j.turno === f);
    if (!jogos.length) return [];
    const ini = segunda(jogos[0].data), fim = somaDias(segunda(jogos[jogos.length - 1].data), 6);
    const bloqueios = this.d.bloqueios.filter(b => b.data >= ini && b.data <= fim);
    const semanas = new Map<string, Semana>();
    const semana = (iso: string) => {
      const s = segunda(iso);
      let w = semanas.get(s);
      if (!w) {
        const n = this.primeiraSegunda ? Math.round((paraData(s).getTime() - paraData(this.primeiraSegunda).getTime()) / 6048e5) + 1 : 0;
        w = { n, inicio: s, fim: somaDias(s, 4), itens: [], atual: false };
        semanas.set(s, w);
      }
      return w;
    };
    // datas sem jogo: dias seguidos com o mesmo motivo viram uma linha só
    for (const b of bloqueios) {
      const w = semana(b.data);
      const ult = w.itens[w.itens.length - 1];
      if (ult?.tipo === 'bloqueio' && ult.rotulo === b.rotulo && somaDias(ult.ate, 1) === b.data) ult.ate = b.data;
      else w.itens.push({ tipo: 'bloqueio', de: b.data, ate: b.data, rotulo: b.rotulo });
    }
    for (const j of jogos) semana(j.data || this.hoje).itens.push({ tipo: 'jogo', jogo: j });
    const prox = this.d.proximo?.data;
    const lista = [...semanas.values()].sort((a, b) => a.inicio.localeCompare(b.inicio));
    for (const w of lista) {
      w.itens.sort((a, b) => (a.tipo === 'jogo' ? a.jogo.data : a.de).localeCompare(b.tipo === 'jogo' ? b.jogo.data : b.de));
      w.atual = !!prox && prox >= w.inicio && prox <= somaDias(w.inicio, 6);
    }
    return lista;
  });
  readonly jogosNoFiltro = computed(() => this.semanas().reduce((n, w) => n + w.itens.filter(i => i.tipo === 'jogo').length, 0));
  readonly pdfAtual = signal<string | null>(null);
  readonly zoom = signal(1);

  // ---------- Artilharia ----------
  readonly lider = this.d.artilheirosTop[0] ?? null;

  // ---------- Times ----------
  readonly cardsTimes = this.d.times.map(t => {
    const i = this.d.geral.findIndex(g => g.name === t.nome);
    const elenco = this.d.elenco.find(e => e.name === t.nome);
    return { ...t, posicao: i + 1, pontos: i >= 0 ? this.d.geral[i].points : 0, jogadores: elenco?.players.length ?? 0 };
  });

  private readonly botoesAba = viewChildren<ElementRef<HTMLButtonElement>>('botaoAba');
  private readonly corpoTabela = viewChild<ElementRef<HTMLElement>>('corpoTabela');

  /** Troca a classificação (geral/turno) e anima as linhas até a nova posição (FLIP). */
  escolherTabela(f: FiltroTabela): void {
    const tb = this.corpoTabela()?.nativeElement;
    const antes = new Map<string, number>();
    tb?.querySelectorAll<HTMLElement>('tr[data-time]').forEach(tr => antes.set(tr.dataset['time']!, tr.getBoundingClientRect().top));
    this.filtroTabela.set(f);
    if (!tb || typeof tb.animate !== 'function') return;
    const reduz = false; // animação sempre ligada (decisão do usuário)
    requestAnimationFrame(() => {
      tb.querySelectorAll<HTMLElement>('tr[data-time]').forEach((tr, i) => {
        const y0 = antes.get(tr.dataset['time']!);
        if (y0 === undefined) return;
        const dy = y0 - tr.getBoundingClientRect().top;
        if (!dy) return;
        tr.animate(reduz ? [{ opacity: .4 }, { opacity: 1 }] : [{ transform: `translateY(${dy}px)` }, { transform: 'none' }],
          { duration: reduz ? 200 : 520, delay: reduz ? 0 : i * 18, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'backwards' });
      });
    });
  }

  private filtroInicial(): FiltroJogos {
    const p = this.d.proximo;
    if (p && !p.turno && this.d.jogosMataMata.length) return 'mata';
    if (p?.turno) return p.turno as 1 | 2 | 3;
    return this.d.jogosMataMata.some(j => j.golsM !== null) ? 'mata' : 3;
  }

  irPara(aba: Aba, foco = false): void {
    // ?time= (meu time no calendário) só vale na aba Jogos
    const time = aba === 'jogos' ? this.rota.snapshot.queryParamMap.get('time') : null;
    this.router.navigate([], { relativeTo: this.rota, queryParams: { aba, ...(time ? { time } : {}) }, replaceUrl: true });
    if (foco) {
      const i = this.abasVisiveis.findIndex(a => a.id === aba);
      queueMicrotask(() => this.botoesAba()[i]?.nativeElement.focus());
    }
  }

  teclaAba(ev: KeyboardEvent): void {
    const L = this.abasVisiveis;
    const i = L.findIndex(a => a.id === this.aba());
    let n = -1;
    if (ev.key === 'ArrowRight') n = (i + 1) % L.length;
    else if (ev.key === 'ArrowLeft') n = (i - 1 + L.length) % L.length;
    else if (ev.key === 'Home') n = 0;
    else if (ev.key === 'End') n = L.length - 1;
    if (n < 0) return;
    ev.preventDefault();
    this.irPara(L[n].id, true);
  }

  linkTime(nome: string): string[] { return rotaTime(this.serie, nome); }
  escudo(nome: string): string { return this.d.info[nome]?.escudo ?? ''; }
  posicaoGeral(t: TimeTurno | null): number { return t ? this.d.geral.findIndex(x => x.name === t.name) + 1 : 0; }

  periodo(de: string, ate: string): string {
    return de === ate ? dataCurta(de) : `${dataCurta(de)} a ${dataCurta(ate)}`;
  }

  abrirPdf(url: string): void {
    this.pdfAtual.set(this.pdfAtual() === url ? null : url);
    this.zoom.set(1);
  }
  zoomMais(): void { this.zoom.update(z => Math.min(3, +(z + 0.25).toFixed(2))); }
  zoomMenos(): void { this.zoom.update(z => Math.max(0.5, +(z - 0.25).toFixed(2))); }
}
