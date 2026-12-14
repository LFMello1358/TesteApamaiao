import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { Jogador } from '../../../shared/models/campeonato.model';
import { situacaoJogador } from '../../../shared/campeonato/situacao';

type Grupo = 'GOL' | 'FIX' | 'MEI' | 'ALA' | 'PIV';
type Papel = 'Atacante' | 'Meia' | 'Volante' | 'Lateral' | 'Zagueiro';
const NOME_GRUPO: Record<Grupo, string> = { GOL: 'Goleiro', FIX: 'Zagueiro', MEI: 'Meia', ALA: 'Lateral', PIV: 'Atacante' };
const PAPEL_GRUPO: Record<Papel, Grupo> = { Atacante: 'PIV', Meia: 'MEI', Volante: 'MEI', Lateral: 'ALA', Zagueiro: 'FIX' };

/** Formações com 7 de linha (mais o goleiro). `linhas` vai do ataque para a defesa. */
interface Formacao { id: string; nome: string; linhas: Papel[][]; }
export const FORMACOES: Formacao[] = [
  { id: '1-2-3-1', nome: '1-2-3-1', linhas: [['Atacante'], ['Meia', 'Meia'], ['Lateral', 'Volante', 'Lateral'], ['Zagueiro']] },
  { id: '2-3-2', nome: '2-3-2', linhas: [['Atacante', 'Atacante'], ['Meia', 'Volante', 'Meia'], ['Zagueiro', 'Zagueiro']] },
  { id: '3-3-1', nome: '3-3-1', linhas: [['Atacante'], ['Meia', 'Volante', 'Meia'], ['Lateral', 'Zagueiro', 'Lateral']] },
  { id: '3-2-2', nome: '3-2-2', linhas: [['Atacante', 'Atacante'], ['Meia', 'Meia'], ['Lateral', 'Zagueiro', 'Lateral']] },
  { id: '2-2-3', nome: '2-2-3', linhas: [['Atacante', 'Atacante', 'Atacante'], ['Meia', 'Meia'], ['Zagueiro', 'Zagueiro']] },
];

/** Posição escrita no elenco -> grupo do campo (o que não for reconhecido cai no meio). */
function grupoDe(posicao: string): Grupo {
  if (/gole/i.test(posicao)) return 'GOL';
  if (/fix|zague/i.test(posicao)) return 'FIX';
  if (/piv|atac/i.test(posicao)) return 'PIV';
  if (/ala|later/i.test(posicao)) return 'ALA';
  return 'MEI';
}

/** Nome da função como o campeonato usa (Fixo -> Zagueiro, Ala -> Lateral, Meio -> Meia, Pivô -> Atacante). */
export function funcaoDe(posicao: string): string { return NOME_GRUPO[grupoDe(posicao)]; }

type Situacao = 'suspenso' | 'pendurado' | 'disponivel';
interface Cartao { p: Jogador; nome: string; grupo: Grupo; pos: string; st: Situacao; }
interface Casa { i: number; papel: string; c: Cartao | null; }

const ord = (a: Cartao, b: Cartao) =>
  b.p.goals - a.p.goals || (a.p.redCard * 2 + a.p.yellowCard) - (b.p.redCard * 2 + b.p.yellowCard) || a.p.name.localeCompare(b.p.name, 'pt-BR');

/**
 * Elenco em campo (camisas): time-base montado pela formação e as reservas ao lado (abaixo no celular).
 * Regulamento, cap. 2: um goleiro e dez de linha, sendo 7 jogadores e 3 reservas.
 * O técnico simula: troca a formação e toca em dois jogadores para trocá-los de lugar (titular x reserva incluso).
 * O suspenso continua na sua posição (marcado com ▲): só sai se o usuário trocar. Goleiro só no gol.
 * A simulação não é salva: é só para brincar com tática.
 * O elenco oficial não guarda jogos por atleta: o time-base inicial usa posição e gols.
 * Posições da lista: 0 = goleiro, 1..7 = vagas da formação (ataque -> defesa), 8.. = reservas.
 */
