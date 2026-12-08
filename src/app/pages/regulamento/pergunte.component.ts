import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ProfessorAvatarComponent } from './professor-avatar.component';
import { RespostaMotor, Seg, responder } from './pergunte.motor';

interface Entrada { n: number; pergunta: string; resposta: RespostaMotor }

/** "Pergunte ao Professor": o Professor Apamaião responde só com trechos do regulamento, sempre citados. Roda no navegador. */
@Component({
  selector: 'app-pergunte',
  imports: [NgTemplateOutlet, ProfessorAvatarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="pg" aria-labelledby="pg-t">
      <header class="pg-cab">
        <app-professor-avatar [tamanho]="56" />
        <div>
          <h2 id="pg-t">Professor Apamaião</h2>
          <p>Pergunte sobre o regulamento. Eu respondo direto, com o número ou o fato primeiro, e mostro o trecho que prova.</p>
        </div>
      </header>

      <form class="pg-form" (submit)="enviar($event, campo.value); campo.value = ''; campo.focus()">
        <label for="pg-campo" class="sr-only">Sua pergunta ao Professor Apamaião</label>
        <input #campo id="pg-campo" type="text" autocomplete="off" maxlength="200" enterkeyhint="send"
          placeholder="Ex.: quantos pontos ganha o campeão do turno?" />
        <button type="submit" class="btn btn-p">Perguntar</button>
      </form>

      <div class="pg-chips" role="group" aria-label="Perguntas prontas">
        @for (c of chips; track c) {
          <button type="button" class="pg-chip" (click)="perguntar(c); campo.value = ''">{{ c }}</button>
        }
      </div>

      <div class="pg-conversa" role="log" aria-live="polite" aria-relevant="additions" aria-label="Conversa com o Professor Apamaião">
        @for (e of historico(); track e.n) {
          <div class="pg-par pg-entra">
            <p class="pg-voce"><span class="sr-only">Você perguntou: </span>{{ e.pergunta }}</p>

            <div class="pg-resp">
              <app-professor-avatar [tamanho]="32" />
              <div class="pg-corpo">
                <p class="pg-quem">Professor Apamaião responde:</p>

                @switch (e.resposta.modo) {
                  @case ('chave') {
                    <p class="pg-obj">
                      <ng-container *ngTemplateOutlet="segs; context: { $implicit: e.resposta.objetiva }" />
                    </p>
                    <p class="pg-leg">Itens do regulamento que comprovam:</p>
                  }
                  @case ('regulamento') {
                    <p class="pg-curta">
                      <ng-container *ngTemplateOutlet="segs; context: { $implicit: e.resposta.curta }" />
                    </p>
                    @if (e.resposta.curtaLista.length) {
                      <ul class="pg-lista">
                        @for (l of e.resposta.curtaLista; track $index) {
                          <li><ng-container *ngTemplateOutlet="segs; context: { $implicit: l }" /></li>
                        }
                      </ul>
                    }
                    <p class="pg-leg">Trechos do regulamento que comprovam:</p>
                  }
                  @case ('misto') {
                    <p class="pg-curta">
                      <ng-container *ngTemplateOutlet="segs; context: { $implicit: e.resposta.curta }" />
                    </p>
                    @if (e.resposta.curtaLista.length) {
                      <ul class="pg-lista">
                        @for (l of e.resposta.curtaLista; track $index) {
                          <li><ng-container *ngTemplateOutlet="segs; context: { $implicit: l }" /></li>
                        }
                      </ul>
                    }
                    <p class="pg-leg">Trechos do regulamento que comprovam:</p>
                  }
                  @case ('geral') {
                    <p class="pg-curta">
                      Pelo regulamento do APAMAIÃO não encontrei regra específica. Pela regra geral do {{ e.resposta.geralRotulo }}:
                      <ng-container *ngTemplateOutlet="segs; context: { $implicit: e.resposta.geralCurta }" />
                    </p>
                  }
                  @default {
                    <p class="pg-curta pg-nao">Não encontrei isso com clareza no regulamento.</p>
                    @if (e.resposta.citacoes.length) {
                      <p class="pg-leg">Os trechos mais próximos que achei. Tente reformular com outras palavras (por exemplo, o nome da regra ou o número do item).</p>
                    } @else {
                      <p class="pg-leg">Tente perguntar sobre o regulamento do campeonato (faltas, cartões, WO, goleiro BY, classificação) ou sobre regras do futebol e do Fut7.</p>
                    }
                  }
                }

                @for (c of e.resposta.citacoes; track c.id) {
                  <article class="pg-cit" [attr.aria-label]="'Item ' + c.numero">
                    <header>
                      <span class="pg-num">Item {{ c.numero }}</span>
                      <span class="pg-sec">{{ c.secao }}@if (c.subtitulo) { · {{ c.subtitulo }} }</span>
                    </header>
                    @for (b of c.blocos; track $index) {
                      @if (b.tipo === 'li') {
                        <p class="pg-li"><ng-container *ngTemplateOutlet="segs; context: { $implicit: b.segs }" /></p>
                      } @else {
                        <p>
                          @if (b.rotulo) { <strong class="pg-rot">{{ b.rotulo }}</strong> }
                          <ng-container *ngTemplateOutlet="segs; context: { $implicit: b.segs }" />
                        </p>
                      }
                    }
                    <button type="button" class="pg-ver" (click)="ver.emit(c.id)">
                      Ver no regulamento <span class="sr-only">(item {{ c.numero }})</span><span aria-hidden="true"> →</span>
                    </button>
                  </article>
                }

                @if (e.resposta.geral.length) {
                  @if (e.resposta.modo === 'misto') {
                    <p class="pg-leg pg-leg-ger">Na regra geral do {{ e.resposta.geralRotulo }}, como complemento:
                      <ng-container *ngTemplateOutlet="segs; context: { $implicit: e.resposta.geralCurta }" /></p>
                  }
                  @for (g of e.resposta.geral; track g.id) {
                    <article class="pg-ger" [attr.aria-label]="'Regra geral: ' + g.tema">
                      <header>
                        <span class="pg-etq">Regra geral</span>
                        <span class="pg-sec">{{ g.tema }} · {{ g.baseRotulo }}</span>
                      </header>
                      <p><ng-container *ngTemplateOutlet="segs; context: { $implicit: g.segs }" /></p>
                      <p class="pg-fonte">Fonte: {{ g.fonte }}</p>
                      <p class="pg-nota">No APAMAIÃO, vale sempre o regulamento.</p>
                    </article>
                  }
                }
              </div>
            </div>
          </div>
        } @empty {
          <p class="pg-vazio">Nenhuma pergunta ainda. Digite a sua ou toque numa das perguntas prontas.</p>
        }
      </div>

      <p class="pg-rodape">
        O Professor lê o regulamento 2026 em tela e não inventa regra: se não achar, ele diz. Quando o regulamento não trata do assunto, pode mostrar a regra geral do Fut7 ou do futebol, sempre identificada como tal. Em caso de dúvida, vale o PDF oficial.
      </p>
    </section>

    <ng-template #segs let-lista>@for (s of lista; track $index) {@if (s.m) {<mark>{{ s.t }}</mark>} @else if (s.n) {<strong class="pg-n">{{ s.t }}</strong>} @else {<span>{{ s.t }}</span>}}</ng-template>
  `,
  styles: `
    :host { display: block; }
    .pg { max-width: 760px; display: grid; gap: 16px; }
    .pg-cab { display: flex; align-items: center; gap: 14px; }
    .pg-cab h2 { margin: 0; font-size: clamp(22px, 6vw, 30px); text-transform: uppercase; letter-spacing: .01em; }
    .pg-cab p { margin: 4px 0 0; color: var(--texto-2); font-size: 15px; line-height: 1.5; max-width: 60ch; }

    .pg-form { display: flex; flex-wrap: wrap; gap: 8px; }
    .pg-form input {
      flex: 1 1 220px; min-width: 0; box-sizing: border-box; min-height: 52px; padding: 0 16px; border-radius: var(--r2);
      border: 1px solid color-mix(in srgb, var(--texto) 22%, transparent); background: var(--card); color: var(--texto); font: 500 16px var(--fonte);
    }
    .pg-form input::placeholder { color: var(--texto-2); opacity: .85; }
    .pg-form .btn { flex: 1 1 120px; min-height: 52px; }
    @media (min-width: 520px) { .pg-form .btn { flex: 0 0 auto; padding: 0 26px; } }

    .pg-chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .pg-chip {
      min-height: 40px; padding: 8px 14px; border-radius: 999px; border: 1px solid var(--linha); background: var(--card); color: var(--texto);
      font: 600 14px/1.25 var(--fonte); cursor: pointer; text-align: left;
    }
    .pg-chip:hover { border-color: color-mix(in srgb, var(--ouro) 55%, var(--linha)); }

    .pg-conversa { display: grid; gap: 22px; }
    .pg-vazio { margin: 0; padding: 18px; border: 1px dashed var(--linha); border-radius: var(--r2); color: var(--texto-2); }
    .pg-par { display: grid; gap: 12px; }
    .pg-voce {
      margin: 0; justify-self: end; max-width: 90%; padding: 10px 14px; border-radius: var(--r2) var(--r2) 4px var(--r2);
      background: var(--card-2); border: var(--borda); overflow-wrap: anywhere;
    }
    .pg-resp { display: flex; gap: 10px; align-items: flex-start; }
    .pg-corpo { min-width: 0; flex: 1; display: grid; gap: 10px; }
    .pg-quem { margin: 4px 0 0; font: 800 13px var(--fonte); letter-spacing: .06em; text-transform: uppercase; color: var(--ouro); }
    .pg-curta { margin: 0; font-size: 18px; line-height: 1.55; overflow-wrap: anywhere; }
    .pg-nao { font-weight: 700; }
    .pg-leg { margin: 0; font-size: 14px; color: var(--texto-2); line-height: 1.5; }
    .pg-n { color: var(--ouro); font-weight: 800; }
    .pg-obj {
      margin: 0; padding: 14px 16px; border-radius: var(--r2); background: var(--card-2); border: var(--borda);
      border-left: 4px solid var(--ouro); font-size: 19px; line-height: 1.55; font-weight: 600; overflow-wrap: anywhere;
    }
    .pg-lista { margin: 0; padding-left: 20px; display: grid; gap: 4px; font-size: 16px; line-height: 1.5; }
    .pg-leg-ger { color: var(--texto); }
    .pg-ger { padding: 12px 14px; border-radius: var(--r2); background: var(--card); border: 1px solid var(--apa-royal-claro); display: grid; gap: 8px; }
    .pg-ger header { display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: baseline; }
    .pg-ger p { margin: 0; font-size: 15.5px; line-height: 1.6; overflow-wrap: anywhere; }
    .pg-etq { font: 800 12px var(--fonte); letter-spacing: .06em; text-transform: uppercase; color: #fff; background: var(--apa-royal-claro); padding: 3px 8px; border-radius: 999px; }
    .pg-ger .pg-fonte, .pg-ger .pg-nota { font-size: 13px; color: var(--texto-2); }
    .pg-ger .pg-nota { font-weight: 700; }

    .pg-cit { padding: 12px 14px; border-radius: var(--r2); background: var(--card); border: var(--borda); display: grid; gap: 8px; }
    .pg-cit header { display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: baseline; }
    .pg-num { font: 800 14px var(--fonte); color: var(--ouro); font-variant-numeric: tabular-nums; }
    .pg-sec { font-size: 13px; color: var(--texto-2); }
    .pg-cit p { margin: 0; font-size: 15.5px; line-height: 1.6; overflow-wrap: anywhere; }
    .pg-li { padding-left: 14px; border-left: 2px solid var(--linha); }
    .pg-rot { display: block; font: 800 12px var(--fonte); letter-spacing: .06em; text-transform: uppercase; color: var(--ouro); }
    .pg-ver {
      justify-self: start; min-height: 44px; padding: 0 4px; border: 0; background: none; color: var(--ouro); cursor: pointer;
      font: 700 15px var(--fonte); text-decoration: underline; text-underline-offset: 3px;
    }
    mark { background: color-mix(in srgb, var(--ouro) 38%, transparent); color: var(--texto); border-radius: 3px; padding: 0 1px; }
    .pg-rodape { margin: 0; font-size: 13px; color: var(--texto-2); line-height: 1.5; }

    .pg-entra { animation: pg-entra .3s ease-out both; }
    @keyframes pg-entra { from { opacity: 0; translate: 0 8px; } to { opacity: 1; translate: 0 0; } }
    @media (prefers-reduced-motion: reduce) { .pg-entra { animation: none; } }
  `,
})
export class PergunteComponent {
  /** id do item que a pessoa quer ver na aba de leitura */
  readonly ver = output<string>();

  readonly chips = [
    'Quantos pontos ganha o campeão do turno?',
    'O que acontece com WO?',
    'Quantas faltas um atleta pode ter?',
    'Quantas faltas um goleiro pode ter?',
    'Quanto tempo mínimo o atleta tem que jogar?',
    'Tem impedimento no Fut7?',
    'Quando o goleiro by pode ser chamado?',
    'Quantas substituições no futebol de campo?',
  ];

  readonly historico = signal<Entrada[]>([]);
  private contador = 0;

  enviar(ev: Event, texto: string): void {
    ev.preventDefault();
    this.perguntar(texto);
  }

  perguntar(texto: string): void {
    const pergunta = texto.trim();
    if (pergunta.length < 2) return;
    const resposta = responder(pergunta);
    this.historico.update(h => [...h, { n: ++this.contador, pergunta, resposta }].slice(-5));
  }
}

export type { Seg };
