import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { dadosCategoria, dataCurta, hora } from '../categoria/categoria.dados';
import {
  INICIO_TEMPORADA, JogoScout, MIN_RESULTADOS_PROB, Serie, VAGAS_MATA_MATA, artilheirosDoTime, chancesNaFaseFinal, corrida, forma,
  raioX, scoutDaSerie,
} from './scout.dados';

const RES_EXTENSO = { V: 'Vitória', E: 'Empate', D: 'Derrota' } as const;

/**
 * Seção "Scout do time" na página do time: forma (a campanha por turno fica só na tabela da página do time,
 * que usa a mesma fonte: turnosDosJogos),
 * próximo adversário com link para o Raio-X, artilheiros e (só perto do fim do 3º turno) chances.
 *   <app-scout-time [serie]="serie" [time]="t.slug" />
 */
@Component({
  selector: 'app-scout-time',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="st-bloco" aria-labelledby="st-titulo">
      <div class="st-cab">
        <h2 id="st-titulo">Scout do time</h2>
        <a class="st-link" [routerLink]="scout()">Scout da Categoria {{ serie() }} <span aria-hidden="true">→</span></a>
      </div>

      @if (!s().iniciada) {
        <p class="st-vazio">As estatísticas aparecem a partir da 1ª rodada ({{ inicio }}).</p>
      }

      <div class="st-grade">
        <!-- próximo adversário -->
        <div class="st-c">
          <h3>Próximo adversário</h3>
          @if (proximo(); as p) {
            <p class="st-prox">
              @if (escudo(p.adv)) { <img [src]="escudo(p.adv)" alt="" width="40" height="40" /> }
              <span><b>{{ p.adv }}</b><small>{{ dataCurta(p.j.data) }}@if (p.j.horario) { · {{ hora(p.j.horario) }} } · {{ p.casa ? 'em casa' : 'fora' }} · {{ p.j.rotulo }}</small></span>
            </p>
            @if (p.prob; as pr) {
              <p class="st-mini">Vitória {{ pct(pr.v) }} · empate {{ pct(pr.e) }} · derrota {{ pct(pr.d) }}</p>
            }
            <a class="btn btn-s st-btn" [routerLink]="scout()" [queryParams]="p.params">Abrir Raio-X do jogo</a>
          } @else {
            <p class="st-mini">Sem jogo marcado no momento.</p>
          }
        </div>

        <!-- forma e chances -->
        <div class="st-c">
          <h3>Forma</h3>
          @if (formaTime().length) {
            <ol class="st-forma">
              @for (f of formaTime(); track f.data + f.adv) {
                <li [class]="'r-' + f.r" [title]="res[f.r] + ' ' + f.gp + ' a ' + f.gc + ' contra ' + f.adv">
                  <span aria-hidden="true">{{ f.r }}</span><span class="sr-only">{{ res[f.r] }}, {{ f.gp }} a {{ f.gc }} contra {{ f.adv }}</span>
                </li>
              }
            </ol>
          } @else { <p class="st-mini">Ainda sem jogos.</p> }

          @if (mataVisivel()) {
          <h3>Chances</h3>
          @if (chances(); as c) {
            <ul class="st-ch">
              @for (x of c; track x.rotulo) {
                <li><span>{{ x.rotulo }}</span><span class="st-pbar"><span [style.width]="largura(x.v)"></span></span><b>{{ pct(x.v) }}</b></li>
              }
            </ul>
          } @else {
            <p class="st-mini">As chances aparecem com pelo menos {{ minProb }} resultados na categoria.</p>
          }
          }
        </div>

        <!-- artilheiros -->
        <div class="st-c">
          <h3>Quem marca</h3>
          @if (marcadores().length) {
            <ol class="st-marc">@for (m of marcadores(); track m.jogador) { <li><span>{{ m.jogador }}</span><b>{{ m.gols }} {{ m.gols === 1 ? 'gol' : 'gols' }}</b></li> }</ol>
          } @else { <p class="st-mini">Sem gols registrados nas súmulas.</p> }
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }
    .st-bloco { display: grid; gap: 14px; }
    .st-cab { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 16px; }
    h2 { font-size: clamp(24px, 6vw, 34px); text-transform: uppercase; }
    h3 { margin: 0 0 8px; font: 800 12px var(--fonte); letter-spacing: .08em; text-transform: uppercase; color: var(--texto-2); }
    h3:not(:first-child) { margin-top: 14px; }
    .st-link { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; color: var(--ouro); font-weight: 700; text-decoration: none; }
    .st-link:hover { text-decoration: underline; text-underline-offset: 3px; }
    .st-vazio { margin: 0; padding: 12px 14px; border: 1px dashed var(--linha); border-radius: var(--r2); color: var(--texto-2); }
    .st-grade { display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); }
    @media (min-width: 760px) { .st-grade { grid-template-columns: repeat(2, minmax(0, 1fr)); } .st-larga { grid-column: 1 / -1; } }
    .st-c { padding: 16px; background: var(--card); border: var(--borda); border-radius: var(--r2); box-shadow: var(--sombra-3d); min-width: 0; }
    .st-prox { display: flex; align-items: center; gap: 12px; margin: 0; }
    .st-prox img { width: 40px; height: 40px; object-fit: contain; flex: none; }
    .st-prox span { display: grid; gap: 2px; }
    .st-prox b { font: 800 20px/1.1 var(--fonte-titulo); }
    .st-prox small, .st-mini { color: var(--texto-2); font-size: 14px; }
    .st-mini { margin: 8px 0 0; }
    .st-btn { margin-top: 12px; }
    .st-forma { list-style: none; margin: 0; padding: 0; display: flex; gap: 6px; }
    .st-forma li { width: 36px; height: 36px; display: grid; place-items: center; border-radius: var(--r1); font: 800 15px var(--fonte); }
    .r-V { background: var(--verde); color: var(--fundo); }
    .r-E { background: var(--fundo-2); color: var(--texto); border: var(--borda); }
    .r-D { background: var(--vermelho); color: var(--texto); }
    .st-ch { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
    .st-ch li { display: grid; grid-template-columns: minmax(0, 1fr) 72px 48px; align-items: center; gap: 10px; font-size: 15px; }
    .st-ch b { text-align: right; font-variant-numeric: tabular-nums; }
    .st-pbar { height: 8px; border-radius: 999px; background: var(--fundo-2); overflow: hidden; }
    .st-pbar span { display: block; height: 100%; background: var(--verde); }
    .st-rola { overflow-x: auto; }
    table { width: 100%; min-width: 420px; border-collapse: collapse; font-variant-numeric: tabular-nums; }
    th, td { padding: 8px 6px; text-align: center; }
    thead th { font: 800 12px var(--fonte); letter-spacing: .06em; color: var(--texto-2); border-bottom: var(--borda); }
    th[scope="row"] { text-align: left; }
    tbody tr + tr { border-top: var(--borda); }
    abbr { text-decoration: none; cursor: help; }
    .st-marc { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
    .st-marc li { display: flex; justify-content: space-between; gap: 10px; }
    .st-marc b { color: var(--ouro); white-space: nowrap; }
  `],
})
export class ScoutTimeComponent {
  readonly serie = input.required<Serie>();
  /** Id do time (slug), como em /categoria-a/times/:time. */
  readonly time = input.required<string>();

  readonly inicio = INICIO_TEMPORADA;
  readonly minProb = MIN_RESULTADOS_PROB;
  readonly res = RES_EXTENSO;
  readonly dataCurta = dataCurta;
  readonly hora = hora;

  readonly s = computed(() => scoutDaSerie(this.serie()));
  readonly nome = computed(() => Object.values(this.s().info).find(t => t.slug === this.time())?.nome ?? this.time());
  readonly scout = computed(() => `/categoria-${this.serie().toLowerCase()}/scout`);

  /** Mata-mata (e chances) só aparece quando faltam 8 rodadas ou menos para acabar o 3º turno. */
  readonly mataVisivel = computed(() => dadosCategoria(this.serie()).mataVisivel);

  readonly formaTime = computed(() => forma(this.s().resultados, this.nome()));
  readonly marcadores = computed(() => artilheirosDoTime(this.s(), this.nome(), 5));

  readonly proximo = computed(() => {
    const s = this.s(), n = this.nome(), mata = this.mataVisivel();
    const j = s.agenda.find(x => (mata || !x.fase) && x.definido && x.golsM === null && !!x.data && x.data >= s.hoje && (x.mandante === n || x.visitante === n));
    if (!j) return null;
    const casa = j.mandante === n, adv = casa ? j.visitante : j.mandante;
    const r = s.probAtivas ? raioX(s, j.mandante, j.visitante, null).prob : null;
    const prob = r ? { v: casa ? r.vitoriaA : r.vitoriaB, e: r.empate, d: casa ? r.vitoriaB : r.vitoriaA } : null;
    return { j, casa, adv, prob, params: this.params(j) };
  });

  readonly chances = computed<{ rotulo: string; v: number }[] | null>(() => {
    const s = this.s(), n = this.nome();
    if (!this.mataVisivel()) return null;
    const t = chancesNaFaseFinal(s);
    if (t) {
      const c = t.find(x => x.time.name === n);
      return c ? [{ rotulo: 'Semifinal', v: c.semi }, { rotulo: 'Final', v: c.final }, { rotulo: 'Título', v: c.titulo }] : [{ rotulo: 'Mata-mata', v: 0 }];
    }
    const c = corrida(s)?.get(n);
    return c ? [{ rotulo: `Terminar no G-${VAGAS_MATA_MATA}`, v: c.top8 }, { rotulo: 'Terminar em 1º', v: c.primeiro }] : null;
  });

  escudo(nome: string): string { return this.s().info[nome]?.escudo ?? ''; }
  pct(x: number): string {
    if (x <= 0) return '0%';
    if (x >= 1) return '100%';
    if (x < 0.01) return '<1%';
    if (x > 0.99) return '>99%';
    return Math.round(x * 100) + '%';
  }
  largura(x: number): string { return (Math.max(0, Math.min(1, x)) * 100).toFixed(1) + '%'; }
  private params(j: JogoScout): Record<string, string | number> {
    if (j.n) return { jogo: j.n };
    return j.fase === 'terceiro' ? { fase: 'terceiro' } : { fase: j.fase!, confronto: j.indice ?? 0 };
  }
}