@Component({
  selector: 'app-elenco-campo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ec">
      <div class="ec-campo">
        <div class="formacoes" role="group" aria-label="Formação do time">
          @for (f of formacoes; track f.id) {
            <button type="button" [class.on]="formacao().id === f.id" [attr.aria-pressed]="formacao().id === f.id" (click)="mudarFormacao(f.id)">{{ f.nome }}</button>
          }
        </div>

        <figure class="campo-fig">
          <div class="campo" role="group" aria-label="Time em campo">
            <svg class="linhas" viewBox="0 0 100 128" preserveAspectRatio="none" aria-hidden="true">
              <rect x="3" y="3" width="94" height="122" /><path d="M3 64H97" /><circle cx="50" cy="64" r="11" />
              <rect x="26" y="3" width="48" height="16" /><rect x="38" y="3" width="24" height="7" />
              <rect x="26" y="109" width="48" height="16" /><rect x="38" y="118" width="24" height="7" />
            </svg>
            @for (f of fileiras(); track $index) {
              <ul class="fila" [style.top.%]="f.y">
                @for (k of f.itens; track k.i) {
                  <li>
                    <button type="button" class="cm" [class.sel]="sel() === k.i" [class.vago]="!k.c" [class.susp]="k.c?.st === 'suspenso'" [class.pend]="k.c?.st === 'pendurado'" [class.gk]="k.i === 0"
                      [attr.aria-pressed]="sel() === k.i" (click)="tocar(k.i)">
                      @if (k.c) {
                        <svg class="camisa" viewBox="0 0 64 64" aria-hidden="true">
                          <path d="M20 6 8 14l6 14 6-4v34h24V24l6 4 6-14-12-8c-2 5-7 8-12 8s-10-3-12-8z" class="corpo" />
                          <path d="M26 6c2 4 6 6 6 6s4-2 6-6" class="gola" />
                          @if (k.c.p.numero != null) { <text x="32" y="43" text-anchor="middle" class="num">{{ k.c.p.numero }}</text> }
                        </svg>
                        <span class="rot">
                          <span class="nome">{{ k.c.nome }}</span>
                          <span class="func">{{ k.papel }}<span class="sr-only">@if (k.c.st === 'suspenso') {, suspenso} @else if (k.c.st === 'pendurado') {, pendurado}@if (sel() === k.i) {, selecionado}</span></span>
                        </span>
                        @if (k.c.st !== 'disponivel') { <span class="tag" aria-hidden="true">{{ k.c.st === 'suspenso' ? '▲' : '●' }}</span> }
                      } @else {
                        <span class="vazio-camisa" aria-hidden="true">+</span>
                        <span class="rot"><span class="func">{{ k.papel }}<span class="sr-only">, vaga livre</span></span></span>
                      }
                    </button>
                  </li>
                }
              </ul>
            }
          </div>
        </figure>

      </div>

      <aside class="banco" aria-labelledby="ec-banco">
        <h3 id="ec-banco">Reservas <span>({{ banco().length }})</span></h3>
        @if (banco().length) {
          <ul>
            @for (k of banco(); track k.i) {
              <li>
                <button type="button" class="res" [class.sel]="sel() === k.i" [class.susp]="k.c?.st === 'suspenso'" [class.pend]="k.c?.st === 'pendurado'" [class.gk]="k.c?.grupo === 'GOL'"
                  [attr.aria-pressed]="sel() === k.i" (click)="tocar(k.i)">
                  @if (k.c) {
                    <svg class="camisa" viewBox="0 0 64 64" aria-hidden="true">
                      <path d="M20 6 8 14l6 14 6-4v34h24V24l6 4 6-14-12-8c-2 5-7 8-12 8s-10-3-12-8z" class="corpo" />
                      <path d="M26 6c2 4 6 6 6 6s4-2 6-6" class="gola" />
                      @if (k.c.p.numero != null) { <text x="32" y="43" text-anchor="middle" class="num">{{ k.c.p.numero }}</text> }
                    </svg>
                    <span class="res-txt">
                      <b>{{ k.c.nome }}</b>
                      <small>{{ k.c.pos }}@if (k.c.st === 'suspenso') { · <em class="susp"><span aria-hidden="true">▲</span> Suspenso</em> } @else if (k.c.st === 'pendurado') { · <em class="pend"><span aria-hidden="true">●</span> Pendurado</em> }</small>
                    </span>
                  }
                </button>
              </li>
            }
          </ul>
        } @else {
          <p class="vazio-res">Todo o elenco está em campo.</p>
        }
      </aside>

      <div class="acoes">
        <p class="aviso" role="status" aria-live="polite">{{ aviso() || 'Toque em um jogador e depois em outro para trocá-los de lugar, inclusive com as reservas. Quem está suspenso aparece com ▲ e sai só se você trocar.' }}</p>
        <button type="button" class="reset" (click)="voltar()">Voltar ao time-base</button>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; min-width: 0; }
    .ec { display: grid; gap: 14px; align-items: start; min-width: 0; grid-template-areas: 'campo' 'banco' 'acoes'; }
    .ec-campo { grid-area: campo; } .banco { grid-area: banco; } .acoes { grid-area: acoes; display: grid; gap: 10px; }
    @media (min-width: 640px) { .ec { grid-template-columns: minmax(0, 1fr) 210px; grid-template-areas: 'campo banco' 'acoes banco'; } }
    .ec-campo { display: grid; gap: 10px; min-width: 0; }
    button { font: inherit; color: inherit; }

    .formacoes { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; scroll-snap-type: x proximity; -webkit-overflow-scrolling: touch; }
    .formacoes button { flex: none; scroll-snap-align: start; min-width: 64px; min-height: 44px; padding: 0 16px; border-radius: 999px; cursor: pointer; background: var(--card); border: var(--borda); font: 800 16px var(--fonte); }
    .formacoes button.on { background: var(--ouro); color: var(--fundo); border-color: var(--ouro); }

    .campo-fig { margin: 0; min-width: 0; }
    .campo {
      position: relative; width: 100%; max-width: 440px; aspect-ratio: 100 / 145; margin: 0 auto; border-radius: 18px; overflow: hidden;
      background: repeating-linear-gradient(0deg, #1b6b3a 0 12.5%, #1f7a42 12.5% 25%); border: 2px solid #0c3d20;
    }
    @media (min-width: 640px) { .campo { aspect-ratio: 100 / 132; } }
    .linhas { position: absolute; inset: 0; width: 100%; height: 100%; }
    .linhas * { fill: none; stroke: rgba(255, 255, 255, .55); stroke-width: .6; }
    .fila { position: absolute; left: 0; right: 0; margin: 0; padding: 0; list-style: none; display: flex; justify-content: space-evenly; align-items: center; transform: translateY(-50%); }
    .fila li { width: 27%; min-width: 0; display: flex; justify-content: center; }
    .cm { position: relative; display: grid; justify-items: center; gap: 2px; width: 100%; min-height: 44px; padding: 4px 0 2px; background: none; border: 0; border-radius: 14px; cursor: pointer; touch-action: manipulation; }
    .cm .camisa { width: min(46px, 100%); height: auto; }
    .rot { display: grid; justify-items: center; max-width: 100%; padding: 2px 7px 3px; border-radius: 10px; background: rgba(7, 13, 28, .88); }
    .nome { max-width: 100%; color: #fff; font: 700 12px/1.25 var(--fonte); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .func { color: var(--ouro); font: 700 12px/1.2 var(--fonte); white-space: nowrap; }
    .tag { position: absolute; top: 0; right: 4%; display: grid; place-items: center; min-width: 20px; height: 20px; padding: 0 4px; border-radius: 999px; font: 800 12px/1 var(--fonte); }
    .susp .tag { background: var(--vermelho); color: #fff; }
    .pend .tag { background: var(--ouro); color: var(--fundo); }
    .vago { opacity: .8; }
    .vazio-camisa { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; border: 2px dashed rgba(255, 255, 255, .7); color: #fff; font: 800 22px var(--fonte); }
    .cm.sel, .res.sel { outline: 3px solid var(--ouro); outline-offset: 1px; background: rgba(255, 255, 255, .12); }
    .res.sel { background: color-mix(in srgb, var(--ouro) 14%, transparent); }

    .camisa { filter: drop-shadow(0 3px 4px rgba(0, 0, 0, .35)); }
    .camisa .corpo { fill: var(--c1, #c8102e); stroke: #0a0f20; stroke-width: 2; stroke-linejoin: round; }
    .camisa .gola { fill: none; stroke: var(--c2, #fff); stroke-width: 3; }
    .camisa .num { font: 800 21px var(--fonte); fill: #fff; stroke: #0a0f20; stroke-width: 3.2px; paint-order: stroke; stroke-linejoin: round; }
    .gk .camisa .corpo { fill: #3e8fd1; }
    .gk .camisa .gola { stroke: #bfe3ff; }
    .susp .camisa .corpo { fill: color-mix(in srgb, var(--c1, #c8102e) 40%, #555); }

    .aviso { text-wrap: pretty; margin: 0; min-height: 40px; color: var(--texto-2); font-size: 14px; line-height: 1.4; }
    .reset { justify-self: start; min-height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer; background: none; border: 1px solid color-mix(in srgb, var(--ouro) 50%, transparent); color: var(--ouro); font-weight: 700; }

    .banco { display: grid; gap: 8px; align-content: start; min-width: 0; }
    .banco h3 { margin: 0; font-size: 16px; text-transform: uppercase; color: var(--texto-2); }
    .banco h3 span { font-weight: 400; }
    .banco ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; }
    @media (max-width: 639px) { .banco ul { grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); } }
    .res { display: grid; grid-template-columns: 44px 1fr; gap: 10px; align-items: center; width: 100%; min-height: 56px; padding: 6px 8px; text-align: left; cursor: pointer; border-radius: var(--r1); border: var(--borda); background: color-mix(in srgb, var(--card) 70%, transparent); touch-action: manipulation; }
    .res.susp { border-color: color-mix(in srgb, var(--vermelho) 60%, var(--linha)); background: color-mix(in srgb, var(--vermelho) 12%, transparent); }
    .res.pend { border-color: color-mix(in srgb, var(--ouro) 55%, var(--linha)); }
    .res .camisa { width: 44px; height: 44px; }
    .res-txt { display: grid; min-width: 0; }
    .res-txt b { font: 700 15px/1.2 var(--fonte-titulo); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .res-txt small { color: var(--texto-2); font-size: 13px; }
    .res-txt em { font-style: normal; font-weight: 700; }
    .res-txt em.susp { color: color-mix(in srgb, var(--vermelho) 45%, #fff); }
    .res-txt em.pend { color: var(--ouro); }
    .vazio-res { margin: 0; color: var(--texto-2); font-size: 14px; }
  `],
})
export class ElencoCampoComponent {
  readonly jogadores = input.required<Jogador[]>();
  readonly formacoes = FORMACOES;

  readonly formacaoId = signal(FORMACOES[0].id);
  readonly formacao = computed(() => FORMACOES.find(f => f.id === this.formacaoId()) ?? FORMACOES[0]);
  /** Simulação do técnico (ligada ao elenco em que foi feita; trocou de time, volta ao time-base). */
  private readonly manual = signal<{ fonte: Jogador[]; lista: (string | null)[] } | null>(null);
  readonly sel = signal<number | null>(null);
  readonly aviso = signal('');

  private readonly cartoes = computed<Cartao[]>(() =>
    this.jogadores().map(p => {
      const grupo = grupoDe(p.position);
      const partes = p.name.trim().split(/\s+/);
      const nome = partes.length > 1 ? `${partes[0]} ${partes[1][0]}.` : partes[0];
      return { p, nome, grupo, pos: NOME_GRUPO[grupo], st: situacaoJogador(p) };
    }));
  private readonly porNome = computed(() => new Map(this.cartoes().map(c => [c.p.name, c])));

  /** Monta [goleiro, 7 vagas, reservas...]. `preferidos` mantém quem já estava em campo ao trocar de formação. */
  private montar(f: Formacao, preferidos: string[]): (string | null)[] {
    const todos = this.cartoes(), m = this.porNome();
    const pref = preferidos.map(n => m.get(n)).filter((c): c is Cartao => !!c);
    const fila = [...pref, ...todos.filter(c => !pref.includes(c)).sort(ord)];
    const usados = new Set<Cartao>();
    const gol = fila.find(c => c.grupo === 'GOL') ?? null;
    if (gol) usados.add(gol);
    const slots = f.linhas.flat();
    const escolha: (Cartao | null)[] = slots.map(() => null);
    // Primeiro quem já estava em campo (troca de formação), depois o resto do elenco.
    // Em cada grupo: vaga da mesma posição primeiro; vaga que sobrar recebe o melhor que sobrou.
    const outros = todos.filter(c => !pref.includes(c)).sort(ord);
    for (const grupo of pref.length ? [pref, outros] : [outros]) {
      slots.forEach((papel, i) => {
        if (escolha[i]) return;
        const c = grupo.find(x => !usados.has(x) && x.grupo === PAPEL_GRUPO[papel]);
        if (c) { usados.add(c); escolha[i] = c; }
      });
      slots.forEach((_, i) => {
        if (escolha[i]) return;
        const c = grupo.find(x => !usados.has(x) && x.grupo !== 'GOL');
        if (c) { usados.add(c); escolha[i] = c; }
      });
    }
    const resto = todos.filter(c => !usados.has(c));
    const livres = [...resto].sort(ord);
    const ini = [livres.find(c => c.grupo === 'MEI'), livres.find(c => c.grupo === 'PIV')].filter((c): c is Cartao => !!c);
    const reservas = [...ini, ...livres.filter(c => !ini.includes(c))];
    return [gol?.p.name ?? null, ...escolha.map(c => c?.p.name ?? null), ...reservas.map(c => c.p.name)];
  }

  private readonly lista = computed(() => {
    const mn = this.manual();
    return mn && mn.fonte === this.jogadores() ? mn.lista : this.montar(this.formacao(), []);
  });

  private cartao(n: string | null | undefined): Cartao | null { return n ? this.porNome().get(n) ?? null : null; }

  readonly fileiras = computed(() => {
    const l = this.lista();
    let idx = 1;
    const filas: { itens: (Casa & { papel: string })[] }[] = this.formacao().linhas.map(papeis => ({
      itens: papeis.map(papel => { const i = idx++; return { i, papel, c: this.cartao(l[i]) }; }),
    }));
    filas.push({ itens: [{ i: 0, papel: 'Goleiro', c: this.cartao(l[0]) }] });
    const ys = filas.length === 5 ? [11, 31, 51, 71, 90] : [14, 40, 66, 90];
    return filas.map((f, n) => ({ itens: f.itens, y: ys[n] }));
  });

  readonly banco = computed(() => this.lista().slice(8).map((n, k) => ({ i: 8 + k, c: this.cartao(n) })).filter(x => !!x.c));

  mudarFormacao(id: string): void {
    const f = FORMACOES.find(x => x.id === id);
    if (!f || f.id === this.formacaoId()) return;
    const emCampo = this.lista().slice(0, 8).filter((n): n is string => !!n);
    this.formacaoId.set(f.id);
    this.manual.set({ fonte: this.jogadores(), lista: this.montar(f, emCampo) });
    this.sel.set(null);
    this.aviso.set(`Formação ${f.nome}. Quem estava em campo foi mantido, cada um na vaga mais parecida com a sua posição.`);
  }

  voltar(): void {
    this.formacaoId.set(FORMACOES[0].id);
    this.manual.set(null);
    this.sel.set(null);
    this.aviso.set('Time-base de volta (posição e gols).');
  }

  /** Regras da simulação: gol só com goleiro e goleiro só no gol. */
  private recusa(destino: number, c: Cartao | null): string {
    if (!c) return '';
    if (destino === 0 && c.grupo !== 'GOL') return `${c.nome} não é goleiro e não pode ir para o gol.`;
    if (destino >= 1 && destino <= 7 && c.grupo === 'GOL') return 'Goleiro joga só no gol.';
    return '';
  }

  tocar(i: number): void {
    const l = this.lista(), s = this.sel();
    if (s === null) {
      const c = this.cartao(l[i]);
      if (!c) { this.aviso.set('Vaga livre: toque primeiro em um jogador.'); return; }
      this.sel.set(i);
      this.aviso.set(`${c.nome} selecionado. Toque em outro jogador ou vaga para trocar.`);
      return;
    }
    if (s === i) { this.sel.set(null); this.aviso.set(''); return; }
    const a = this.cartao(l[s]), b = this.cartao(l[i]);
    const erro = this.recusa(i, a) || this.recusa(s, b);
    if (erro) { this.aviso.set(erro); return; }
    const novo = [...l];
    [novo[s], novo[i]] = [novo[i], novo[s]];
    this.manual.set({ fonte: this.jogadores(), lista: novo });
    this.sel.set(null);
    this.aviso.set(`${a?.nome ?? 'Vaga'} e ${b?.nome ?? 'vaga'} trocaram de lugar.`);
  }
}
