import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Jogador } from '../../../shared/models/campeonato.model';
import { situacaoJogador } from '../../../shared/campeonato/situacao';

type Grupo = 'GOL' | 'FIX' | 'MEI' | 'ALA' | 'PIV';
const NOME_GRUPO: Record<Grupo, string> = { GOL: 'Goleiro', FIX: 'Fixo', MEI: 'Meio', ALA: 'Ala', PIV: 'Pivô' };

/** Posição escrita no elenco -> grupo do campo (o que não for reconhecido cai no meio). */
function grupoDe(posicao: string): Grupo {
  if (/gole/i.test(posicao)) return 'GOL';
  if (/fix|zague/i.test(posicao)) return 'FIX';
  if (/piv|atac/i.test(posicao)) return 'PIV';
  if (/ala|later/i.test(posicao)) return 'ALA';
  return 'MEI';
}

interface Cartao { p: Jogador; nome: string; grupo: Grupo; pos: string; st: 'suspenso' | 'pendurado' | 'disponivel'; papel: string; rotulo: string; }

/**
 * Elenco em campo (estilo FIFA, camisas): o time-base no campo e as reservas ao lado.
 * Regulamento, cap. 2: um goleiro e dez de linha, sendo 7 jogadores e 3 reservas.
 * Escalação padrão: goleiro, 1 zagueiro (Fixo), 2 laterais (Ala), 1 volante, 2 meias (Meio) e 1 atacante (Pivô).
 * Reservas: 1 meia, 1 atacante e 1 livre. O elenco oficial não guarda jogos por atleta: a escolha usa posição e gols.
 * Suspenso nunca é titular. O volante é o meio com menos gols entre os escalados.
 * As cores da camisa vêm de --c1/--c2 da página do time.
 */
