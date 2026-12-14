import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LISTAS_2027, trocasDaCategoria } from '../../shared/data/listas-2027';
import { ListasTemporadaComponent } from '../home/listas-temporada.component';
import { Serie, rotaTime } from './categoria.dados';

/**
 * Aba Substituições da categoria: trocas feitas na temporada (regulamento, cap. 6) e a lista de espera já atualizada.
 * Os dados vêm de `SUBSTITUICOES_2027` (shared/data/listas-2027.ts): uma troca lançada lá atualiza as duas partes.
 */
@Component({
  selector: 'app-substituicoes',
  imports: [RouterLink, ListasTemporadaComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="sub">
      <ul class="sub-nums" aria-label="Resumo das substituições">
        <li><b class="num-display">{{ trocas().length }}</b><span>{{ trocas().length === 1 ? 'troca feita' : 'trocas feitas' }}</span></li>
        <li><b class="num-display">{{ naEspera() }}</b><span>na lista de espera</span></li>
      </ul>

      <details class="sub-regras">
        <summary>Como funcionam as trocas</summary>
        <ul>
          <li>Quem entra precisa ter nota (Cat. A) ou conceito (Cat. B) <b>igual ou inferior</b> ao de quem saiu. Não há prioridade na ordem da lista (6.3.2 e 6.3.3).</li>
          <li>A troca vale até a <b>última partida da equipe na 1ª fase</b>. No mata-mata não há troca (6.3.5).</li>
          <li>Quem sai só pode voltar <b>no ano seguinte</b>, se estiver na lista de espera (6.2).</li>
          <li>Goleiro que sai é substituído por um dos goleiros BY da categoria (6.1.1 e 6.3.4).</li>
        </ul>
      </details>

      <section class="sub-bloco" aria-labelledby="sub-trocas">
        <h3 id="sub-trocas">Trocas da temporada</h3>
        @if (trocas().length) {
          <ol class="sub-lista">
            @for (t of trocas(); track $index) {
              <li>
                <time class="sub-data">{{ t.data }}</time>
                <p class="sub-texto">
                  Entrou <b>{{ t.entrou.apelido }}</b>@if (t.entrou.nome) { <small>({{ t.entrou.nome }})</small> }
                  no lugar de <b>{{ t.saiu }}</b>
                  · <a [routerLink]="link(t.time)">{{ t.time }}</a>
                  @if (t.goleiro) { <span class="sub-tag">Goleiro</span> }
                  @if (t.motivo) { <span class="sub-motivo">{{ t.motivo }}</span> }
                </p>
              </li>
            }
          </ol>
        } @else {
          <div class="sub-vazio"><p><b>Nenhuma troca até agora.</b> Quando houver, ela aparece aqui e a lista de espera abaixo é atualizada.</p></div>
        }
      </section>

      <section class="sub-bloco" aria-label="Lista de espera atualizada">
        <app-listas-temporada [cat]="serie()" somente="espera" />
      </section>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .sub { display: grid; gap: 18px; }
    .sub-nums { list-style: none; margin: 0; padding: 0; display: flex; gap: 12px; flex-wrap: wrap; }
    .sub-nums li { display: grid; padding: 12px 18px; border-radius: var(--r2); background: var(--card); border: var(--borda); min-width: 132px; }
    .sub-nums b { font-size: 32px; line-height: 1; color: var(--ouro); }
    .sub-nums span { color: var(--texto-2); font-size: 14px; }
    .sub-regras { border: var(--borda); border-radius: var(--r2); background: var(--card); padding: 0 16px; }
    .sub-regras summary { min-height: 44px; display: flex; align-items: center; cursor: pointer; font-weight: 700; }
    .sub-regras ul { margin: 0; padding: 0 0 14px 18px; display: grid; gap: 6px; color: var(--texto-2); font-size: 15px; }
    .sub-regras b { color: var(--texto); }
    .sub-bloco h3 { margin: 0 0 10px; font-size: 20px; text-transform: uppercase; letter-spacing: .02em; }
    .sub-lista { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
    .sub-lista li {
      display: grid; grid-template-columns: 92px 1fr; gap: 12px; align-items: start;
      padding: 12px 14px; border-radius: var(--r1); background: var(--card); border: var(--borda);
    }
    .sub-data { font: 700 13px var(--fonte); color: var(--texto-2); padding-top: 2px; }
    .sub-texto { margin: 0; line-height: 1.5; }
    .sub-texto small { color: var(--texto-2); font-size: 13px; margin: 0 5px; }
    .sub-texto a { color: var(--ouro); font-weight: 700; }
    .sub-tag, .sub-motivo { display: inline-block; margin-left: 6px; padding: 1px 8px; border-radius: 999px; font: 700 12px var(--fonte); border: var(--borda); color: var(--texto-2); }
    .sub-vazio { padding: 18px; border-radius: var(--r2); border: 1px dashed var(--linha); color: var(--texto-2); }
    .sub-vazio p { margin: 0; }
    .sub-vazio b { color: var(--texto); }
    @media (max-width: 480px) { .sub-lista li { grid-template-columns: 1fr; gap: 2px; } }
  `],
})
export class SubstituicoesComponent {
  readonly serie = input.required<Serie>();
  readonly trocas = computed(() => trocasDaCategoria(this.serie()));
  readonly naEspera = computed(() => LISTAS_2027[this.serie()].espera.length);
  link(time: string): string[] { return rotaTime(this.serie(), time); }
}
