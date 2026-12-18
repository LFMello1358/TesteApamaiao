import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CAMPEOES } from '../../shared/data/campeoes';
import { CartazCampeaoComponent } from './cartaz-campeao.component';

/** /campeoes: Sala de Campeões, da temporada mais recente para a mais antiga, Categoria A e B separadas. */
@Component({
  selector: 'app-campeoes',
  imports: [CartazCampeaoComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="sc">
      <header class="sc-capa wrap">
        <h1>Sala de Campeões</h1>
        <p>Quem levantou a taça em cada temporada do APAMAIÃO, separado por categoria.</p>
      </header>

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
    .sc-cat { min-width: 0; }
    .sc-cat h3 { display: flex; align-items: center; gap: 8px; font-size: clamp(16px, 4.5vw, 22px); text-transform: uppercase; }
    .sc-tag { flex: none; display: grid; place-items: center; width: 32px; height: 32px; border-radius: 10px; background: var(--ouro); color: var(--fundo); font-size: 18px; }
    .sc-lista { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
  `],
})
export class CampeoesComponent {
  readonly temporadas = CAMPEOES;
  readonly cats = ['A', 'B'] as const;
}
