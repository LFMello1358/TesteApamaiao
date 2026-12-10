import { ChangeDetectionStrategy, Component, computed, effect, inject, OnDestroy, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ComponetsComponent } from '../../componentes/componets/componets.component';
import { ESCUDOS, JogoTransmitido, Transmissao, TRANSMISSOES } from '../../shared/data/transmissoes';
import { SUMULAS_SERIE_A } from '../../shared/data/sumulas-serie-a';
import { SUMULAS_SERIE_B } from '../../shared/data/sumulas-serie-b';
import { SumulaDoJogo } from '../../shared/models/campeonato.model';
import { Categoria, GolAoVivo, PlacarAoVivoService, PlacarJogo, STATUS_ROTULO } from '../../shared/campeonato/placar-ao-vivo';

/**
 * Página "Ao vivo" (PROTÓTIPO): placar dos dois jogos da noite (B às 20h, A às 21h).
 * - Destaque automático: antes das 21h mostra o B, depois o A. Quando o operador inicia um jogo,
 *   ele vira o destaque na hora.
 * - Teste fora do horário: /ao-vivo?data=2026-11-25&hora=20:10 (o relógio anda a partir dessa hora).
 */
@Component({
  selector: 'app-ao-vivo-page',
  imports: [ComponetsComponent, RouterLink],
  templateUrl: './ao-vivo-page.component.html',
  styleUrl: './ao-vivo-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AoVivoPageComponent implements OnDestroy {
  private readonly rota = inject(ActivatedRoute);
  readonly placar = inject(PlacarAoVivoService);
  readonly escudos = ESCUDOS;
  readonly rotulos = STATUS_ROTULO;

  private readonly params = this.rota.snapshot.queryParamMap;
  readonly modoTeste = !!(this.params.get('data') || this.params.get('hora'));

  /** relógio da página (simulado no modo teste) */
  private readonly carregou = Date.now();
  private readonly base = this.horaBase();
  readonly agora = signal(new Date(this.base));
  private readonly tick = setInterval(() => this.agora.set(new Date(this.base + (Date.now() - this.carregou))), 1000);

  readonly transmissao = computed(() => this.escolherTransmissao(this.dataISO(this.agora())));
  readonly ehHoje = computed(() => this.transmissao()?.data === this.dataISO(this.agora()));
  readonly estado = computed(() => {
    const t = this.transmissao();
    return t ? this.placar.estado(t.data) : null;
  });

  /** jogo que o site considera "da vez" */
  readonly destaque = computed<Categoria>(() => {
    const e = this.estado();
    if (e?.destaque) return e.destaque;
    const h = this.agora().getHours() * 60 + this.agora().getMinutes();
    return h >= 21 * 60 ? 'A' : 'B';
  });

  /** aba escolhida pelo visitante (null = segue o jogo da vez) */
  readonly escolhida = signal<Categoria | null>(null);
  readonly aba = computed<Categoria>(() => this.escolhida() ?? this.destaque());

  readonly jogos = computed(() => {
    const t = this.transmissao();
    const e = this.estado();
    if (!t || !e) return [];
    return (['B', 'A'] as Categoria[]).map(cat => {
      const jogo = t.jogos.find(j => j.categoria === cat)!;
      const p = e.jogos[cat];
      return { cat, jogo, p, ida: this.placarDaIda(cat, jogo, t.data), relogio: this.relogio(p) };
    });
  });
  readonly principal = computed(() => this.jogos().find(j => j.cat === this.aba()) ?? null);
  readonly outro = computed(() => this.jogos().find(j => j.cat !== this.aba()) ?? null);

  /** "GOL!" na tela por alguns segundos quando um placar sobe */
  readonly golAnim = signal<{ cat: Categoria; time: string; jogador: string } | null>(null);
  private anterior: Record<string, number> | null = null;
  private golTimer?: ReturnType<typeof setTimeout>;

  /** quem tem a vantagem do empate no agregado: o melhor colocado, que joga a volta em casa */
  vantagem(jogo: JogoTransmitido): string | null {
    const t = this.transmissao()?.titulo.toLowerCase() ?? '';
    if (t.includes('ida')) return jogo.visitante;
    if (t.includes('volta') || t.includes('2º jogo')) return jogo.mandante;
    return null;
  }

  constructor() {
    effect(() => {
      const atual: Record<string, number> = {};
      for (const j of this.jogos()) { atual[j.cat + 'm'] = j.p.mandante; atual[j.cat + 'v'] = j.p.visitante; }
      const antes = this.anterior;
      this.anterior = atual;
      if (!antes) return;
      for (const j of this.jogos()) {
        const time = atual[j.cat + 'm'] > (antes[j.cat + 'm'] ?? 0) ? j.jogo.mandante
          : atual[j.cat + 'v'] > (antes[j.cat + 'v'] ?? 0) ? j.jogo.visitante : null;
        if (time) {
          const ultimo = (j.p.gols ?? []).at(-1);
          this.golAnim.set({ cat: j.cat, time, jogador: ultimo?.jogador ?? '' });
          clearTimeout(this.golTimer);
          this.golTimer = setTimeout(() => this.golAnim.set(null), 4500);
        }
      }
    });
  }

  ngOnDestroy(): void {
    clearInterval(this.tick);
    clearTimeout(this.golTimer);
  }

  golsDoLado(p: PlacarJogo, lado: 'mandante' | 'visitante'): GolAoVivo[] {
    return (p.gols ?? []).filter(g => g.lado === lado);
  }

  escolher(cat: Categoria): void {
    this.escolhida.set(cat === this.destaque() ? null : cat);
  }

  link(t: Transmissao): string {
    return `https://www.youtube.com/watch?v=${t.videoId}`;
  }

  aoVivo(p: PlacarJogo): boolean {
    return p.status === '1t' || p.status === '2t' || p.status === 'intervalo';
  }

  dataBR(iso: string): string {
    const [a, m, d] = iso.split('-');
    return `${d}/${m}/${a}`;
  }

  // ---- auxiliares ----
  private horaBase(): number {
    const data = this.params.get('data');
    const hora = this.params.get('hora');
    if (!data && !hora) return Date.now();
    const d = data ?? this.dataISO(new Date());
    return new Date(`${d}T${hora ?? '20:00'}:00`).getTime();
  }

  private dataISO(d: Date): string {
    const p = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  /** transmissão do dia; sem jogo hoje, a próxima; depois da última, a última */
  private escolherTransmissao(hoje: string): Transmissao | null {
    const ordenadas = [...TRANSMISSOES].sort((a, b) => a.data.localeCompare(b.data));
    return ordenadas.find(t => t.data === hoje) ?? ordenadas.find(t => t.data > hoje) ?? ordenadas.at(-1) ?? null;
  }

  /** placar da ida quando o jogo da noite é a volta (para o agregado) */
  private placarDaIda(cat: Categoria, jogo: JogoTransmitido, data: string): { mandante: number; visitante: number } | null {
    const sumulas: SumulaDoJogo[] = cat === 'A' ? SUMULAS_SERIE_A : SUMULAS_SERIE_B;
    const ida = sumulas.find(s => s.perna === 'ida' && s.data < data && s.mandante === jogo.visitante && s.visitante === jogo.mandante);
    if (!ida) return null;
    const soma = (time: string) => ida.gols.filter(g => g.time === time).reduce((n, g) => n + g.gols, 0);
    // devolve do ponto de vista do mandante desta noite
    return { mandante: soma(jogo.mandante), visitante: soma(jogo.visitante) };
  }

  private relogio(p: PlacarJogo): string {
    if ((p.status !== '1t' && p.status !== '2t') || !p.inicioTempo) return '';
    const min = Math.max(0, Math.floor((this.agora().getTime() - this.base - (p.inicioTempo - this.carregou)) / 60000));
    return `${min + 1}'`;
  }
}
