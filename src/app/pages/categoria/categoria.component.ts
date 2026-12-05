import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChildren } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { SubnavCategoriaComponent } from '../../shell/subnav-categoria.component';
import { TimeTurno } from '../../shared/models/campeonato.model';
import { JogoCartao, Serie, dadosCategoria, dataCurta, hojeIso, rotaTime } from './categoria.dados';
import { JogoCartaoComponent } from './jogo-cartao.component';
import { ConfrontoCartaoComponent } from './confronto-cartao.component';
import { CalendarioJogosComponent } from './calendario-jogos.component';

export type Aba = 'tabela' | 'jogos' | 'mata-mata' | 'artilharia' | 'times';
type FiltroJogos = 'mata' | 1 | 2 | 3;
type FiltroTabela = 'geral' | 0 | 1 | 2;

const ABAS: { id: Aba; rotulo: string }[] = [
  { id: 'tabela', rotulo: 'Tabela' },
  { id: 'jogos', rotulo: 'Jogos' },
  { id: 'mata-mata', rotulo: 'Mata-mata' },
  { id: 'artilharia', rotulo: 'Artilharia' },
  { id: 'times', rotulo: 'Times' },
];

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
  imports: [RouterLink, PdfViewerModule, SubnavCategoriaComponent, JogoCartaoComponent, ConfrontoCartaoComponent, CalendarioJogosComponent],
  templateUrl: './categoria.component.html',
  styleUrl: './categoria.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoriaComponent {
  private readonly rota = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly serie: Serie = this.rota.snapshot.data['serie'] === 'B' ? 'B' : 'A';
  readonly d = dadosCategoria(this.serie);
  readonly abas = ABAS;
  readonly hoje = hojeIso();
  readonly dataCurta = dataCurta;
  readonly ddmm = ddmm;

  readonly abaPadrao: Aba = this.d.final.vencedor ? 'tabela'
    : this.d.quartas[0].timeA ? 'mata-mata'
      : this.d.iniciada ? 'tabela' : 'jogos';
  readonly aba = toSignal(
    this.rota.queryParamMap.pipe(map(q => {
      const a = q.get('aba') as Aba | null;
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
  readonly tituloTabela = computed(() => {
    const f = this.filtroTabela();
    return f === 'geral' ? 'Classificação geral' : `Classificação do ${f + 1}º turno`;
  });

  // ---------- Jogos ----------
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
      const i = ABAS.findIndex(a => a.id === aba);
      queueMicrotask(() => this.botoesAba()[i]?.nativeElement.focus());
    }
  }

  teclaAba(ev: KeyboardEvent): void {
    const i = ABAS.findIndex(a => a.id === this.aba());
    let n = -1;
    if (ev.key === 'ArrowRight') n = (i + 1) % ABAS.length;
    else if (ev.key === 'ArrowLeft') n = (i - 1 + ABAS.length) % ABAS.length;
    else if (ev.key === 'Home') n = 0;
    else if (ev.key === 'End') n = ABAS.length - 1;
    if (n < 0) return;
    ev.preventDefault();
    this.irPara(ABAS[n].id, true);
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
