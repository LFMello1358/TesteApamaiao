import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PATROCINADORES, linkPatrocinador } from '../../shared/data/patrocinadores';

/** /patrocinadores: todos os patrocinadores oficiais (logos em cor natural, azulejo branco). */
@Component({
  selector: 'app-patrocinadores',
  templateUrl: './patrocinadores.component.html',
  styleUrl: './patrocinadores.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatrocinadoresComponent {
  readonly patrocinadores = [...PATROCINADORES].sort((a, b) => a.alt.localeCompare(b.alt, 'pt-BR'));
  readonly link = linkPatrocinador;
}
