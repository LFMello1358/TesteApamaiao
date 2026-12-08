import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Avatar do Professor Apamaião: busto do mascote (sem a bola) recortado por CSS + óculos de professor em SVG.
 * Recorte da imagem quadrada: x 28,6% a 77% e y 9,7% a 58% (cabeça, boné e luva acenando).
 * Os óculos usam o sistema de coordenadas do recorte (viewBox 100x100).
 */
@Component({
  selector: 'app-professor-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="av" [style.width.px]="tamanho()" [style.height.px]="tamanho()" [style.background-image]="imagem" aria-hidden="true">
      <svg viewBox="0 0 100 100" focusable="false">
        <g fill="rgba(255,255,255,.15)" stroke="#171923" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="41.7" cy="35.7" r="7.5" />
          <circle cx="58.5" cy="35.7" r="7.5" />
          <path fill="none" d="M49.2 34.5 Q50.1 33 51 34.5" />
          <path fill="none" d="M34.2 35.2 L30.5 34.2" />
          <path fill="none" d="M66 35.2 L69.7 34.2" />
        </g>
      </svg>
    </span>
  `,
  styles: `
    :host { display: inline-flex; flex: none; }
    .av {
      position: relative; display: block; box-sizing: border-box; border-radius: 50%; overflow: hidden;
      background-color: #fff; background-repeat: no-repeat; background-size: 206.6%; background-position: 55.4% 18.8%;
      box-shadow: 0 0 0 2px var(--ouro);
    }
    svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  `,
})
export class ProfessorAvatarComponent {
  readonly tamanho = input(56);
  protected readonly imagem = 'url(assets/img/2027/mascote.webp)';
}
