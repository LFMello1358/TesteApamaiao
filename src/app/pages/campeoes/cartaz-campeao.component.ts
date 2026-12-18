import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Cartaz } from '../../shared/data/campeoes';

/** Cartaz de campeão: a arte inteira abre em nova aba (dá para ampliar no celular). */
@Component({
  selector: 'app-cartaz-campeao',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="cz" [href]="c().src" target="_blank" rel="noopener">
      <img [src]="c().src" [alt]="c().alt" [width]="c().largura" [height]="c().altura" loading="lazy" decoding="async" />
      <span class="cz-rot">
        @if (cat()) { <span class="cz-cat" aria-hidden="true">{{ cat() }}</span> }
        <span class="cz-txt"><b>{{ c().titulo }}</b><small>{{ c().legenda }}</small></span>
        <span class="sr-only">, abre a arte em nova aba</span>
      </span>
    </a>
  `,
  styles: [`
    :host { display: block; min-width: 0; }
    .cz { display: grid; overflow: hidden; border-radius: var(--r3); border: var(--borda); background: var(--card); color: inherit; text-decoration: none; transition: transform .25s cubic-bezier(.2, .7, .2, 1), border-color .2s; }
    .cz:hover { transform: translateY(-2px); border-color: color-mix(in srgb, var(--ouro) 45%, var(--linha)); }
    .cz img { display: block; width: 100%; height: auto; background: var(--fundo-2); }
    .cz-rot { display: flex; align-items: center; gap: 10px; padding: 10px 12px; min-height: 56px; }
    .cz-cat { flex: none; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: var(--ouro); color: var(--fundo); font: 800 18px var(--fonte-titulo); }
    .cz-txt { display: grid; min-width: 0; }
    .cz-txt b { font: 800 clamp(15px, 4.2vw, 18px)/1.2 var(--fonte-titulo); }
    .cz-txt small { color: var(--texto-2); font-size: 13px; line-height: 1.3; text-wrap: pretty; }
    @media (max-width: 420px) { .cz-cat { width: 28px; height: 28px; font-size: 15px; border-radius: 8px; } }
  `],
})
export class CartazCampeaoComponent {
  readonly c = input.required<Cartaz>();
  /** Selo A ou B (só no cartaz do campeão da categoria). */
  readonly cat = input<'A' | 'B' | null>(null);
}
