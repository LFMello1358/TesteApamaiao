import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, effect, ElementRef, HostListener, inject, Injector, signal, untracked,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { LINK_INSTAGRAM, LINK_YOUTUBE } from '../shared/links';
import { transmissaoAoVivo } from './estado';
import { ICONE_INSTAGRAM, ICONE_YOUTUBE } from './icones';
import { painelSinoAberto } from './comunicados-estado';
import { MascoteSeloComponent } from './mascote-selo.component';
import { SinoComponent } from './sino.component';
import { lerLocal, linkSecao, secoesDaSerie, Serie, urlAtual } from './navegacao';

type Menu = 'A' | 'B' | 'mais';

/** Topo fixo: marca, navegação do desktop (menus de categoria e "Mais") e pílula "Ao vivo". */
@Component({
  selector: 'app-topo',
  imports: [RouterLink, MascoteSeloComponent, SinoComponent],
  host: { '[class.sino-aberto]': 'sinoAberto()' },
  templateUrl: './topo.component.html',
  styleUrl: './topo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopoComponent {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  readonly linkInstagram = LINK_INSTAGRAM;
  readonly linkYoutube = LINK_YOUTUBE;
  readonly iInstagram = ICONE_INSTAGRAM;
  readonly iYoutube = ICONE_YOUTUBE;
  readonly aoVivo = transmissaoAoVivo;
  readonly sinoAberto = painelSinoAberto;

  readonly url = urlAtual();
  readonly local = computed(() => lerLocal(this.url()));
  readonly caminho = computed(() => this.url().split(/[?#]/)[0]);
  readonly aberto = signal<Menu | null>(null);

  readonly categorias = (['A', 'B'] as Serie[]).map(serie => ({
    serie,
    itens: secoesDaSerie(serie).map(s => ({ ...s, ...linkSecao(serie, s.id) })),
  }));

  constructor() {
    // trocou de página: fecha qualquer menu aberto
    effect(() => { this.url(); untracked(() => this.aberto.set(null)); });
  }

  alternar(menu: Menu, evento?: Event): void {
    evento?.stopPropagation();
    this.aberto.update(a => (a === menu ? null : menu));
  }

  /** Setas no botão abrem o menu e levam o foco ao primeiro (↓) ou último (↑) item. */
  teclaBotao(menu: Menu, e: KeyboardEvent): void {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    this.aberto.set(menu);
    afterNextRender(() => {
      const itens = this.itensDo(menu);
      (e.key === 'ArrowDown' ? itens[0] : itens[itens.length - 1])?.focus();
    }, { injector: this.injector });
  }

  /** Setas, Home e End dentro do menu; Esc fecha e devolve o foco ao botão. */
  teclaMenu(menu: Menu, e: KeyboardEvent): void {
    const itens = this.itensDo(menu);
    const i = itens.indexOf(document.activeElement as HTMLElement);
    let alvo: HTMLElement | undefined;
    if (e.key === 'ArrowDown') alvo = itens[(i + 1) % itens.length];
    else if (e.key === 'ArrowUp') alvo = itens[(i - 1 + itens.length) % itens.length];
    else if (e.key === 'Home') alvo = itens[0];
    else if (e.key === 'End') alvo = itens[itens.length - 1];
    else if (e.key === 'Escape') { e.preventDefault(); this.fecharEFocar(menu); return; }
    if (alvo) { e.preventDefault(); alvo.focus(); }
  }

  /** Esc com o foco no botão também fecha. */
  @HostListener('keydown.escape', ['$event'])
  aoEsc(e: Event): void {
    const menu = this.aberto();
    if (!menu) return;
    e.preventDefault();
    this.fecharEFocar(menu);
  }

  /** Foco saiu do grupo (Tab para fora): fecha. */
  saiuDoGrupo(e: FocusEvent): void {
    const grupo = e.currentTarget as HTMLElement;
    const destino = e.relatedTarget as Node | null;
    if (destino && !grupo.contains(destino)) this.aberto.set(null);
  }

  @HostListener('document:click', ['$event'])
  cliqueFora(e: MouseEvent): void {
    if (!this.aberto()) return;
    const grupo = this.el.nativeElement.querySelector('.nav-grupo.aberto');
    if (!grupo?.contains(e.target as Node)) this.aberto.set(null);
  }

  fechar(): void { this.aberto.set(null); }

  private fecharEFocar(menu: Menu): void {
    this.aberto.set(null);
    this.el.nativeElement.querySelector<HTMLElement>('#btn-menu-' + menu)?.focus();
  }

  private itensDo(menu: Menu): HTMLElement[] {
    return Array.from(this.el.nativeElement.querySelectorAll<HTMLElement>('#menu-' + menu + ' a, #menu-' + menu + ' button'));
  }
}
