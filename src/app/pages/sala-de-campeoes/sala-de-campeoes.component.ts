import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ComponetsComponent } from '../../componentes/componets/componets.component';

interface Cartaz { rotulo: string; src: string; alt: string; }
interface Temporada { ano: number; destaque: boolean; cartazes: Cartaz[]; }

/** Sala de Campeões: um cartaz por categoria, da temporada mais recente para a mais antiga. */
@Component({
  selector: 'app-sala-de-campeoes',
  imports: [ComponetsComponent, MatIconModule],
  templateUrl: './sala-de-campeoes.component.html',
  styleUrl: './sala-de-campeoes.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalaDeCampeoesComponent {
  readonly temporadas: Temporada[] = [
    {
      ano: 2026,
      destaque: true,
      cartazes: [
        { rotulo: 'Categoria A · França', src: 'assets/img/campeao-2026-franca-a.jpg', alt: 'França, campeã da Categoria A do APAMAIÃO 2026' },
        { rotulo: 'Categoria B · Espanha', src: 'assets/img/campeao-2026-espanha-b.jpg', alt: 'Espanha, campeã da Categoria B do APAMAIÃO 2026' },
      ],
    },
    {
      ano: 2025,
      destaque: false,
      cartazes: [
        { rotulo: 'Categoria A', src: 'assets/img/JogosMataMataA.jpg', alt: 'Campeão de 2025 da Categoria A' },
        { rotulo: 'Categoria B', src: 'assets/img/JogosMataMataB.jpg', alt: 'Campeão de 2025 da Categoria B' },
      ],
    },
  ];

  readonly xingu = [
    { src: 'assets/img/xingu-campeao-a-b.jpg', alt: 'Xingu, campeão nas Categorias A (França) e B (Espanha) em 2026' },
    { src: 'assets/img/xingu-goleiro-menos-vazado.jpg', alt: 'Xingu, goleiro menos vazado da Categoria B em 2026, pela Espanha' },
  ];
}
