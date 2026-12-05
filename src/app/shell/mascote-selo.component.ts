import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Cabeça do mascote 2027 (bola com boné) recortada da arte oficial num círculo branco com anel dourado. */
@Component({
  selector: 'app-mascote-selo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<img src="assets/img/2027/mascote.webp" alt="" width="1254" height="1254" [attr.fetchpriority]="prioridade() ? 'high' : null" [attr.loading]="prioridade() ? null : 'lazy'" decoding="async">`,
  styles: [`
    :host {
      --s: 44px; position: relative; display: block; flex: none; width: var(--s); height: var(--s);
      border-radius: 50%; overflow: hidden; background: #fff;
      box-shadow: 0 0 0 2px var(--ouro), 0 6px 12px -6px rgba(0, 0, 0, .7);
    }
    /* recorte de 470px da arte (x 420, y 95): do boné ao queixo, dentro do círculo */
    img {
      position: absolute; width: calc(var(--s) * 2.668); height: auto; max-width: none;
      left: calc(var(--s) * -.894); top: calc(var(--s) * -.202);
    }
  `],
})
export class MascoteSeloComponent {
  readonly prioridade = input(false);
}
