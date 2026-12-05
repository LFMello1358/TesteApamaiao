import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { SubnavCategoriaComponent } from '../../../shell/subnav-categoria.component';
import { JogoCartaoComponent } from '../jogo-cartao.component';
import { ConfrontoCartaoComponent } from '../confronto-cartao.component';
import { ScoutTimeComponent } from '../../scout/scout-time.component';
import { Confronto, JogoCartao, Serie, dadosCategoria, hojeIso, rotaCategoria, rotaTime } from '../categoria.dados';

type Res = 'V' | 'E' | 'D';
const RES_EXTENSO: Record<Res, string> = { V: 'Vitória', E: 'Empate', D: 'Derrota' };

/**
 * Página de um time da categoria: /categoria-a/times/:time (slug = id do time).
 * Escudo grande, posição e pontos, campanha (geral e por turno), jogos, caminho no mata-mata,
 * elenco (gols e cartões do ELENCO oficial — nada de súmula) e artilheiros do time.
 */
@Component({
  selector: 'app-time',
  imports: [RouterLink, SubnavCategoriaComponent, JogoCartaoComponent, ConfrontoCartaoComponent, ScoutTimeComponent],
  templateUrl: './time.component.html',
  styleUrl: './time.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeComponent {
  private readonly rota = inject(ActivatedRoute);

  readonly serie: Serie = this.rota.snapshot.data['serie'] === 'B' ? 'B' : 'A';
  readonly d = dadosCategoria(this.serie);
  readonly base = rotaCategoria(this.serie);
  readonly resExtenso = RES_EXTENSO;
  readonly hoje = hojeIso();

  private readonly slug = toSignal(this.rota.paramMap.pipe(map(p => p.get('time') ?? '')), { initialValue: '' });

  readonly time = computed(() => this.d.times.find(t => t.slug === this.slug()) ?? null);
  readonly nome = computed(() => this.time()?.nome ?? '');

  readonly vizinhos = computed(() => {
    const i = this.d.times.findIndex(t => t.slug === this.slug());
    const n = this.d.times.length;
    return i < 0 ? null : { ant: this.d.times[(i - 1 + n) % n], prox: this.d.times[(i + 1) % n] };
  });

  readonly geral = computed(() => {
    const i = this.d.geral.findIndex(t => t.name === this.nome());
    return i < 0 ? null : { pos: i + 1, t: this.d.geral[i] };
  });
  readonly porTurno = computed(() => this.d.turnos.map((turno, k) => {
    const i = turno.findIndex(t => t.name === this.nome());
    return { rotulo: `${k + 1}º turno`, pos: i + 1, t: i >= 0 ? turno[i] : null };
  }));

  readonly jogos = computed<JogoCartao[]>(() => this.d.jogos.filter(j => j.mandante === this.nome() || j.visitante === this.nome()));
  readonly jogosPorTurno = computed(() => [1, 2, 3].map(t => ({ turno: t, jogos: this.jogos().filter(j => j.turno === t) })).filter(g => g.jogos.length));
  readonly jogosMata = computed(() => this.d.jogosMataMata.filter(j => j.mandante === this.nome() || j.visitante === this.nome()));
  readonly proximo = computed(() => [...this.jogos(), ...this.jogosMata()]
    .filter(j => j.golsM === null && !!j.data && j.data >= this.hoje)
    .sort((a, b) => a.data.localeCompare(b.data))[0] ?? null);
  readonly mandos = computed(() => {
    const j = this.jogos();
    return { casa: j.filter(x => x.mandante === this.nome()).length, fora: j.filter(x => x.visitante === this.nome()).length };
  });

  /** Últimos 5 resultados (mais recente por último). */
  readonly forma = computed(() => [...this.jogos(), ...this.jogosMata()]
    .filter(j => j.golsM !== null)
    .sort((a, b) => a.data.localeCompare(b.data))
    .slice(-5)
    .map(j => {
      const casa = j.mandante === this.nome();
      const gp = casa ? j.golsM! : j.golsV!, gc = casa ? j.golsV! : j.golsM!;
      const r: Res = gp > gc ? 'V' : gp < gc ? 'D' : 'E';
      return { r, adv: casa ? j.visitante : j.mandante, gp, gc, data: j.data };
    }));

  readonly confrontos = computed<Confronto[]>(() =>
    [...this.d.quartas, ...this.d.semifinais, this.d.final].filter(c => c.timeA?.name === this.nome() || c.timeB?.name === this.nome()));
  readonly noTerceiro = computed(() => this.d.terceiro.timeA?.name === this.nome() || this.d.terceiro.timeB?.name === this.nome());
  readonly resultadoMata = computed(() => {
    const n = this.nome();
    if (this.d.final.vencedor?.name === n) return 'Campeão';
    if (this.d.final.perdedor?.name === n) return 'Vice-campeão';
    if (this.d.terceiro.vencedor?.name === n) return '3º lugar';
    const g = this.geral();
    if (this.d.quartas[0].timeA && g && g.pos > 8) return 'Fora do mata-mata';
    return null;
  });

  readonly elenco = computed(() => this.d.elenco.find(e => e.name === this.nome())?.players ?? []);
  readonly goleiros = computed(() => this.elenco().filter(p => /goleiro/i.test(p.position)));
  readonly linha = computed(() => this.elenco().filter(p => !/goleiro/i.test(p.position)));
  readonly artilheiros = computed(() => this.d.artilharia
    .map((a, i) => ({ ...a, pos: i + 1 }))
    .filter(a => a.time === this.nome()));

  readonly uniformeM = computed(() => this.time()?.uniforme?.('mandante', 150) ?? '');
  readonly uniformeV = computed(() => this.time()?.uniforme?.('visitante', 150) ?? '');

  linkTime(nome: string): string[] { return rotaTime(this.serie, nome); }
  sinal(n: number): string { return n > 0 ? `+${n}` : `${n}`; }
}
