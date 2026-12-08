import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Tela de carregamento entre páginas (quando a página nova demora a chegar): o mascote faz embaixadinha,
 * dá um chute e a bola volta. Mesmo visual do carregamento inicial do index.html (estilos .apa-load em styles.scss).
 */
@Component({
  selector: 'app-carregando',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="apa-load" [class.sai]="!visivel()" role="status" aria-live="polite" [attr.aria-hidden]="!visivel()">
      <div class="apa-campo" aria-hidden="true">
        <span class="apa-sombra"></span><span class="apa-rastro"></span><span class="apa-mascote"></span>
        <span class="apa-bola">
          <svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#fff" stroke="#171923" stroke-width="1.5"/><path d="M16 9.5l5 3.6-1.9 5.9h-6.2l-1.9-5.9z" fill="#171923"/><path d="M16 1v8.5M21 13.1l8.3-2.8M19.1 19l5.2 7.2M12.9 19l-5.2 7.2M11 13.1 2.7 10.3" stroke="#171923" stroke-width="1.5" fill="none"/></svg>
        </span>
      </div>
      <div class="apa-txt">
        <b>APAMAIÃO <span>2027</span></b>
        <span class="apa-linha"><i></i></span>
        <small>{{ visivel() ? 'Entrando em campo…' : '' }}</small>
      </div>
    </div>
  `,
})
export class CarregandoComponent {
  readonly visivel = input(false);
}
