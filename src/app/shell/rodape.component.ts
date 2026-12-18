import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PATROCINADORES } from '../shared/data/patrocinadores';
import { LINK_INSTAGRAM, LINK_YOUTUBE } from '../shared/links';
import { ATUALIZADO_EM } from './atualizacao';
import { ICONE_INSTAGRAM, ICONE_YOUTUBE } from './icones';
import { MascoteSeloComponent } from './mascote-selo.component';

/** Rodapé: marca, atalhos, redes e a faixa de patrocinadores (logo em cor sobre azulejo branco). */
@Component({
  selector: 'app-rodape',
  imports: [RouterLink, MascoteSeloComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wrap">
      <div class="rodape-grade">
        <div class="rodape-marca">
          <app-mascote-selo />
          <div>
            <p class="nome">APAMAIÃO</p>
            <p class="sub">Campeonato de Pais e Mestres do Abel · 2027</p>
          </div>
        </div>

        <nav aria-labelledby="rodape-cat">
          <h2 id="rodape-cat">Categorias</h2>
          <ul>
            <li><a routerLink="/categoria-a">Categoria A</a></li>
            <li><a routerLink="/categoria-b">Categoria B</a></li>
            <li><a routerLink="/regulamento">Regulamento</a></li>
            <li><a routerLink="/noticias">Notícias</a></li>
            <li><a routerLink="/comunicados">Comunicados</a></li>
            <li><a routerLink="/campeoes">Sala de Campeões</a></li>
          </ul>
        </nav>

        <div>
          <h2 id="rodape-redes">Redes do campeonato</h2>
          <ul aria-labelledby="rodape-redes">
            <li><a [href]="linkInstagram" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" [attr.d]="iInstagram"/></svg>
              Instagram<span class="sr-only">, abre em nova aba</span></a></li>
            <li><a [href]="linkYoutube" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" [attr.d]="iYoutube"/></svg>
              YouTube<span class="sr-only">, abre em nova aba</span></a></li>
          </ul>
        </div>
      </div>

      <section class="patros" aria-labelledby="rodape-patros">
        <div class="patros-cab">
          <h2 id="rodape-patros">Patrocinadores</h2>
          <a routerLink="/patrocinadores">Ver todos</a>
        </div>
        <ul class="faixa">
          @for (p of patrocinadores; track p.src) {
            <li><img [src]="p.src" [alt]="p.alt" loading="lazy" decoding="async" width="120" height="60"></li>
          }
        </ul>
      </section>

      <div class="rodape-base">
        <span>Colégio La Salle Abel · Niterói</span>
        <span>Atualizado {{ atualizado }}</span>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block; position: relative; margin-top: 40px; padding: 44px 0 28px;
      background: linear-gradient(180deg, color-mix(in srgb, var(--vidro) 55%, var(--fundo-2)), var(--fundo-2) 70%); border-top: 1px solid var(--vidro-borda);
      box-shadow: 0 -18px 40px -24px rgba(0, 2, 20, .9);
    }
    :host::before {
      content: ""; position: absolute; left: 0; right: 0; top: -1px; height: 2px; pointer-events: none;
      background: linear-gradient(90deg, transparent, var(--royal) 20%, var(--vermelho) 50%, var(--royal) 80%, transparent);
    }
    .rodape-grade { display: grid; gap: 28px; }
    @media (min-width: 900px) { .rodape-grade { grid-template-columns: 1.5fr 1fr 1fr; } }
    .rodape-marca { display: flex; gap: 14px; align-items: center; }
    .rodape-marca app-mascote-selo { --s: 56px; }
    .nome { margin: 0; font: 400 34px/.9 var(--fonte-display); letter-spacing: .04em; }
    .sub { margin: 4px 0 0; color: var(--texto-2); font-size: 14px; max-width: 34ch; }
    h2 { margin: 0 0 8px; font: 800 12px/1 var(--fonte-titulo); letter-spacing: .16em; text-transform: uppercase; color: var(--texto-2); }
    ul { list-style: none; margin: 0; padding: 0; }
    li a {
      display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: var(--texto); font-size: 15px; text-decoration: none;
    }
    li a:hover { color: var(--ouro); text-decoration: underline; text-underline-offset: 4px; }

    .patros { margin-top: 32px; }
    .patros-cab { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
    .patros-cab a { display: inline-flex; align-items: center; min-height: 44px; color: var(--ouro); font-weight: 700; font-size: 15px; text-decoration: none; }
    .patros-cab a:hover { text-decoration: underline; text-underline-offset: 4px; }
    .faixa { display: grid; grid-template-columns: repeat(auto-fill, minmax(108px, 1fr)); gap: 10px; }
    .faixa img {
      display: block; width: 100%; height: 56px; object-fit: contain; padding: 8px 10px; box-sizing: border-box;
      background: #fff; border-radius: var(--r1); box-shadow: var(--elev-1); transition:translate .2s;
    }
    .faixa li:hover img { translate: 0 -2px; }
    @media (max-width: 899px) {
      .faixa {
        display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding-bottom: 4px;
        -webkit-mask-image: linear-gradient(90deg, #000 85%, transparent); mask-image: linear-gradient(90deg, #000 85%, transparent);
      }
      .faixa::-webkit-scrollbar { display: none; }
      .faixa li { flex: none; width: 104px; scroll-snap-align: start; }
    }
    .rodape-base {
      display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-top: 24px; padding-top: 16px;
      border-top: var(--borda); color: var(--texto-2); font-size: 13px; font-variant-numeric: tabular-nums;
    }
  `],
})
export class RodapeComponent {
  readonly patrocinadores = PATROCINADORES;
  readonly atualizado = ATUALIZADO_EM;
  readonly linkInstagram = LINK_INSTAGRAM;
  readonly linkYoutube = LINK_YOUTUBE;
  readonly iInstagram = ICONE_INSTAGRAM;
  readonly iYoutube = ICONE_YOUTUBE;
}
