import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LISTAS_2027, NomeDaLista, trocasDaCategoria } from '../../shared/data/listas-2027';

/**
 * Home: goleiros BY e lista de espera da categoria escolhida no painel (A ou B).
 * Mostra os primeiros nomes e abre o resto com "Ver todos". Só nome/apelido, na ordem oficial.
 */
@Component({
  selector: 'app-listas-temporada',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="lt-grade">
      @for (b of blocos(); track cat() + b.id) {
        <article class="lt-bloco" [attr.aria-labelledby]="'lt-' + b.id">
          <header class="lt-cab">
            <span class="lt-icone" aria-hidden="true">
              @if (b.id === 'by') {
                <svg viewBox="0 0 24 24"><path d="M7 4h10l1 5a6 6 0 0 1-12 0z" /><path d="M9 14v4l3 2 3-2v-4" /></svg>
              } @else {
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></svg>
              }
            </span>
            <div>
              <h2 [id]="'lt-' + b.id">{{ b.titulo }}</h2>
              <p>{{ b.sub }}</p>
            </div>
            <span class="lt-cat">Cat. {{ cat() }}</span>
          </header>
          @if (b.itens.length) {
            @if (b.grupos.length) {
              <div class="lt-grupos">
                @for (g of b.grupos; track g.nota) {
                  <section class="lt-grupo" [attr.aria-label]="rotuloNota() + ' ' + g.nota">
                    <header>
                      <span class="lt-nota num-display">{{ g.nota }}</span>
                      <b>{{ rotuloNota() }} {{ g.nota }}</b>
                      <small>{{ g.itens.length }} {{ g.itens.length === 1 ? 'nome' : 'nomes' }}</small>
                    </header>
                    <ol class="lt-lista">
                      @for (x of g.itens; track x.n; let i = $index) {
                        <li [style.--i]="i">
                          <span class="lt-n num-display">{{ x.n }}</span>
                          <span class="lt-nome"><b>{{ x.apelido }}</b>@if (x.nome) {<small>{{ x.nome }}</small>}</span>
                        </li>
                      }
                    </ol>
                  </section>
                }
              </div>
              <p class="lt-data">Separado por {{ rotuloNota().toLowerCase() }} só para consulta. O número ao lado do nome é a posição na ordem oficial de chamada, e a troca não segue prioridade (6.3.3).</p>
            } @else {
              <ol class="lt-lista">
                @for (x of b.visiveis; track x.n; let i = $index) {
                  <li [style.--i]="i">
                    <span class="lt-n num-display">{{ x.n }}</span>
                    <span class="lt-nome"><b>{{ x.apelido }}</b>@if (x.nome) {<small>{{ x.nome }}</small>}</span>
                  </li>
                }
              </ol>
            }
            @if (!b.grupos.length && b.itens.length > LIMITE) {
              <button type="button" class="lt-mais" [attr.aria-expanded]="aberto().has(b.id)" (click)="alternar(b.id)">
                {{ aberto().has(b.id) ? 'Mostrar menos' : 'Ver todos (' + b.itens.length + ')' }}
              </button>
            }
            @if (atualizado()) { <p class="lt-data">Atualizada em {{ atualizado() }}. Ordem oficial da Diretoria.</p> }
          } @else {
            <div class="lt-vazio">
              <p><b>Em breve.</b> A lista da Categoria {{ cat() }} sai assim que a Diretoria divulgar.</p>
            </div>
          }
          @if (b.id === 'espera' && !somente()) {
            <details class="lt-drop">
              <summary>
                <span>Ver as trocas @if (nTrocas()) { <b>({{ nTrocas() }})</b> }</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </summary>
              @if (trocas().length) {
                <ol class="lt-trocas-lista">
                  @for (t of trocas(); track $index) {
                    <li>
                      <time>{{ t.data }}</time>
                      <span class="lt-troca-txt"><span class="lt-sai">{{ t.saiu }}</span> <span aria-hidden="true">&rarr;</span><span class="sr-only">substituído por</span> <b class="lt-entra">{{ t.entrou.apelido }}</b></span>
                      <small>{{ t.time }}@if (t.goleiro) { · Goleiro }</small>
                    </li>
                  }
                </ol>
              } @else {
                <p class="lt-data">Nenhuma troca até agora.</p>
              }
              <a class="lt-trocas" [routerLink]="'/categoria-' + cat().toLowerCase()" [queryParams]="{ aba: 'substituicoes' }">Abrir a aba Substituições</a>
            </details>
          }
        </article>
      }
    </div>
  `,
  styles: [`
    :host { display: block; }
    .lt-grade { display: grid; gap: 16px; }
    @media (min-width: 900px) { .lt-grade { grid-template-columns: 1fr 1fr; align-items: start; } }
    .lt-bloco {
      display: grid; gap: 14px; padding: 18px; border-radius: var(--r3); min-width: 0;
      background: linear-gradient(160deg, var(--vidro), color-mix(in srgb, var(--fundo-2) 80%, transparent));
      border: 1px solid var(--vidro-borda); box-shadow: var(--elev-2);
      transition:transform .25s cubic-bezier(.2, .7, .2, 1);
    }
    .lt-bloco:hover { transform: translateY(-2px); }
    .lt-cab { display: grid; grid-template-columns: auto 1fr auto; gap: 12px; align-items: center; }
    .lt-cab h2 { font-size: 22px; text-transform: uppercase; letter-spacing: .02em; }
    .lt-cab p { margin: 2px 0 0; color: var(--texto-2); font-size: 14px; }
    .lt-icone {
      display: grid; place-items: center; width: 44px; height: 44px; border-radius: 14px;
      background: radial-gradient(circle at 35% 30%, var(--apa-royal-claro), var(--apa-royal)); box-shadow: var(--elev-1);
    }
    .lt-icone svg { width: 22px; height: 22px; fill: none; stroke: var(--ouro); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .lt-cat { font: 800 12px var(--fonte); letter-spacing: .06em; text-transform: uppercase; color: var(--fundo); background: var(--ouro); padding: 4px 10px; border-radius: 999px; }
    .lt-grupos { display: grid; gap: 14px; }
    .lt-grupo { display: grid; gap: 8px; }
    .lt-grupo + .lt-grupo { padding-top: 14px; border-top: 1px solid var(--linha); }
    .lt-grupo header { display: flex; align-items: center; gap: 10px; }
    .lt-grupo header b { font: 800 16px var(--fonte-titulo); text-transform: uppercase; letter-spacing: .03em; }
    .lt-grupo header small { margin-left: auto; color: var(--texto-2); font-size: 13px; }
    .lt-nota { display: grid; place-items: center; min-width: 40px; height: 40px; padding: 0 8px; border-radius: 12px; font-size: 22px; color: var(--fundo); background: var(--ouro); }
    .lt-lista { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
    @media (min-width: 560px) { .lt-lista { grid-template-columns: 1fr 1fr; } }
    .lt-lista li {
      display: grid; grid-template-columns: 34px 1fr; gap: 10px; align-items: center; min-width: 0;
      padding: 8px 10px; border-radius: var(--r1); background: color-mix(in srgb, var(--card) 70%, transparent); border: var(--borda);
      animation: lt-entra .45s cubic-bezier(.16, 1, .3, 1) both; animation-delay: calc(var(--i, 0) * 35ms);
      transition:border-color .2s;
    }
    .lt-lista li:hover { border-color: color-mix(in srgb, var(--ouro) 45%, var(--linha)); background: var(--card-2); }
    .lt-n {
      display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; font-size: 18px;
      background: var(--fundo-2); color: var(--ouro); box-shadow: inset 0 0 0 1px var(--linha);
    }
    .lt-nome { display: grid; min-width: 0; }
    .lt-nome b { font: 700 15px/1.2 var(--fonte-titulo); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .lt-nome small { color: var(--texto-2); font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .lt-mais {
      justify-self: start; min-height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer;
      background: none; color: var(--ouro); border: 1px solid color-mix(in srgb, var(--ouro) 50%, transparent); font-weight: 700;
      transition: transform .15s;
    }
    .lt-mais:hover { background: color-mix(in srgb, var(--ouro) 14%, transparent); transform: translateY(-1px); }
    .lt-drop { border: 1px solid color-mix(in srgb, var(--ouro) 50%, transparent); border-radius: var(--r2); background: color-mix(in srgb, var(--ouro) 6%, transparent); padding: 0 14px; }
    .lt-drop summary { min-height: 48px; display: flex; align-items: center; justify-content: space-between; gap: 10px; cursor: pointer; font-weight: 800; color: var(--ouro); list-style: none; }
    .lt-drop summary::-webkit-details-marker { display: none; }
    .lt-drop summary svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; transition: transform .2s; }
    .lt-drop[open] summary svg { transform: rotate(180deg); }
    .lt-drop > .lt-data, .lt-drop > .lt-trocas { margin-bottom: 14px; }
    .lt-trocas-lista { list-style: none; margin: 0 0 12px; padding: 0; display: grid; gap: 8px; }
    .lt-trocas-lista li { display: grid; grid-template-columns: auto 1fr; gap: 2px 12px; align-items: baseline; padding: 10px 12px; border-radius: var(--r1); background: var(--card); border: 1px solid color-mix(in srgb, var(--verde) 40%, var(--linha)); }
    .lt-trocas-lista time { font: 800 12px var(--fonte); letter-spacing: .05em; color: var(--ouro); }
    .lt-troca-txt { font-size: 16px; }
    .lt-sai { color: var(--texto-2); text-decoration: line-through; }
    .lt-entra { color: var(--verde); font-family: var(--fonte-titulo); }
    .lt-trocas-lista small { grid-column: 2; color: var(--texto-2); font-size: 13px; }
    .lt-trocas {
      justify-self: start; display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 18px; border-radius: 999px;
      color: var(--ouro); font-weight: 700; text-decoration: none; border: 1px solid color-mix(in srgb, var(--ouro) 50%, transparent);
    }
    .lt-trocas:hover { background: color-mix(in srgb, var(--ouro) 14%, transparent); }
    .lt-data { margin: 0; color: var(--texto-2); font-size: 13px; }
    .lt-vazio { padding: 18px; border-radius: var(--r2); border: 1px dashed var(--linha); color: var(--texto-2); }
    .lt-vazio p { margin: 0; }
    .lt-vazio b { color: var(--texto); }
    @keyframes lt-entra { from { opacity: 0; transform: translateY(8px); } }
    @media (prefers-reduced-motion: reduce) and (update: slow) /* desligado em telas comuns: o site mantém o movimento (decisão do usuário); ver styles.scss */ { .lt-lista li { animation-name: lt-aparece; } @keyframes lt-aparece { from { opacity: 0; } } }
  `],
})
export class ListasTemporadaComponent {
  readonly cat = input.required<'A' | 'B'>();
  /** Mostra só um dos blocos (a tela de Substituições usa só a lista de espera). */
  readonly somente = input<'by' | 'espera' | null>(null);
  readonly LIMITE = 6;
  readonly aberto = signal(new Set<string>());

  readonly trocas = computed(() => trocasDaCategoria(this.cat()));
  readonly nTrocas = computed(() => this.trocas().length);
  readonly atualizado = computed(() => LISTAS_2027[this.cat()].atualizadoEm);
  readonly blocos = computed(() => {
    const l = LISTAS_2027[this.cat()];
    const abertos = this.aberto();
    const bloco = (id: string, titulo: string, sub: string, itens: NomeDaLista[]) =>
      ({ id, titulo, sub, itens, visiveis: abertos.has(id) ? itens : itens.slice(0, this.LIMITE), grupos: this.agrupar(itens) });
    const todos = [
      bloco('by', 'Goleiros BY', 'Reservas que entram no lugar do goleiro titular', l.goleirosBy),
      bloco('espera', 'Lista de espera', 'Ordem de chamada para as vagas que abrirem', l.espera),
    ];
    const so = this.somente();
    return so ? todos.filter(b => b.id === so) : todos;
  });

  /** Cat. B usa letra (conceito); Cat. A usa número (nota). */
  readonly rotuloNota = computed(() => (this.cat() === 'A' ? 'Nota' : 'Conceito'));

  /** Separa por nota/conceito quando a lista traz esse dado; sem ele, a lista fica corrida como antes. */
  private agrupar(itens: NomeDaLista[]): { nota: string; itens: NomeDaLista[] }[] {
    if (!itens.some(x => x.nota)) return [];
    const m = new Map<string, NomeDaLista[]>();
    for (const x of itens) { const k = x.nota ?? 'Sem'; m.set(k, [...(m.get(k) ?? []), x]); }
    const num = (k: string) => parseFloat(k.replace(',', '.'));
    return [...m.entries()]
      .sort(([a], [b]) => a === 'Sem' ? 1 : b === 'Sem' ? -1 : !isNaN(num(a)) && !isNaN(num(b)) ? num(b) - num(a) : a.localeCompare(b, 'pt-BR'))
      .map(([nota, its]) => ({ nota, itens: its }));
  }

  alternar(id: string): void {
    const s = new Set(this.aberto());
    s.has(id) ? s.delete(id) : s.add(id);
    this.aberto.set(s);
  }
}
