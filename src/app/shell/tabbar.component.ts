import {
  ChangeDetectionStrategy, Component, computed, DestroyRef, effect, ElementRef, inject, untracked, viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { LINK_INSTAGRAM, LINK_YOUTUBE } from '../shared/links';
import { ATUALIZADO_EM } from './atualizacao';
import { painelMaisAberto, transmissaoAoVivo } from './estado';
import { ICONE_INSTAGRAM, ICONE_YOUTUBE } from './icones';
import { lerLocal, urlAtual } from './navegacao';

/**
 * Barra de baixo do celular (Início · Categoria A · Categoria B · Regulamento · Mais)
 * e a folha "Mais" (diálogo: prende o Tab, Esc fecha, o resto da página fica inert pelo app.component).
 */
@Component({
  selector: 'app-tabbar',
  imports: [RouterLink],
  templateUrl: './tabbar.component.html',
  styleUrl: './tabbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabbarComponent {
  readonly atualizado = ATUALIZADO_EM;
  readonly linkInstagram = LINK_INSTAGRAM;
  readonly linkYoutube = LINK_YOUTUBE;
  readonly iInstagram = ICONE_INSTAGRAM;
  readonly iYoutube = ICONE_YOUTUBE;
  readonly aoVivo = transmissaoAoVivo;
  readonly aberto = painelMaisAberto;

  readonly url = urlAtual();
  readonly local = computed(() => lerLocal(this.url()));
  readonly caminho = computed(() => this.url().split(/[?#]/)[0]);
  /** A aba "Mais" acende nas páginas que só existem dentro dela. */
  readonly maisAtivo = computed(() => /^\/(noticias|patrocinadores|comunicados|campeoes)/.test(this.caminho()));

  private readonly folha = viewChild<ElementRef<HTMLElement>>('folha');
  private readonly botaoMais = viewChild<ElementRef<HTMLButtonElement>>('botaoMais');

  constructor() {
    // trocou de página: fecha a folha
    effect(() => { this.url(); untracked(() => this.fechar(false)); });

    // folha aberta: trava a rolagem do fundo e leva o foco para o primeiro item
    effect(() => {
      const el = this.folha()?.nativeElement;
      if (!this.aberto() || !el) return;
      document.body.style.overflow = 'hidden';
      setTimeout(() => this.focaveis()[0]?.focus());
    });

    // virou desktop com a folha aberta: fecha (no desktop o "Mais" é o menu do topo)
    const mq = window.matchMedia('(min-width: 900px)');
    const aoMudar = (e: MediaQueryListEvent) => { if (e.matches) this.fechar(false); };
    mq.addEventListener('change', aoMudar);
    inject(DestroyRef).onDestroy(() => mq.removeEventListener('change', aoMudar));
  }

  alternar(): void {
    if (this.aberto()) this.fechar();
    else this.aberto.set(true);
  }

  fechar(devolverFoco = true): void {
    if (!this.aberto()) return;
    this.aberto.set(false);
    document.body.style.overflow = '';
    if (devolverFoco) setTimeout(() => this.botaoMais()?.nativeElement.focus());
  }

  /** Esc fecha; Tab e Shift+Tab ficam presos dentro da folha. */
  teclaFolha(e: KeyboardEvent): void {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); this.fechar(); return; }
    if (e.key !== 'Tab') return;
    const itens = this.focaveis();
    if (!itens.length) return;
    const primeiro = itens[0], ultimo = itens[itens.length - 1];
    if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
  }

  private focaveis(): HTMLElement[] {
    const el = this.folha()?.nativeElement;
    return el ? Array.from(el.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')) : [];
  }
}
