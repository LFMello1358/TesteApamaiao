import { ChangeDetectionStrategy, Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FESTA_2026 } from '../../shared/links';
import { avisoInscricaoAberto } from '../../shared/pop-ups';

const CHAVE_FECHADO = 'aviso-festa-2026-fechado';

/**
 * Convite da festa de encerramento do APAMAIÃO 2026: modal ao entrar no Home (uma vez por visita),
 * faixa para reabrir depois e some sozinho após o dia da festa. Usa o mesmo sinal dos outros avisos,
 * então o pop-up "Ao vivo" espera.
 */
@Component({
  selector: 'app-aviso-festa',
  imports: [MatIconModule],
  templateUrl: './aviso-festa.component.html',
  styleUrls: ['../aviso-inscricao/aviso-inscricao.component.scss', './aviso-festa.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class AvisoFestaComponent implements OnInit, OnDestroy {
  readonly ativo = new Date() <= FESTA_2026;
  readonly aberto = signal(false);

  ngOnInit(): void {
    if (!this.ativo) return;
    let jaFechou = false;
    try { jaFechou = sessionStorage.getItem(CHAVE_FECHADO) === '1'; } catch { /* sem storage */ }
    if (!jaFechou) this.abrir();
  }

  ngOnDestroy(): void {
    avisoInscricaoAberto.set(false);
    document.body.style.overflow = '';
  }

  abrir(): void {
    this.aberto.set(true);
    avisoInscricaoAberto.set(true);
    document.body.style.overflow = 'hidden';
  }

  @HostListener('document:keydown.escape', ['$event'])
  aoEsc(e: Event): void {
    if (!this.aberto()) return;
    e.preventDefault();
    this.fechar();
  }

  fechar(): void {
    if (!this.aberto()) return;
    this.aberto.set(false);
    avisoInscricaoAberto.set(false);
    document.body.style.overflow = '';
    try { sessionStorage.setItem(CHAVE_FECHADO, '1'); } catch { /* sem storage */ }
  }
}
