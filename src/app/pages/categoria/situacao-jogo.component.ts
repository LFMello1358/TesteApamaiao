import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { desfalquesDoTime } from '../../shared/campeonato/situacao';
import { JogoCartao, Serie, dadosCategoria } from './categoria.dados';

/**
 * Pré-jogo: suspensos e pendurados dos dois times do jogo, em duas colunas.
 * Só aparece quando há alguém a mostrar. Suspenso não revela o motivo.
 */
@Component({
  selector: 'app-situacao-jogo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (colunas(); as cols) {
      <section class="sj" aria-label="Suspensos e pendurados do próximo jogo">
        <h3>Suspensos e pendurados</h3>
        <div class="cols">
          @for (c of cols; track c.nome) {
            <div class="col">
              <h4>{{ c.nome }}</h4>
              @for (p of c.suspensos; track p.name) {
                <span class="chip s"><span aria-hidden="true">▲</span> {{ p.name }}<span class="sr-only">, suspenso</span></span>
              }
              @for (p of c.pendurados; track p.name) {
                <span class="chip p"><span aria-hidden="true">●</span> {{ p.name }}<span class="sr-only">, pendurado</span></span>
              }
              @if (!c.suspensos.length && !c.pendurados.length) { <span class="nada">Ninguém</span> }
            </div>
          }
        </div>
        <p class="leg"><span aria-hidden="true">▲</span> Suspenso · <span aria-hidden="true">●</span> Pendurado: com 2 amarelos, o próximo cartão amarelo gera suspensão.</p>
      </section>
    }
  `,
  styles: [`
    .sj { margin-top: 12px; background: var(--card); border: var(--borda); border-radius: var(--r2); padding: 12px 14px; }
    h3 { margin: 0 0 8px; font-size: 14px; }
    .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .col { background: var(--fundo-2); border-radius: 8px; padding: 8px; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; min-width: 0; }
    h4 { margin: 0 0 2px; font-size: 12px; color: var(--texto-2); font-weight: 600; }
    .chip { font-size: 13px; font-weight: 600; border-radius: 999px; padding: 2px 10px; border: 1px solid; max-width: 100%; overflow-wrap: anywhere; }
    .s { color: color-mix(in srgb, var(--vermelho) 45%, #fff); border-color: var(--vermelho); background: color-mix(in srgb, var(--vermelho) 14%, transparent); }
    .p { color: var(--ouro); border-color: var(--ouro); background: color-mix(in srgb, var(--ouro) 14%, transparent); }
    .nada { font-size: 13px; color: var(--texto-2); }
    .leg { margin: 8px 0 0; font-size: 12px; color: var(--texto-2); }
    @media (max-width: 420px) { .cols { grid-template-columns: 1fr; } }
  `],
})
export class SituacaoJogoComponent {
  readonly jogo = input.required<JogoCartao>();
  readonly serie = input.required<Serie>();

  readonly colunas = computed(() => {
    const d = dadosCategoria(this.serie());
    const j = this.jogo();
    const cols = [j.mandante, j.visitante].map(nome => ({
      nome, ...desfalquesDoTime(d.elenco.find(e => e.name === nome)?.players ?? []),
    }));
    return cols.some(c => c.suspensos.length || c.pendurados.length) ? cols : null;
  });
}