@Component({
  selector: 'app-elenco-campo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ec">
      <figure class="campo-fig">
        <div class="campo" role="group" aria-label="Time-base em campo">
          <svg class="linhas" viewBox="0 0 100 128" preserveAspectRatio="none" aria-hidden="true">
            <rect x="3" y="3" width="94" height="122" /><path d="M3 64H97" /><circle cx="50" cy="64" r="11" />
            <rect x="26" y="3" width="48" height="16" /><rect x="38" y="3" width="24" height="7" />
            <rect x="26" y="109" width="48" height="16" /><rect x="38" y="118" width="24" height="7" />
          </svg>
          @for (f of fileiras(); track $index) {
            <ul class="fila" [style.top.%]="f.y">
              @for (c of f.itens; track c.p.name) {
                <li class="cm" [class.susp]="c.st === 'suspenso'" [class.pend]="c.st === 'pendurado'" [class.gk]="c.grupo === 'GOL'">
                  <svg class="camisa" viewBox="0 0 64 64" aria-hidden="true">
                    <path d="M20 6 8 14l6 14 6-4v34h24V24l6 4 6-14-12-8c-2 5-7 8-12 8s-10-3-12-8z" class="corpo" />
                    <path d="M26 6c2 4 6 6 6 6s4-2 6-6" class="gola" />
                  </svg>
                  <span class="nome">{{ c.nome }}</span>
                  <span class="sr-only">, {{ c.papel }}@if (c.st === 'suspenso') {, suspenso} @else if (c.st === 'pendurado') {, pendurado}</span>
                  @if (c.st !== 'disponivel') { <span class="tag" aria-hidden="true">{{ c.st === 'suspenso' ? '▲' : '●' }}</span> }
                </li>
              }
            </ul>
          }
        </div>
        <figcaption>Time-base: goleiro, zagueiro, 2 laterais, volante, 2 meias e atacante, escolhidos pela posição e pelos gols, sem suspensos. A escalação de cada jogo vem da súmula.</figcaption>
      </figure>

      <aside class="banco" aria-labelledby="ec-banco">
        <h3 id="ec-banco">Reservas <span>({{ reservas().length }})</span></h3>
        @if (reservas().length) {
          <ul>
            @for (c of reservas(); track c.p.name) {
              <li class="res" [class.susp]="c.st === 'suspenso'" [class.pend]="c.st === 'pendurado'" [class.gk]="c.grupo === 'GOL'">
                <svg class="camisa" viewBox="0 0 64 64" aria-hidden="true">
                  <path d="M20 6 8 14l6 14 6-4v34h24V24l6 4 6-14-12-8c-2 5-7 8-12 8s-10-3-12-8z" class="corpo" />
                  <path d="M26 6c2 4 6 6 6 6s4-2 6-6" class="gola" />
                </svg>
                <span class="res-txt">
                  <b>{{ c.nome }}</b>
                  <small>{{ c.rotulo || c.pos }}@if (c.st === 'suspenso') { · <em class="susp"><span aria-hidden="true">▲</span> Suspenso</em> } @else if (c.st === 'pendurado') { · <em class="pend"><span aria-hidden="true">●</span> Pendurado</em> }</small>
                </span>
              </li>
            }
          </ul>
        } @else {
          <p class="vazio-res">Todo o elenco está em campo.</p>
        }
      </aside>
    </div>
  `,
  styles: [`
    :host { display: block; min-width: 0; }
    .ec { display: grid; gap: 14px; align-items: start; min-width: 0; }
    @media (min-width: 600px) { .ec { grid-template-columns: minmax(0, 1fr) 200px; } }
    .campo-fig { margin: 0; display: grid; gap: 8px; min-width: 0; }
    .campo-fig figcaption { color: var(--texto-2); font-size: 13px; }
    .campo {
      position: relative; width: 100%; max-width: 440px; aspect-ratio: 100 / 128; margin: 0 auto; border-radius: 18px; overflow: hidden;
      background: repeating-linear-gradient(0deg, #1b6b3a 0 12.5%, #1f7a42 12.5% 25%); border: 2px solid #0c3d20;
    }
    .linhas { position: absolute; inset: 0; width: 100%; height: 100%; }
    .linhas * { fill: none; stroke: rgba(255, 255, 255, .55); stroke-width: .6; }
    .fila { position: absolute; left: 0; right: 0; margin: 0; padding: 0; list-style: none; display: flex; justify-content: space-evenly; align-items: center; transform: translateY(-50%); }
    .cm { position: relative; display: grid; justify-items: center; gap: 4px; width: 23%; min-width: 0; }
    .cm .camisa { width: min(54px, 100%); height: auto; }
    .cm .nome { max-width: 100%; padding: 2px 6px; border-radius: 999px; background: rgba(7, 13, 28, .85); color: #fff; font: 700 12px/1.3 var(--fonte); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tag { position: absolute; top: -4px; right: 8%; display: grid; place-items: center; min-width: 20px; height: 20px; padding: 0 4px; border-radius: 999px; font: 800 12px/1 var(--fonte); }
    .susp .tag { background: var(--vermelho); color: #fff; }
    .pend .tag { background: var(--ouro); color: var(--fundo); }
    .camisa { filter: drop-shadow(0 4px 6px rgba(0, 0, 0, .4)); }
    .camisa .corpo { fill: var(--c1, #c8102e); stroke: #0a0f20; stroke-width: 2; stroke-linejoin: round; }
    .camisa .gola { fill: none; stroke: var(--c2, #fff); stroke-width: 3; }
    .gk .camisa .corpo { fill: #3e8fd1; }
    .gk .camisa .gola { stroke: #bfe3ff; }
    .susp .camisa .corpo { fill: color-mix(in srgb, var(--c1, #c8102e) 40%, #555); }

    .banco { display: grid; gap: 8px; align-content: start; padding: 12px; border-radius: var(--r2); background: var(--card); border: 1px dashed var(--linha); min-width: 0; }
    .banco h3 { margin: 0; font-size: 16px; text-transform: uppercase; color: var(--texto-2); }
    .banco h3 span { font-weight: 400; }
    .banco ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; }
    @media (max-width: 599px) { .banco ul { grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); } }
    .res { display: grid; grid-template-columns: 40px 1fr; gap: 10px; align-items: center; padding: 6px 8px; border-radius: var(--r1); border: var(--borda); background: color-mix(in srgb, var(--card) 70%, transparent); }
    .res.susp { box-shadow: inset 4px 0 var(--vermelho); background: color-mix(in srgb, var(--vermelho) 12%, transparent); }
    .res.pend { box-shadow: inset 4px 0 var(--ouro); }
    .res .camisa { width: 40px; height: 40px; }
    .res-txt { display: grid; min-width: 0; }
    .res-txt b { font: 700 15px/1.2 var(--fonte-titulo); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .res-txt small { color: var(--texto-2); font-size: 13px; }
    .res-txt em { font-style: normal; font-weight: 700; }
    .res-txt em.susp { color: var(--vermelho); }
    .res-txt em.pend { color: var(--ouro); }
    .vazio-res { margin: 0; color: var(--texto-2); font-size: 14px; }
  `],
})
export class ElencoCampoComponent {
  readonly jogadores = input.required<Jogador[]>();

  private readonly cartoes = computed<Cartao[]>(() =>
    this.jogadores().map(p => {
      const grupo = grupoDe(p.position);
      const partes = p.name.trim().split(/\s+/);
      const nome = partes.length > 1 ? `${partes[0]} ${partes[1][0]}.` : partes[0];
      return { p, nome, grupo, pos: NOME_GRUPO[grupo], st: situacaoJogador(p), papel: NOME_GRUPO[grupo], rotulo: '' };
    }));

  /** Time-base e reservas. Sem jogos por atleta no elenco oficial: ordena por gols, depois menos cartões, depois nome. */
  private readonly escalacao = computed(() => {
    const todos = this.cartoes();
    const aptos = todos.filter(c => c.st !== 'suspenso');
    const ord = (a: Cartao, b: Cartao) =>
      b.p.goals - a.p.goals || (a.p.redCard * 2 + a.p.yellowCard) - (b.p.redCard * 2 + b.p.yellowCard) || a.p.name.localeCompare(b.p.name, 'pt-BR');
    const usados = new Set<Cartao>();
    const pegar = (g: Grupo, n: number, fonte: Cartao[] = aptos) => {
      const r = fonte.filter(c => c.grupo === g && !usados.has(c)).sort(ord).slice(0, n);
      r.forEach(c => usados.add(c));
      return r;
    };
    const gol = pegar('GOL', 1), fix = pegar('FIX', 1), ala = pegar('ALA', 2), piv = pegar('PIV', 1);
    const mei = pegar('MEI', 3);
    // posição sem gente suficiente: completa as 7 vagas de linha com os melhores que sobraram,
    // cada um na fileira da SUA posição (um fixo a mais vai para a zaga, um pivô a mais para o ataque etc.)
    const faltam = 7 - (fix.length + ala.length + mei.length + piv.length);
    if (faltam > 0) {
      const extra = aptos.filter(c => c.grupo !== 'GOL' && !usados.has(c)).sort(ord).slice(0, faltam);
      extra.forEach(c => {
        usados.add(c);
        (c.grupo === 'FIX' ? fix : c.grupo === 'ALA' ? ala : c.grupo === 'PIV' ? piv : mei).push(c);
      });
    }
    mei.sort(ord);
    const volante = mei.length >= 2 ? mei[mei.length - 1] : undefined;
    const meias = volante ? mei.slice(0, -1) : mei;
    fix.forEach(c => (c.papel = 'Zagueiro')); ala.forEach(c => (c.papel = 'Lateral')); piv.forEach(c => (c.papel = 'Atacante'));
    meias.forEach(c => (c.papel = 'Meia')); if (volante) volante.papel = 'Volante (cabeça de área)';

    // reservas: 1 meia, 1 atacante e 1 livre; quem sobrar (incluindo suspensos) vem depois
    const resto = todos.filter(c => !usados.has(c) && c.grupo !== 'GOL').sort(ord);
    const restoGol = todos.filter(c => !usados.has(c) && c.grupo === 'GOL');
    const livres = (c: Cartao) => c.st !== 'suspenso';
    const meiaRes = resto.find(c => c.grupo === 'MEI' && livres(c));
    const atacRes = resto.find(c => c.grupo === 'PIV' && livres(c));
    const livreRes = resto.find(c => livres(c) && c !== meiaRes && c !== atacRes);
    if (meiaRes) meiaRes.rotulo = 'Meia reserva';
    if (atacRes) atacRes.rotulo = 'Atacante reserva';
    if (livreRes) livreRes.rotulo = 'Reserva livre';
    const marcados = [meiaRes, atacRes, livreRes].filter((c): c is Cartao => !!c);
    const reservas = [...marcados, ...resto.filter(c => !marcados.includes(c)), ...restoGol];

    const t = [...gol, ...fix, ...ala, ...meias, ...(volante ? [volante] : []), ...piv];
    return { t, reservas, gol, fix, ala, meias, volante, piv };
  });

  readonly reservas = computed(() => this.escalacao().reservas);

  /** Do ataque para a defesa: atacante / meias / laterais com o volante / zagueiro / goleiro. */
  readonly fileiras = computed(() => {
    const e = this.escalacao();
    const terceira = [e.ala[0], e.volante, ...e.ala.slice(1)].filter((c): c is Cartao => !!c);
    const filas = [e.piv, e.meias, terceira, e.fix, e.gol].filter(f => f.length);
    const tabela: Record<number, number[]> = { 5: [12, 32, 52, 72, 91], 4: [16, 40, 66, 90], 3: [20, 52, 88], 2: [25, 75], 1: [50] };
    const ys = tabela[filas.length] ?? [50];
    return filas.map((itens, i) => ({ itens, y: ys[i] }));
  });
}
