import {
  ChangeDetectionStrategy, Component, effect, ElementRef, HostListener, inject, untracked, viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMUNICADOS_2027, quandoBR, rotuloCategoria } from '../shared/data/comunicados-2027';
import { comunicadosLidos, marcarLido, marcarTodosLidos, naoLidos, painelSinoAberto } from './comunicados-estado';
import { urlAtual } from './navegacao';

/**
 * Sino de comunicados da diretoria: badge de não lidos; painel (popover no desktop, folha de baixo no celular)
 * que prende o Tab, fecha com Esc e devolve o foco ao botão.
 */
@Component({
  selector: 'app-sino',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button #botao type="button" class="sino" [class.aberto]="aberto()" aria-haspopup="dialog" aria-controls="painel-sino"
            [attr.aria-expanded]="aberto()" (click)="alternar($event)"
            [attr.aria-label]="'Comunicados da diretoria' + (naoLidos() ? ', ' + naoLidos() + (naoLidos() === 1 ? ' não lido' : ' não lidos') : '')">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>
      </svg>
      @if (naoLidos() > 0) { <span class="selo" aria-hidden="true">{{ naoLidos() }}</span> }
    </button>

    @if (aberto()) {
      <div class="sino-fundo" (click)="fechar()" aria-hidden="true"></div>
      <div #painel class="sino-painel" id="painel-sino" role="dialog" aria-modal="true" aria-labelledby="painel-sino-t" (keydown)="tecla($event)">
        <div class="sp-cab">
          <h2 id="painel-sino-t">Comunicados</h2>
          <button type="button" class="sp-todos" [disabled]="naoLidos() === 0" (click)="marcarTodos()">Marcar todos como lidos</button>
          <button type="button" class="sp-fechar" (click)="fechar()" aria-label="Fechar">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
          </button>
        </div>
        <ul class="sp-lista">
          @for (c of itens; track c.id) {
            @let lido = lidos().has(c.id);
            <li>
              <a class="sp-item" [class.lido]="lido" [routerLink]="['/comunicados', c.id]" (click)="abrir(c.id)">
                <span class="sp-topo">
                  <span class="chip-com" [attr.data-cat]="c.categoria">{{ rotulo(c.categoria) }}</span>
                  <time [attr.datetime]="c.quando">{{ quando(c.quando) }}</time>
                </span>
                <strong>@if (!lido) { <span class="ponto-novo"></span><span class="sr-only">Não lido. </span> }{{ c.titulo }}</strong>
                <span class="sp-resumo">{{ c.resumo }}</span>
              </a>
            </li>
          }
        </ul>
        <a class="sp-hist" routerLink="/comunicados" (click)="fechar(false)">Ver histórico completo</a>
      </div>
    }
  `,
  styles: [`
    :host { position: relative; display: block; flex: none; }
    .sino {
      position: relative; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%;
      border: 1px solid var(--vidro-borda); background: color-mix(in srgb, var(--card) 60%, transparent); color: var(--texto);
      cursor: pointer; transition: transform .2s;
    }
    .sino:hover, .sino.aberto { background: var(--card-2); transform: translateY(-1px); box-shadow: var(--elev-1); }
    .selo {
      position: absolute; top: -3px; right: -3px; min-width: 20px; height: 20px; padding: 0 5px; box-sizing: border-box;
      display: grid; place-items: center; border-radius: 999px; background: var(--vermelho); color: #fff;
      font: 800 12px/1 var(--fonte); font-variant-numeric: tabular-nums; box-shadow: 0 0 0 2px var(--fundo);
      animation: selo-pop .4s cubic-bezier(.25, 1, .5, 1);
    }
    @keyframes selo-pop { from { scale: .4; opacity: 0; } }

    .sino-fundo { position: fixed; inset: 0; z-index: 60; background: rgba(0, 3, 12, .55); animation: aparecer .2s ease; }
    @keyframes aparecer { from { opacity: 0; } }
    .sino-painel {
      position: fixed; z-index: 61; left: 0; right: 0; bottom: 0; display: grid; grid-template-rows: auto minmax(0, 1fr) auto;
      max-height: min(86dvh, 640px); padding: 6px 12px calc(12px + env(safe-area-inset-bottom));
      background: color-mix(in srgb, var(--fundo-2) 94%, var(--g-luz)); border-top: 1px solid var(--vidro-borda);
      border-radius: var(--r3) var(--r3) 0 0; box-shadow: var(--elev-2);
      animation: folha .3s cubic-bezier(.2, .8, .2, 1);
    }
    .sino-painel::before { content: ""; position: absolute; top: 8px; left: 50%; width: 40px; height: 4px; margin-left: -20px; border-radius: 4px; background: var(--linha); }
    @keyframes folha { from { translate: 0 28px; opacity: 0; } }

    .sp-cab { display: flex; align-items: center; gap: 8px; padding: 14px 0 8px 6px; flex-wrap: wrap; }
    .sp-cab h2 { font: 800 22px/1 var(--fonte-titulo); text-transform: uppercase; letter-spacing: .02em; margin-right: auto; }
    .sp-todos {
      min-height: 44px; padding: 0 12px; border: 0; border-radius: 999px; background: none; color: var(--ouro);
      font: 700 14px var(--fonte); cursor: pointer;
    }
    .sp-todos:hover:not(:disabled) { text-decoration: underline; text-underline-offset: 3px; }
    .sp-todos:disabled { color: var(--texto-2); cursor: default; }
    .sp-fechar { display: grid; place-items: center; width: 44px; height: 44px; border: 0; border-radius: 50%; background: var(--card); color: var(--texto); cursor: pointer; }

    .sp-lista { list-style: none; margin: 0; padding: 0; overflow-y: auto; overscroll-behavior: contain; display: grid; gap: 6px; align-content: start; }
    .sp-item {
      display: grid; gap: 6px; padding: 12px 14px; border-radius: var(--r2); text-decoration: none; color: var(--texto);
      background: color-mix(in srgb, var(--card) 70%, transparent); border: 1px solid var(--linha);
      transition: transform .2s;
    }
    .sp-item:hover, .sp-item:focus-visible { background: var(--card-2); transform: translateY(-1px); }
    .sp-item:focus-visible { outline-offset: -2px; }
    .sp-item.lido { background: none; }
    .sp-item.lido strong { font-weight: 600; color: var(--texto-2); }
    .sp-topo { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .sp-topo time { font-size: 13px; color: var(--texto-2); font-variant-numeric: tabular-nums; }
    .sp-item strong { display: flex; align-items: baseline; gap: 8px; font: 700 17px/1.25 var(--fonte-titulo); }
    .ponto-novo { flex: none; width: 9px; height: 9px; border-radius: 50%; background: var(--ouro); translate: 0 -1px; }
    .sp-resumo { font-size: 14px; line-height: 1.4; color: var(--texto-2); }
    .sp-hist {
      display: flex; align-items: center; justify-content: center; min-height: 48px; margin-top: 10px; border-radius: 999px;
      border: 1px solid var(--linha); color: var(--texto); font: 700 15px var(--fonte); text-decoration: none;
    }
    .sp-hist:hover, .sp-hist:focus-visible { border-color: var(--ouro); }

    @media (min-width: 900px) {
      .sino-fundo { background: none; animation: none; }
      .sino-painel {
        position: absolute; left: auto; right: 0; bottom: auto; top: calc(100% + 12px); width: 400px; max-height: min(70vh, 560px);
        padding: 8px 12px 12px; border: 1px solid var(--vidro-borda); border-radius: var(--r3);
        background: var(--fundo-2); animation: pop .26s cubic-bezier(.2, .8, .2, 1); transform-origin: top right;
      }
      .sino-painel::before { display: none; }
    }
    @keyframes pop { from { translate: 0 -8px; scale: .97; opacity: 0; } }
    @media (prefers-reduced-motion: reduce) and (update: slow) /* desligado em telas comuns: o site mantém o movimento (decisão do usuário); ver styles.scss */ {
      .sino-painel, .selo { animation: aparecer .15s ease; }
    }
  `],
})
export class SinoComponent {
  readonly aberto = painelSinoAberto;
  readonly naoLidos = naoLidos;
  readonly lidos = comunicadosLidos;
  readonly itens = COMUNICADOS_2027;
  readonly rotulo = rotuloCategoria;
  readonly quando = quandoBR;

  private readonly painel = viewChild<ElementRef<HTMLElement>>('painel');
  private readonly botao = viewChild<ElementRef<HTMLButtonElement>>('botao');
  private readonly url = urlAtual();

  constructor() {
    // trocou de página: fecha
    effect(() => { this.url(); untracked(() => this.fechar(false)); });
    // painel abriu: foco no primeiro item
    effect(() => {
      if (!this.aberto() || !this.painel()) return;
      setTimeout(() => this.focaveis()[0]?.focus());
    });
  }

  alternar(e: Event): void {
    e.stopPropagation();
    if (this.aberto()) this.fechar(); else this.aberto.set(true);
  }

  fechar(devolverFoco = true): void {
    if (!this.aberto()) return;
    this.aberto.set(false);
    if (devolverFoco) setTimeout(() => this.botao()?.nativeElement.focus());
  }

  abrir(id: string): void { marcarLido(id); }
  marcarTodos(): void { marcarTodosLidos(); }

  tecla(e: KeyboardEvent): void {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); this.fechar(); return; }
    if (e.key !== 'Tab') return;
    const itens = this.focaveis();
    if (!itens.length) return;
    const primeiro = itens[0], ultimo = itens[itens.length - 1];
    if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
  }

  /** Esc com o foco no botão do sino também fecha. */
  @HostListener('keydown.escape')
  aoEsc(): void { this.fechar(); }

  private focaveis(): HTMLElement[] {
    const p = this.painel()?.nativeElement;
    return p ? Array.from(p.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')) : [];
  }
}
