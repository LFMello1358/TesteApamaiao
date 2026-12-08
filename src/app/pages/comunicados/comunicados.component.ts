import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import {
  CATEGORIAS_COMUNICADO, CategoriaComunicado, COMUNICADOS_2027, comunicadoPorId, quandoBR, rotuloCategoria,
} from '../../shared/data/comunicados-2027';
import { comunicadosLidos, marcarLido, marcarTodosLidos, naoLidos } from '../../shell/comunicados-estado';

/** /comunicados (histórico com filtro por categoria) e /comunicados/:id (comunicado completo). */
@Component({
  selector: 'app-comunicados',
  imports: [RouterLink],
  templateUrl: './comunicados.component.html',
  styleUrl: './comunicados.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComunicadosComponent {
  private readonly rota = inject(ActivatedRoute);
  private readonly id = toSignal(this.rota.paramMap.pipe(map(p => p.get('id'))), { initialValue: this.rota.snapshot.paramMap.get('id') });

  readonly categorias = CATEGORIAS_COMUNICADO.filter(c => COMUNICADOS_2027.some(x => x.categoria === c.id));
  readonly filtro = signal<CategoriaComunicado | null>(null);
  readonly lidos = comunicadosLidos;
  readonly naoLidos = naoLidos;
  readonly rotulo = rotuloCategoria;
  readonly quando = quandoBR;

  readonly aberto = computed(() => comunicadoPorId(this.id()));
  readonly pedido = computed(() => this.id() !== null);
  readonly lista = computed(() => COMUNICADOS_2027.filter(c => !this.filtro() || c.categoria === this.filtro()));

  constructor() {
    // abrir o comunicado completo conta como lido
    queueMicrotask(() => { const c = this.aberto(); if (c) marcarLido(c.id); });
  }

  filtrar(c: CategoriaComunicado | null): void { this.filtro.set(c); }
  marcarTodos(): void { marcarTodosLidos(); }
  ler(id: string): void { marcarLido(id); }
}
