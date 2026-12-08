import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Confronto, Serie, dadosCategoria } from './categoria.dados';

interface Vaga { seed: string; nome: string; escudo: string; venceu: boolean; saiu: boolean; }
interface Caixa { rotulo: string; vagas: [Vaga, Vaga]; }

/**
 * Chave visual do mata-mata: quartas 1º×8º, 2º×7º, 3º×6º, 4º×5º → semifinais → final.
 * Antes do fim da 1ª fase mostra as posições (ou "se terminasse hoje", com a tabela atual).
 *   <app-chave-mata [serie]="serie" />
 */
@Component({
  selector: 'app-chave-mata',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="chv" role="list" aria-label="Chave do mata-mata">
      <div class="col" role="listitem">
        <p class="col-t">Quartas</p>
        <ul class="caixas q">
          @for (c of quartas(); track c.rotulo) { <li><div class="cx"><span class="cx-rot">{{ c.rotulo }}</span>
              @for (v of c.vagas; track $index) {
                <span class="vg" [class.venceu]="v.venceu" [class.saiu]="v.saiu">
                  <b class="seed">{{ v.seed }}</b>
                  @if (v.escudo) { <img [src]="v.escudo" alt="" width="24" height="24" loading="lazy" /> } @else { <i class="esc-vazio" aria-hidden="true"></i> }
                  <span class="vg-n" [class.indef]="!v.escudo">{{ v.nome }}</span>
                </span>
              }
            </div></li>
          }
        </ul>
      </div>
      <div class="col" role="listitem">
        <p class="col-t">Semifinais</p>
        <ul class="caixas s">
          @for (c of semis(); track c.rotulo) {
            <li><div class="cx"><span class="cx-rot">{{ c.rotulo }}</span>
              @for (v of c.vagas; track $index) {
                <span class="vg" [class.venceu]="v.venceu" [class.saiu]="v.saiu">
                  @if (v.escudo) { <img [src]="v.escudo" alt="" width="24" height="24" loading="lazy" /> } @else { <i class="esc-vazio" aria-hidden="true"></i> }
                  <span class="vg-n" [class.indef]="!v.escudo">{{ v.nome }}</span>
                </span>
              }
            </div></li>
          }
        </ul>
      </div>
      <div class="col col-f" role="listitem">
        <p class="col-t">Final</p>
        <div class="trofeu" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="56" height="56"><path d="M20 8h24v14c0 8-5 14-12 14s-12-6-12-14V8z" fill="currentColor"/><path d="M20 12h-8v4c0 6 4 10 9 10M44 12h8v4c0 6-4 10-9 10" fill="none" stroke="currentColor" stroke-width="3"/><path d="M28 36h8v8h-8zM22 46h20v6H22z" fill="currentColor"/><path d="M26 12v10c0 4 2 7 5 8" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2.5" stroke-linecap="round"/></svg>
        </div>
        @let f = final();
        <div class="cx cx-f"><span class="cx-rot">{{ f.rotulo }}</span>
          @for (v of f.vagas; track $index) {
            <span class="vg" [class.venceu]="v.venceu" [class.saiu]="v.saiu">
              @if (v.escudo) { <img [src]="v.escudo" alt="" width="24" height="24" loading="lazy" /> } @else { <i class="esc-vazio" aria-hidden="true"></i> }
              <span class="vg-n" [class.indef]="!v.escudo">{{ v.nome }}</span>
            </span>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; min-width: 0; }
    .chv { display: grid; gap: 18px; min-width: 0; }
    .col { display: grid; gap: 10px; align-content: start; min-width: 0; }
    .col-t { margin: 0; font: 800 13px var(--fonte); letter-spacing: .12em; text-transform: uppercase; color: var(--texto-2); }
    .caixas { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .cx {
      display: grid; gap: 4px; padding: 8px 10px; border-radius: var(--r1); min-width: 0; height: 100%; box-sizing: border-box;
      background: var(--vidro); border: 1px solid var(--vidro-borda); box-shadow: var(--elev-1);
    }
    .cx-rot { font: 700 11px var(--fonte); letter-spacing: .1em; text-transform: uppercase; color: var(--texto-2); }
    .vg { display: flex; align-items: center; gap: 6px; min-height: 28px; min-width: 0; font: 700 14px/1.1 var(--fonte-titulo); }
    .vg img { width: 22px; height: 22px; object-fit: contain; flex: none; filter: drop-shadow(0 2px 2px rgba(0, 2, 20, .6)); }
    .esc-vazio { width: 18px; height: 20px; flex: none; margin-inline: 2px; border: 2px dashed var(--linha); border-radius: 5px 5px 50% 50%; box-sizing: border-box; }
    .vg-n { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .vg-n.indef { color: var(--texto-2); font-weight: 600; font-style: italic; }
    .seed {
      flex: none; display: inline-grid; place-items: center; min-width: 26px; height: 20px; border-radius: 4px;
      font: 800 11px var(--fonte); background: color-mix(in srgb, var(--verde) 22%, transparent); color: var(--texto);
    }
    .vg.venceu .vg-n { color: var(--verde); }
    .vg.saiu { opacity: .55; }
    .col-f { justify-items: center; text-align: left; }
    .col-f .col-t { justify-self: start; }
    .trofeu { color: var(--ouro); }
    .cx-f { width: min(100%, 280px); border-color: color-mix(in srgb, var(--ouro) 45%, var(--vidro-borda)); box-shadow: var(--elev-2); }
    @media (min-width: 900px) {
      .chv { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr) minmax(0, .8fr); gap: 28px; align-items: center; }
      .caixas { grid-template-columns: minmax(0, 1fr); }
      .caixas.s { gap: 56px; }
      .col { position: relative; }
      .col:not(.col-f)::after {
        content: ""; position: absolute; right: -20px; top: 50%; width: 12px; height: 12px; translate: 0 -50%;
        border-top: 2px solid var(--linha); border-right: 2px solid var(--linha); rotate: 45deg;
      }
    }
    @media (prefers-reduced-motion: reduce) and (update: slow) /* desligado em telas comuns: o site mantém o movimento (decisão do usuário); ver styles.scss */ { }
  `],
})
export class ChaveMataComponent {
  readonly serie = input.required<Serie>();
  private readonly d = computed(() => dadosCategoria(this.serie()));

  private vaga(nome: string, seed: string, c: Confronto | null, time: { name: string } | null): Vaga {
    const e = time ? this.d().info[time.name]?.escudo ?? '' : '';
    return {
      seed, nome: time?.name ?? nome, escudo: e,
      venceu: !!c?.vencedor && c.vencedor.name === time?.name, saiu: !!c?.perdedor && c.perdedor.name === time?.name,
    };
  }

  /** 1º×8º, 2º×7º, 3º×6º, 4º×5º (os dados vêm na ordem 4×5, 3×6, 2×7, 1×8). */
  readonly quartas = computed<Caixa[]>(() => [...this.d().quartas].reverse().map(c => {
    const pos = c.rotulo.match(/(\d+)º x (\d+)º/);
    const [a, b] = pos ? [pos[1], pos[2]] : ['', ''];
    return {
      rotulo: `${a}º × ${b}º`,
      vagas: [this.vaga(`${a}º colocado`, `${a}º`, c, c.timeA), this.vaga(`${b}º colocado`, `${b}º`, c, c.timeB)],
    };
  }));
  readonly semis = computed<Caixa[]>(() => this.d().semifinais.map((c, i) => ({
    rotulo: `Semifinal ${i + 1}`,
    vagas: [this.vaga('Classificado das quartas', '', c, c.timeA), this.vaga('Classificado das quartas', '', c, c.timeB)],
  })));
  readonly final = computed<Caixa>(() => {
    const c = this.d().final;
    return { rotulo: c.vencedor ? `Campeão: ${c.vencedor.name}` : 'Grande final', vagas: [this.vaga('Vencedor da semifinal', '', c, c.timeA), this.vaga('Vencedor da semifinal', '', c, c.timeB)] };
  });

}
