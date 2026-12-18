import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CAMPEOES, HALL_DA_FAMA } from '../../shared/data/campeoes';
import { CartazCampeaoComponent } from './cartaz-campeao.component';

/** /campeoes: Sala de Campeões, da temporada mais recente para a mais antiga, Categoria A e B separadas. */
@Component({
  selector: 'app-campeoes',
  imports: [CartazCampeaoComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="sc">
      <header class="sc-capa wrap">
        <h1>Sala de Campeões</h1>
        <p>Quem levantou a taça em cada temporada do APAMAIÃO, separado por categoria.</p>
      </header>

      <section class="wrap sc-hall" aria-labelledby="sc-hall">
        <h2 id="sc-hall">Hall da Fama</h2>
        @for (h of hall; track h.nome) {
          <article class="hf">
            <a class="hf-foto" [href]="h.cartaz.src" target="_blank" rel="noopener">
              <img [src]="h.cartaz.src" [alt]="h.cartaz.alt" [width]="h.cartaz.largura" [height]="h.cartaz.altura" loading="lazy" decoding="async" />
              <span class="sr-only">, abre a arte em nova aba</span>
            </a>
            <div class="hf-txt">
              <p class="hf-um"><b class="num-display">1</b><span>e único</span></p>
              <h3>{{ h.nome }}</h3>
              <p class="hf-feito">{{ h.feito }}</p>
              <p class="hf-det">{{ h.detalhe }}</p>
              <ul class="hf-lista">@for (c of h.conquistas; track c) { <li>{{ c }}</li> }</ul>
              <a class="link-seta" [routerLink]="['/noticias', h.noticia]">Ler a história <span aria-hidden="true">→</span></a>
            </div>
          </article>
        }
      </section>

      @for (t of temporadas; track t.ano) {
        <section class="wrap sc-temp" [attr.aria-labelledby]="'sc-' + t.ano">
          <h2 [id]="'sc-' + t.ano">{{ t.ano }}</h2>
          <div class="sc-cats">
            @for (cat of cats; track cat) {
              <section class="sc-cat" [attr.aria-labelledby]="'sc-' + t.ano + cat">
                <h3 [id]="'sc-' + t.ano + cat"><span class="sc-tag" aria-hidden="true">{{ cat }}</span>Categoria {{ cat }}</h3>
                <ul class="sc-lista">
                  @for (c of t[cat]; track c.src) {
                    <li><app-cartaz-campeao [c]="c" /></li>
                  }
                </ul>
              </section>
            }
          </div>
        </section>
      }
    </div>
  `,
  styles: [`
    :host { display: block; }
    .sc { padding-bottom: 56px; }
    .sc-capa { padding-block: 32px 8px; display: grid; gap: 10px; }
    .sc-capa h1 { font-size: clamp(40px, 11vw, 72px); text-transform: uppercase; letter-spacing: .01em; }
    .sc-capa p { margin: 0; max-width: 58ch; font-size: 17px; line-height: 1.6; color: var(--texto-2); text-wrap: pretty; }
    .sc-temp { display: grid; gap: 16px; padding-top: 32px; }
    .sc-temp > h2 { font-size: clamp(36px, 9vw, 56px); color: var(--ouro); }
    /* A e B lado a lado também no celular (menos rolagem) */
    .sc-cats { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(10px, 3vw, 32px); align-items: start; max-width: 960px; }
    .sc-cat { display: grid; gap: 12px; }
    .sc-hall { display: grid; gap: 16px; padding-top: 32px; }
    .sc-hall > h2 { font-size: clamp(28px, 7vw, 44px); text-transform: uppercase; }
    .hf { display: grid; grid-template-columns: minmax(0, 42%) minmax(0, 1fr); gap: clamp(14px, 4vw, 32px); align-items: center;
      padding: clamp(12px, 3vw, 24px); border-radius: var(--r3); border: 1px solid color-mix(in srgb, var(--ouro) 55%, transparent);
      background: color-mix(in srgb, var(--ouro) 8%, var(--card)); max-width: 960px; }
    .hf-foto { display: block; border-radius: var(--r2); overflow: hidden; }
    .hf-foto img { display: block; width: 100%; height: auto; }
    .hf-txt { display: grid; gap: 8px; min-width: 0; }
    .hf-um { margin: 0; display: flex; align-items: baseline; gap: 8px; color: var(--ouro); }
    .hf-um b { font-size: clamp(44px, 13vw, 88px); line-height: .9; }
    .hf-um span { font: 800 clamp(14px, 3.8vw, 20px) var(--fonte-titulo); text-transform: uppercase; }
    .hf-txt h3 { font-size: clamp(20px, 5.5vw, 34px); text-transform: uppercase; line-height: 1.05; }
    .hf-feito { margin: 0; font-weight: 700; font-size: clamp(14px, 3.8vw, 19px); line-height: 1.35; text-wrap: pretty; }
    .hf-det { margin: 0; color: var(--texto-2); font-size: clamp(13px, 3.4vw, 16px); line-height: 1.5; text-wrap: pretty; }
    .hf-lista { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
    .hf-lista li { display: flex; gap: 8px; align-items: baseline; font-size: clamp(13px, 3.4vw, 16px); line-height: 1.35; text-wrap: pretty; }
    .hf-lista li::before { content: '★'; color: var(--ouro); flex: none; }
    .hf .link-seta { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; color: var(--ouro); font-weight: 700; text-decoration: none; }
    .sc-cat { min-width: 0; }
    .sc-cat h3 { display: flex; align-items: center; gap: 8px; font-size: clamp(16px, 4.5vw, 22px); text-transform: uppercase; }
    .sc-tag { flex: none; display: grid; place-items: center; width: 32px; height: 32px; border-radius: 10px; background: var(--ouro); color: var(--fundo); font-size: 18px; }
    .sc-lista { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
  `],
})
export class CampeoesComponent {
  readonly temporadas = CAMPEOES;
  readonly hall = HALL_DA_FAMA;
  readonly cats = ['A', 'B'] as const;
}
