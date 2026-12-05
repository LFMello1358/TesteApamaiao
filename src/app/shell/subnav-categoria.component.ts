import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { lerLocal, linkSecao, SECOES_CATEGORIA, SecaoCategoria, Serie, urlAtual } from './navegacao';

/**
 * Faixa da categoria, fixa logo abaixo do topo: "CATEGORIA A" + Tabela e jogos · Times · Scout · Convocados
 * + "Ver Categoria B" (mesma seção na outra categoria).
 *   <app-subnav-categoria serie="A" />                 → seção ativa deduzida da URL
 *   <app-subnav-categoria serie="B" atual="scout" />   → 'jogos' | 'times' | 'scout' | 'convocados'
 */
@Component({
  selector: 'app-subnav-categoria',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="sc-int wrap">
      <p class="sc-cat" [id]="'sc-titulo-' + serie()">Categoria <span class="sc-letra">{{ serie() }}</span></p>
      <nav class="sc-nav" [attr.aria-labelledby]="'sc-titulo-' + serie()">
        @for (s of itens(); track s.id) {
          <a [routerLink]="s.path" [queryParams]="s.query"
             [class.ativo]="ativa() === s.id" [attr.aria-current]="ativa() === s.id ? 'page' : null">{{ s.curto }}</a>
        }
      </nav>
      <a class="sc-troca" [routerLink]="linkOutra().path" [queryParams]="linkOutra().query">
        Ver Categoria {{ outra() }}
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M7 7h11l-3-3M17 17H6l3 3"/></svg>
      </a>
    </div>
  `,
  styles: [`
    :host {
      display: block; position: sticky; top: var(--topo-h); z-index: 20;
      background: color-mix(in srgb, var(--fundo) 90%, var(--g-luz)); border-bottom: var(--borda);
    }
    .sc-int { display: flex; align-items: center; gap: 4px 14px; min-height: 52px; }
    .sc-cat {
      flex: none; margin: 0; font: 800 17px/1 var(--fonte-titulo); text-transform: uppercase; letter-spacing: .04em; color: var(--texto);
    }
    .sc-letra { color: var(--ouro); }
    .sc-nav { display: flex; gap: 2px; overflow-x: auto; scrollbar-width: none; flex: 1; min-width: 0; }
    .sc-nav::-webkit-scrollbar { display: none; }
    .sc-nav a {
      flex: none; display: inline-flex; align-items: center; min-height: 48px; padding: 0 12px;
      text-decoration: none; color: var(--texto-2); font: 600 15px var(--fonte);
      border-bottom: 2px solid transparent; transition: color .2s, border-color .2s;
    }
    .sc-nav a:hover { color: var(--texto); }
    .sc-nav a.ativo { color: var(--texto); border-bottom-color: var(--ouro); }
    .sc-nav a:focus-visible { outline-offset: -2px; }
    .sc-troca {
      flex: none; display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 14px; border-radius: 999px;
      border: var(--borda); color: var(--texto); font: 700 14px var(--fonte); text-decoration: none; transition: border-color .2s, color .2s;
    }
    .sc-troca:hover { border-color: var(--ouro); color: var(--ouro); }
    @media (max-width: 899px) {
      .sc-int { flex-wrap: wrap; padding-top: 6px; }
      .sc-cat { font-size: 16px; }
      .sc-troca { margin-left: auto; min-height: 44px; padding: 0 12px; font-size: 13px; }
      .sc-nav { order: 3; flex-basis: 100%; margin-inline: -12px; }
    }
  `],
})
export class SubnavCategoriaComponent {
  readonly serie = input.required<Serie>();
  /** Seção ativa; sem valor, é deduzida da URL. */
  readonly atual = input<string>();

  private readonly url = urlAtual();

  readonly ativa = computed<SecaoCategoria>(() =>
    (this.atual() as SecaoCategoria | undefined) || lerLocal(this.url()).secao || 'jogos');
  readonly outra = computed<Serie>(() => (this.serie() === 'A' ? 'B' : 'A'));
  readonly linkOutra = computed(() => linkSecao(this.outra(), this.ativa()));
  readonly itens = computed(() => SECOES_CATEGORIA.map(s => ({ ...s, ...linkSecao(this.serie(), s.id) })));
}
