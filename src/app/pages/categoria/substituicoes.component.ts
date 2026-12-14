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
          <ol class="trocas">
            @for (t of trocas(); track $index; let i = $index) {
              <li class="troca" [style.--i]="i">
                <header class="troca-topo">
                  <time>{{ t.data }}</time>
                  <a [routerLink]="link(t.time)">{{ t.time }}</a>
                  @if (t.goleiro) { <span class="sub-tag">Goleiro</span> }
                </header>
                <div class="troca-corpo">
                  <div class="lado sai">
                    <span class="lado-rot"><span aria-hidden="true">▼</span> Saiu</span>
                    <b>{{ t.saiu }}</b>
                  </div>
                  <span class="troca-seta" aria-hidden="true">&rarr;</span>
                  <div class="lado entra">
                    <span class="lado-rot"><span aria-hidden="true">▲</span> Entrou</span>
                    <b>{{ t.entrou.apelido }}@if (t.entrou.nota) { <i class="troca-nota">{{ t.entrou.nota }}</i> }</b>
                    @if (t.entrou.nome) { <small>{{ t.entrou.nome }}</small> }
                  </div>
                </div>
                @if (t.motivo) { <p class="troca-motivo">Motivo: {{ t.motivo }}</p> }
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
    .sub-nums li { display: grid; padding: 16px 24px; border-radius: var(--r3); background: var(--card); border: var(--borda); min-width: 160px; }
    .sub-nums b { font-size: 48px; line-height: 1; color: var(--ouro); }
    .sub-nums span { color: var(--texto-2); font-size: 14px; }
    .sub-regras { border: var(--borda); border-radius: var(--r2); background: var(--card); padding: 0 16px; }
    .sub-regras summary { min-height: 44px; display: flex; align-items: center; cursor: pointer; font-weight: 700; }
    .sub-regras ul { margin: 0; padding: 0 0 14px 18px; display: grid; gap: 6px; color: var(--texto-2); font-size: 15px; }
    .sub-regras b { color: var(--texto); }
    .sub-bloco h3 { margin: 0 0 10px; font-size: 20px; text-transform: uppercase; letter-spacing: .02em; }
    .trocas { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
    @media (min-width: 900px) { .trocas { grid-template-columns: 1fr 1fr; } }
    .troca {
      display: grid; gap: 14px; padding: 18px 20px; border-radius: var(--r3); min-width: 0;
      background: linear-gradient(160deg, var(--vidro), color-mix(in srgb, var(--fundo-2) 80%, transparent));
      border: 1px solid color-mix(in srgb, var(--verde) 40%, var(--vidro-borda));
      animation: troca-entra .45s cubic-bezier(.16, 1, .3, 1) both; animation-delay: calc(var(--i, 0) * 60ms);
    }
    .troca-topo { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
    .troca-topo time { font: 800 13px var(--fonte); letter-spacing: .06em; padding: 4px 12px; border-radius: 999px; background: var(--ouro); color: var(--fundo); }
    .troca-topo a { color: var(--texto); font: 800 18px var(--fonte-titulo); text-transform: uppercase; letter-spacing: .02em; text-decoration: none; }
    .troca-topo a:hover { color: var(--ouro); }
    .troca-corpo { display: grid; grid-template-columns: 1fr auto 1fr; gap: 12px; align-items: center; }
    .lado { display: grid; gap: 2px; min-width: 0; padding: 12px 14px; border-radius: var(--r2); border: var(--borda); }
    .lado b { font: 800 24px/1.15 var(--fonte-titulo); overflow-wrap: anywhere; }
    .lado small { color: var(--texto-2); font-size: 13px; overflow-wrap: anywhere; }
    .lado-rot { font: 800 12px var(--fonte); letter-spacing: .08em; text-transform: uppercase; }
    .sai { background: color-mix(in srgb, var(--vermelho) 10%, transparent); }
    .sai .lado-rot { color: color-mix(in srgb, var(--vermelho) 45%, #fff); }
    .sai b { color: var(--texto-2); text-decoration: line-through; text-decoration-thickness: 2px; }
    .entra { background: color-mix(in srgb, var(--verde) 14%, transparent); border-color: color-mix(in srgb, var(--verde) 45%, var(--linha)); }
    .entra .lado-rot { color: var(--verde); }
    .entra b { font-size: 28px; }
    .troca-nota { font-style: normal; margin-left: 8px; padding: 1px 9px; border-radius: 8px; font-size: 16px; background: var(--ouro); color: var(--fundo); vertical-align: middle; }
    .troca-seta { font-size: 28px; color: var(--ouro); font-weight: 800; }
    .troca-motivo { text-wrap: pretty; margin: 0; color: var(--texto-2); font-size: 14px; }
    .sub-tag { display: inline-block; padding: 1px 10px; border-radius: 999px; font: 700 12px var(--fonte); border: var(--borda); color: var(--texto-2); }
    @keyframes troca-entra { from { opacity: 0; transform: translateY(10px); } }
    @media (max-width: 560px) { .troca-corpo { grid-template-columns: 1fr; } .troca-seta { justify-self: center; transform: rotate(90deg); } }
    .sub-vazio { padding: 18px; border-radius: var(--r2); border: 1px dashed var(--linha); color: var(--texto-2); }
    .sub-vazio p { margin: 0; }
    .sub-vazio b { color: var(--texto); }
      `],
})
export class SubstituicoesComponent {
  readonly serie = input.required<Serie>();
  readonly trocas = computed(() => trocasDaCategoria(this.serie()));
  readonly naEspera = computed(() => LISTAS_2027[this.serie()].espera.length);
  link(time: string): string[] { return rotaTime(this.serie(), time); }
}
