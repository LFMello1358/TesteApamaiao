import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Confronto, Serie, dadosCategoria, dataCurta, hora, rotaCategoria, rotaTime } from './categoria.dados';

/**
 * Cartão de um confronto de ida e volta do mata-mata: escudos, placar da ida, da volta e o agregado,
 * datas com o mando e o link "Estatísticas →" para o Scout (?fase=&confronto=).
 */
@Component({
  selector: 'app-confronto-cartao',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let c = confronto();
    <article class="cf cartao" [class.grande]="grande()" [class.decidido]="!!c.vencedor">
      <header class="cf-topo">
        <p class="cf-rot" role="heading" [attr.aria-level]="nivel()">{{ titulo() }}</p>
        <span class="st" [class.st-fim]="!!c.vencedor" [class.st-agendado]="!c.vencedor">{{ c.vencedor ? 'Decidido' : 'Ida e volta' }}</span>
      </header>
      <table class="cf-tab">
        <caption class="sr-only">{{ titulo() }}: placar da ida, da volta e total</caption>
        <thead>
          <tr><th scope="col"><span class="sr-only">Time</span></th><th scope="col">Ida</th><th scope="col">Volta</th><th scope="col">Total</th></tr>
        </thead>
        <tbody>
          @for (l of linhas(); track $index) {
            <tr [class.venceu]="l.venceu" [class.saiu]="l.saiu">
              <th scope="row">
                @if (l.time) {
                  <a class="cf-time" [routerLink]="link(l.nome)">
                    <img [src]="escudo(l.nome)" alt="" width="36" height="36" loading="lazy" decoding="async" />
                    <span>{{ l.nome }}</span>
                    @if (l.venceu) { <span class="sr-only">(classificado)</span> }
                  </a>
                } @else {
                  <span class="cf-time indef"><i aria-hidden="true"></i><span>{{ l.nome }}</span></span>
                }
              </th>
              <td class="num-display">{{ l.ida ?? '–' }}</td>
              <td class="num-display">{{ l.volta ?? '–' }}</td>
              <td class="num-display tot">{{ l.total ?? '–' }}</td>
            </tr>
          }
        </tbody>
      </table>
      <ul class="cf-datas">
        <li><b>Ida</b> {{ dataCurta(c.dataIda) }}@if (c.horarioIda) { · {{ hora(c.horarioIda) }}} <small>· mando: {{ c.aEmCasaNaIda ? c.nomeA : c.nomeB }}</small></li>
        <li><b>Volta</b> {{ dataCurta(c.dataVolta) }}@if (c.horarioVolta) { · {{ hora(c.horarioVolta) }}} <small>· mando: {{ c.aEmCasaNaIda ? c.nomeB : c.nomeA }}</small></li>
      </ul>
      <footer class="cf-pe">
        <p class="cf-status" [class.ok]="!!c.vencedor">{{ c.status }}</p>
        @if (c.timeA && c.timeB) {
          <a class="cf-mais" [routerLink]="scout()" [queryParams]="{ fase: c.fase, confronto: c.indice }">Estatísticas <span aria-hidden="true">→</span></a>
        }
      </footer>
    </article>
  `,
  styles: [`
    :host { display: block; min-width: 0; }
    .cf { display: grid; gap: 10px; padding: 14px; }
    .cf.decidido { border-color: color-mix(in srgb, var(--verde) 35%, var(--linha)); }
    .cf-topo { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .cf-rot { margin: 0; font: 800 16px/1.1 var(--fonte-titulo); text-transform: uppercase; letter-spacing: .03em; color: var(--texto); }
    .cf-tab { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
    .cf-tab thead th { font: 700 12px var(--fonte); letter-spacing: .08em; text-transform: uppercase; color: var(--texto-2); text-align: center; padding: 0 0 4px; width: 44px; }
    .cf-tab thead th:first-child { width: auto; }
    .cf-tab tbody tr + tr { border-top: 1px solid var(--linha); }
    .cf-tab th[scope="row"] { text-align: left; font-weight: 400; padding: 6px 0; min-width: 0; }
    .cf-tab td { text-align: center; font-size: 26px; line-height: 1; color: var(--texto); padding: 6px 0; }
    .cf-tab td.tot { color: var(--ouro); }
    .cf-time { display: flex; align-items: center; gap: 10px; min-height: 44px; color: var(--texto); text-decoration: none; font: 700 16px/1.15 var(--fonte-titulo); }
    a.cf-time:hover span { text-decoration: underline; text-underline-offset: 3px; }
    .cf-time img { width: 36px; height: 36px; object-fit: contain; flex: none; }
    .cf-time.indef { color: var(--texto-2); font-style: italic; font-weight: 600; }
    .cf-time.indef i { width: 30px; height: 34px; flex: none; border: 2px dashed var(--linha); border-radius: 8px 8px 50% 50%; box-sizing: border-box; margin-inline: 3px; }
    tr.saiu .cf-time, tr.saiu td { color: var(--texto-2); }
    tr.saiu img { opacity: .55; }
    tr.venceu .cf-time span:first-of-type { color: var(--verde); }
    .cf-datas { list-style: none; margin: 0; padding: 8px 0 0; border-top: 1px solid var(--linha); display: grid; gap: 4px; font-size: 14px; color: var(--texto); }
    .cf-datas b { display: inline-block; min-width: 44px; font-size: 12px; letter-spacing: .06em; text-transform: uppercase; color: var(--texto-2); }
    .cf-datas small { color: var(--texto-2); font-size: 13px; }
    .cf-pe { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 12px; }
    .cf-status { margin: 0; font-size: 14px; font-weight: 600; color: var(--texto-2); }
    .cf-status.ok { color: var(--verde); }
    .cf-mais { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; color: var(--ouro); font-weight: 700; font-size: 14px; text-decoration: none; }
    .cf-mais:hover { text-decoration: underline; text-underline-offset: 3px; }
    .grande { padding: 18px; gap: 14px; }
    .grande .cf-rot { font-size: 22px; color: var(--ouro); }
    .grande .cf-time { font-size: 20px; }
    .grande .cf-time img { width: 48px; height: 48px; }
    .grande .cf-time.indef i { width: 40px; height: 46px; }
    .grande .cf-tab td { font-size: 36px; }
    .grande .cf-tab thead th { width: 50px; }
    .cf-time span { min-width: 0; }
    .cf-time.indef span { white-space: nowrap; }
  `],
})
export class ConfrontoCartaoComponent {
  readonly confronto = input.required<Confronto>();
  readonly serie = input.required<Serie>();
  readonly grande = input(false);
  /** Nível do título do cartão (3 na página do time, 4 dentro das fases). */
  readonly nivel = input(4);

  readonly dataCurta = dataCurta;
  readonly hora = hora;

  readonly scout = computed(() => `${rotaCategoria(this.serie())}/scout`);
  readonly titulo = computed(() => {
    const c = this.confronto();
    return c.fase === 'quartas' ? `Quartas · ${c.rotulo.replace(' x ', ' × ')}` : c.fase === 'final' ? 'Grande final' : c.rotulo;
  });
  readonly linhas = computed(() => {
    const c = this.confronto();
    return [
      { nome: c.nomeA, time: c.timeA, ida: c.placar.idaA, volta: c.placar.voltaA, total: c.totalA, venceu: !!c.vencedor && c.vencedor === c.timeA, saiu: !!c.perdedor && c.perdedor === c.timeA },
      { nome: c.nomeB, time: c.timeB, ida: c.placar.idaB, volta: c.placar.voltaB, total: c.totalB, venceu: !!c.vencedor && c.vencedor === c.timeB, saiu: !!c.perdedor && c.perdedor === c.timeB },
    ];
  });

  escudo(nome: string): string { return dadosCategoria(this.serie()).info[nome]?.escudo ?? ''; }
  link(nome: string): string[] { return rotaTime(this.serie(), nome); }
}
