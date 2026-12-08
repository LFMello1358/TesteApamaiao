import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JogoCartao, Serie, dadosCategoria, dataCurta, hojeIso, hora, linkDetalhe, rotaTime } from './categoria.dados';

/**
 * Cartão de um jogo no estilo placar eletrônico (1ª fase ou perna do mata-mata): data, escudos em relevo,
 * painel com os dígitos acesos e o link "Detalhes do jogo" (Raio-X do Scout).
 * Luz da cor de cada time nas pontas (mandante à esquerda, visitante à direita).
 * Nomes que ainda não são times ("4º colocado", "A definir") ficam sem escudo e sem link.
 */
@Component({
  selector: 'app-jogo-cartao',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let j = jogo();
    <article class="jc" [style.--cm]="cor(j.mandante)" [style.--cv]="cor(j.visitante)" [class.grande]="grande()" [class.hoje]="!jogado() && j.data === hoje" [attr.aria-label]="rotuloAcessivel()">
      <header class="jc-topo">
        <span class="jc-data">{{ dataCurta(j.data) }}@if (j.horario) { · {{ hora(j.horario) }}}</span>
        @if (j.rotulo) { <span class="jc-rot">{{ j.rotulo }}</span> } @else if (j.turno) { <span class="jc-rot">{{ j.turno }}º turno</span> }
        @if (jogado()) {
          <span class="st st-fim">Encerrado</span>
        } @else if (j.data === hoje) {
          <span class="st st-vivo"><i class="pulso" aria-hidden="true"></i>Hoje</span>
        } @else {
          <span class="st st-agendado">Agendado</span>
        }
      </header>
      <div class="jc-meio" aria-hidden="true">
        <a class="jc-eq" [routerLink]="link(j.mandante)" tabindex="-1" [class.perdeu]="lado() === 'v'" [class.indef]="!escudo(j.mandante)">
          @if (escudo(j.mandante)) { <span class="esc3d"><img [src]="escudo(j.mandante)" alt="" width="56" height="56" loading="lazy" decoding="async" /></span> }
          <b>{{ j.mandante }}</b>
        </a>
        <span class="painel" [class.aceso]="jogado()">
          @if (jogado()) {
            <span class="dig num-display">{{ j.golsM }}</span><span class="sep"></span><span class="dig num-display">{{ j.golsV }}</span>
          } @else {
            <span class="dig apagado num-display">–</span><span class="vs num-display">×</span><span class="dig apagado num-display">–</span>
          }
        </span>
        <a class="jc-eq" [routerLink]="link(j.visitante)" tabindex="-1" [class.perdeu]="lado() === 'm'" [class.indef]="!escudo(j.visitante)">
          @if (escudo(j.visitante)) { <span class="esc3d"><img [src]="escudo(j.visitante)" alt="" width="56" height="56" loading="lazy" decoding="async" /></span> }
          <b>{{ j.visitante }}</b>
        </a>
      </div>
      @if (escudo(j.mandante) || escudo(j.visitante)) {
        <p class="sr-only">
          @if (escudo(j.mandante)) { <a [routerLink]="link(j.mandante)">Página do {{ j.mandante }}</a> }
          @if (escudo(j.visitante)) { <a [routerLink]="link(j.visitante)">Página do {{ j.visitante }}</a> }
        </p>
      }
      @if (detalhe(); as dt) {
        <a class="jc-mais" [routerLink]="dt.path" [queryParams]="dt.query">
          {{ jogado() ? 'Detalhes do jogo' : 'Raio-X do confronto' }}
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          <span class="sr-only">: {{ j.mandante }} contra {{ j.visitante }}</span>
        </a>
      }
    </article>
  `,
  styles: [`
    :host { display: block; min-width: 0; }
    .jc {
      position: relative; display: grid; gap: 10px; padding: 12px 14px 6px; height: 100%; box-sizing: border-box;
      border-radius: var(--r2); border: 1px solid var(--vidro-borda); box-shadow: var(--elev-2); isolation: isolate; overflow: hidden;
      background:
        radial-gradient(ellipse 55% 80% at 0% 50%, color-mix(in srgb, var(--cm, var(--royal)) 30%, transparent), transparent 70%),
        radial-gradient(ellipse 55% 80% at 100% 50%, color-mix(in srgb, var(--cv, var(--vermelho)) 30%, transparent), transparent 70%),
        linear-gradient(180deg, var(--card-2), var(--card) 55%);
      transition:transform .3s cubic-bezier(.2, .7, .2, 1), border-color .3s;
    }
    .jc:hover { transform: translateY(-2px); border-color: color-mix(in srgb, var(--ouro) 30%, var(--vidro-borda)); }
    .jc.hoje { border-color: color-mix(in srgb, var(--ouro) 60%, transparent); box-shadow: var(--elev-2), 0 0 0 1px color-mix(in srgb, var(--ouro) 55%, transparent); }
    .jc-topo { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; font-size: 14px; font-weight: 600; color: var(--texto-2); }
    .jc-data { display: inline-block; color: var(--texto); font-variant-numeric: tabular-nums; }
    .jc-data::first-letter { text-transform: uppercase; }
    .jc-rot { flex: 1; min-width: 0; }
    .jc-topo .st { margin-left: auto; }
    .pulso { width: 8px; height: 8px; border-radius: 50%; background: currentColor; animation: pulso 1.6s ease-in-out infinite; }
    @keyframes pulso { 50% { opacity: .35; } }
    .jc-meio { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 6px; }
    .jc-eq {
      display: grid; justify-items: center; gap: 6px; min-width: 0; min-height: 44px; text-align: center;
      text-decoration: none; color: var(--texto); border-radius: var(--r1); padding: 4px 2px;
    }
    .esc3d { display: grid; place-items: center; perspective: 400px; }
    .esc3d img {
      width: 48px; height: 48px; object-fit: contain;
      filter: drop-shadow(0 6px 6px rgba(0, 2, 20, .6)) drop-shadow(0 1px 0 rgba(255, 255, 255, .15));
      transition:transform .4s cubic-bezier(.2, .7, .2, 1);
    }
    .jc:hover .jc-eq:first-child img { transform: rotateY(14deg) translateY(-2px); }
    .jc:hover .jc-eq:last-child img { transform: rotateY(-14deg) translateY(-2px); }
    .jc-eq b { font: 700 15px/1.15 var(--fonte-titulo); overflow-wrap: anywhere; }
    .jc-eq:hover b { text-decoration: underline; text-underline-offset: 3px; }
    .jc-eq.indef { pointer-events: none; } .jc-eq.indef b { color: var(--texto-2); font-weight: 600; font-style: italic; }
    .jc-eq.indef::before { content: ""; width: 40px; height: 44px; border-radius: 10px 10px 50% 50%; border: 2px dashed var(--linha); box-sizing: border-box; }
    .grande .jc-eq.indef::before { width: 64px; height: 72px; }
    .jc-eq.perdeu b { color: var(--texto-2); font-weight: 600; }

    /* painel do placar eletrônico */
    .painel {
      display: inline-flex; align-items: center; gap: 4px; padding: 6px 8px; border-radius: var(--r1);
      background: linear-gradient(180deg, color-mix(in srgb, var(--fundo) 60%, black), var(--apa-grafite));
      border: 1px solid color-mix(in srgb, var(--apa-gelo) 10%, transparent);
      box-shadow: inset 0 2px 8px rgba(0, 0, 0, .7), 0 1px 0 rgba(234, 240, 255, .08);
    }
    .dig {
      display: inline-grid; place-items: center; min-width: 1.05em; padding: 2px 4px 0; border-radius: 4px;
      font-size: 40px; line-height: 1; color: var(--texto);
      background: linear-gradient(180deg, rgba(234, 240, 255, .06) 50%, rgba(0, 0, 0, .25) 50%);
    }
    .aceso .dig {
      color: var(--ouro);
      animation: acende .7s cubic-bezier(.16, 1, .3, 1) both;
    }
    .aceso .dig + .sep + .dig { animation-delay: .12s; }
    @keyframes acende { from { opacity: 0; transform: scale(.7); } }
    .dig.apagado { color: color-mix(in srgb, var(--texto-2) 45%, transparent); font-size: 30px; }
    .sep { width: 4px; height: 14px; display: grid; align-content: space-between; }
    .sep::before, .sep::after { content: ""; width: 4px; height: 4px; border-radius: 50%; background: color-mix(in srgb, var(--ouro) 70%, transparent); }
    .vs { font-size: 22px; color: var(--ouro); padding-inline: 2px; }

    .jc-mais {
      justify-self: center; display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 10px;
      color: var(--texto-2); font: 700 13px var(--fonte); letter-spacing: .04em; text-transform: uppercase; text-decoration: none;
      transition:color .2s;
    }
    .jc-mais:hover { color: var(--ouro); }
    .jc-mais svg { transition:transform .2s; }
    .jc-mais:hover svg { transform: translateX(3px); }

    .grande { padding: 18px 18px 8px; gap: 14px; }
    .grande .esc3d img { width: 72px; height: 72px; }
    .grande .jc-eq b { font-size: 18px; }
    .grande .dig { font-size: 60px; }
    .grande .dig.apagado { font-size: 44px; }
    .grande .vs { font-size: 32px; }
    .grande .painel { padding: 8px 10px; }
    @media (min-width: 900px) { .grande .esc3d img { width: 88px; height: 88px; } .grande .jc-eq b { font-size: 22px; } }
    @media (max-width: 380px) { .dig { font-size: 34px; } .esc3d img { width: 42px; height: 42px; } }
    @media (prefers-reduced-motion: reduce) and (update: slow) /* desligado em telas comuns: o site mantém o movimento (decisão do usuário); ver styles.scss */ {
      .aceso .dig { animation: acende-suave .3s ease-out both; }
      @keyframes acende-suave { from { opacity: 0; } }
      .jc:hover, .jc:hover .jc-eq img { transform: none; }
      .pulso { animation-duration: 3s; }
    }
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
  readonly detalhe = computed(() => linkDetalhe(this.serie(), this.jogo()));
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
