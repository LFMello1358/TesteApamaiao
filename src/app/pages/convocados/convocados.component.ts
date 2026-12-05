import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { SubnavCategoriaComponent } from '../../shell/subnav-categoria.component';
import { CONVOCADOS_A_2027, CONVOCADOS_B_2027, Convocado } from '../../shared/data/convocados-2027';

type Categoria = 'A' | 'B';

/** Tira acentos e caixa para a busca ("andre" acha "André"). */
const normalizar = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/**
 * Convocados do APAMAIÃO 2027: lista oficial de aprovados de cada categoria
 * (110 jogadores de linha + 11 goleiros) e o comunicado da Diretoria.
 * /convocados-2027?cat=A|B abre direto na categoria.
 */
@Component({
  selector: 'app-convocados',
  imports: [SubnavCategoriaComponent],
  templateUrl: './convocados.component.html',
  styleUrl: './convocados.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConvocadosComponent {
  private readonly rota = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly listas: Record<Categoria, Convocado[]> = { A: CONVOCADOS_A_2027, B: CONVOCADOS_B_2027 };

  readonly categoria = toSignal(
    this.rota.queryParamMap.pipe(map(q => (q.get('cat') === 'A' ? 'A' : 'B') as Categoria)),
    { initialValue: 'B' as Categoria },
  );
  readonly busca = signal('');
  readonly pixCopiado = signal(false);

  readonly lista = computed(() => this.listas[this.categoria()]);
  readonly divulgada = computed(() => this.lista().length > 0);
  readonly totalLinha = computed(() => this.lista().filter(c => !c.goleiro).length);
  readonly totalGoleiros = computed(() => this.lista().filter(c => c.goleiro).length);

  private readonly filtrados = computed(() => {
    const termo = normalizar(this.busca().trim());
    if (!termo) return this.lista();
    return this.lista().filter(c =>
      normalizar(c.apelido).includes(termo) || normalizar(c.nome).includes(termo) || String(c.n) === termo);
  });
  readonly linha = computed(() => this.filtrados().filter(c => !c.goleiro));
  readonly goleiros = computed(() => this.filtrados().filter(c => c.goleiro));

  readonly chavePix = '42614602000189';

  trocar(cat: Categoria): void {
    this.busca.set('');
    this.router.navigate([], { queryParams: { cat }, replaceUrl: true });
  }

  /** Setas esquerda/direita nas abas A | B. */
  teclaAba(ev: KeyboardEvent): void {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) return;
    ev.preventDefault();
    const nova: Categoria = ev.key === 'Home' ? 'A' : ev.key === 'End' ? 'B' : this.categoria() === 'A' ? 'B' : 'A';
    this.trocar(nova);
    setTimeout(() => document.getElementById('cv-aba-' + nova)?.focus());
  }

  async copiarPix(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.chavePix);
      this.pixCopiado.set(true);
      setTimeout(() => this.pixCopiado.set(false), 2500);
    } catch { /* sem permissão de área de transferência: a chave continua visível para copiar à mão */ }
  }
}
