import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JogoCartao, Serie, dadosCategoria, dataCurta, hojeIso, hora, rotaTime } from './categoria.dados';

/**
 * Cartão de um jogo (1ª fase ou perna do mata-mata): data, escudos, placar.
 * Fundo com a cor de cada time nas pontas (mandante à esquerda, visitante à direita).
 * Nomes que ainda não são times ("4º colocado", "A definir") ficam sem escudo e sem link.
 */
@Component({
  selector: 'app-jogo-cartao',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let j = jogo();
    <article class="jc cartao" [style.--cm]="cor(j.mandante)" [style.--cv]="cor(j.visitante)" [class.grande]="grande()" [class.hoje]="j.data === hoje" [attr.aria-label]="rotuloAcessivel()">
      <header class="jc-topo">
        <span class="jc-data">{{ dataCurta(j.data) }}@if (j.horario) { · {{ hora(j.horario) }}}</span>
        @if (j.rotulo) { <span class="jc-rot">{{ j.rotulo }}</span> }
        @if (jogado()) {
          <span class="st st-fim">Encerrado</span>
        } @else if (j.data === hoje) {
          <span class="st st-vivo">Hoje</span>
        } @else {
          <span class="st st-agendado">Agendado</span>
        }
      </header>
      <div class="jc-meio" aria-hidden="true">
        <a class="jc-eq" [routerLink]="link(j.mandante)" tabindex="-1" [class.perdeu]="lado() === 'v'" [class.indef]="!escudo(j.mandante)">
          @if (escudo(j.mandante)) { <img [src]="escudo(j.mandante)" alt="" width="48" height="48" loading="lazy" decoding="async" /> }
          <b>{{ j.mandante }}</b>
        </a>
        @if (jogado()) {
          <span class="jc-placar num-display">{{ j.golsM }}<i>×</i>{{ j.golsV }}</span>
        } @else {
          <span class="jc-vs num-display">×</span>
        }
        <a class="jc-eq" [routerLink]="link(j.visitante)" tabindex="-1" [class.perdeu]="lado() === 'm'" [class.indef]="!escudo(j.visitante)">
          @if (escudo(j.visitante)) { <img [src]="escudo(j.visitante)" alt="" width="48" height="48" loading="lazy" decoding="async" /> }
          <b>{{ j.visitante }}</b>
        </a>
      </div>
      @if (escudo(j.mandante) || escudo(j.visitante)) {
        <p class="sr-only">
          @if (escudo(j.mandante)) { <a [routerLink]="link(j.mandante)">Página do {{ j.mandante }}</a> }
          @if (escudo(j.visitante)) { <a [routerLink]="link(j.visitante)">Página do {{ j.visitante }}</a> }
        </p>
      }
    </article>
  `,
  styles: [`
    :host { display: block; min-width: 0; }
    .jc {
      display: grid; gap: 10px; padding: 12px 14px 14px; height: 100%; box-sizing: border-box;
      background: linear-gradient(100deg,
        color-mix(in srgb, var(--cm, var(--royal)) 26%, var(--card)) 0%, var(--card) 38%, var(--card) 62%,
        color-mix(in srgb, var(--cv, var(--vermelho)) 26%, var(--card)) 100%);
    }
    .jc.hoje { border-color: color-mix(in srgb, var(--ouro) 60%, transparent); }
    .jc-topo { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; font-size: 14px; font-weight: 600; color: var(--texto-2); }
    .jc-data { display: inline-block; color: var(--texto); font-variant-numeric: tabular-nums; }
    .jc-data::first-letter { text-transform: uppercase; }
    .jc-rot { flex: 1; min-width: 0; }
    .jc-topo .st { margin-left: auto; }
    .jc-meio { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 6px; }
    .jc-eq {
      display: grid; justify-items: center; gap: 6px; min-width: 0; min-height: 44px; text-align: center;
      text-decoration: none; color: var(--texto); border-radius: var(--r1); padding: 4px 2px;
    }
    .jc-eq img { width: 44px; height: 44px; object-fit: contain; }
    .jc-eq b { font: 700 15px/1.15 var(--fonte-titulo); overflow-wrap: anywhere; }
    .jc-eq:hover b { text-decoration: underline; text-underline-offset: 3px; }
    .jc-eq.indef { pointer-events: none; } .jc-eq.indef b { color: var(--texto-2); font-weight: 600; font-style: italic; }
    .jc-eq.indef::before { content: ""; width: 40px; height: 44px; border-radius: 10px 10px 50% 50%; border: 2px dashed var(--linha); box-sizing: border-box; }
    .grande .jc-eq.indef::before { width: 64px; height: 72px; }
    .jc-eq.perdeu b { color: var(--texto-2); font-weight: 600; }
    .jc-placar { display: inline-flex; align-items: center; gap: 6px; font-size: 44px; line-height: 1; color: var(--texto); }
    .jc-placar i, .jc-vs { font-style: normal; font-size: 22px; color: var(--texto-2); }
    .jc-vs { font-size: 30px; padding-inline: 10px; color: var(--ouro); }
    .grande { padding: 18px 18px 20px; gap: 14px; }
    .grande .jc-eq img { width: 72px; height: 72px; }
    .grande .jc-eq b { font-size: 18px; }
    .grande .jc-placar { font-size: 64px; }
    .grande .jc-vs { font-size: 44px; }
    @media (min-width: 900px) { .grande .jc-eq img { width: 88px; height: 88px; } .grande .jc-eq b { font-size: 22px; } }
  `],
})
export class JogoCartaoComponent {
  readonly jogo = input.required<JogoCartao>();
  readonly serie = input.required<Serie>();
  readonly grande = input(false);

  readonly hoje = hojeIso();
  readonly dataCurta = dataCurta;
  readonly hora = hora;

  readonly jogado = computed(() => this.jogo().golsM !== null && this.jogo().golsV !== null);
  readonly lado = computed(() => {
    const j = this.jogo();
    if (!this.jogado()) return null;
    return j.golsM! > j.golsV! ? 'm' : j.golsM! < j.golsV! ? 'v' : 'e';
  });
  readonly rotuloAcessivel = computed(() => {
    const j = this.jogo();
    const quando = dataCurta(j.data) + (j.horario ? ' às ' + hora(j.horario) : '');
    return this.jogado()
      ? `${j.rotulo ? j.rotulo + ', ' : ''}${j.mandante} ${j.golsM} a ${j.golsV} ${j.visitante}, ${quando}`
      : `${j.rotulo ? j.rotulo + ', ' : ''}${j.mandante} contra ${j.visitante}, ${quando}`;
  });

  escudo(nome: string): string { return dadosCategoria(this.serie()).info[nome]?.escudo ?? ''; }
  /** 1ª cor do uniforme do time (luz da ponta do cartão). */
  cor(nome: string): string | null { return dadosCategoria(this.serie()).info[nome]?.cores[0] ?? null; }
  link(nome: string): string[] | null { return this.escudo(nome) ? rotaTime(this.serie(), nome) : null; }
}
