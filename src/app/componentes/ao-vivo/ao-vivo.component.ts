import {
  ChangeDetectionStrategy, Component, computed, effect, ElementRef, HostListener, OnDestroy, OnInit, signal, untracked, viewChild,
} from '@angular/core';
import { Transmissao, transmissaoAgora } from '../../shared/data/transmissoes';
import { avisoInscricaoAberto } from '../../shared/pop-ups';
import { transmissaoAoVivo } from '../../shell/estado';

/**
 * Pop-up "Ao vivo": na hora dos jogos (ver shared/data/transmissoes.ts) abre uma vez por visita
 * com os confrontos e o link da transmissão do dia. Depois de fechado, a pílula vermelha do topo
 * (e o item do painel "Mais" no celular) levam de volta à transmissão.
 * É secundário ao aviso da pré-inscrição: se o aviso estiver aberto, espera ele ser fechado.
 * Para testar fora do horário: abra qualquer página com ?aovivo=AAAA-MM-DD (data de uma transmissão).
 * Montado uma vez só, no app.component.
 */
@Component({
  selector: 'app-ao-vivo',
  templateUrl: './ao-vivo.component.html',
  styleUrl: './ao-vivo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AoVivoComponent implements OnInit, OnDestroy {
  /** Escrito também em shell/estado.ts para a pílula do topo. */
  readonly transmissao = transmissaoAoVivo;
  readonly aberto = signal(false);
  /** O modal só aparece quando o aviso da pré-inscrição não está na tela. */
  readonly visivel = computed(() => this.aberto() && !avisoInscricaoAberto());
  private readonly dialogo = viewChild<ElementRef<HTMLElement>>('dialogo');
  private focoAntes: HTMLElement | null = null;
  private timer?: ReturnType<typeof setInterval>;
  private inicio?: ReturnType<typeof setTimeout>;

  constructor() {
    // quando o modal aparece: trava a rolagem e leva o foco para dentro dele
    effect(() => {
      const el = this.dialogo()?.nativeElement;
      if (!this.visivel() || !el) return;
      untracked(() => {
        document.body.style.overflow = 'hidden';
        this.focoAntes = document.activeElement as HTMLElement | null;
        setTimeout(() => el.querySelector<HTMLElement>('.cta')?.focus());
      });
    });
  }

  ngOnInit(): void {
    // espera um instante para o aviso da pré-inscrição (Home) abrir primeiro
    this.inicio = setTimeout(() => this.verificar(), 600);
    // confere de minuto em minuto: quem já está no site vê o pop-up quando o jogo começa
    this.timer = setInterval(() => this.verificar(), 60_000);
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
    clearTimeout(this.inicio);
    if (this.aberto()) document.body.style.overflow = '';
  }

  private verificar(): void {
    const teste = new URLSearchParams(location.search).get('aovivo');
    const agora = teste ? new Date(`${teste}T21:00:00`) : new Date();
    const t = transmissaoAgora(agora);
    const mudou = t?.videoId !== this.transmissao()?.videoId;
    this.transmissao.set(t);
    if (!t) { if (this.aberto()) this.fechar(); return; }
    if (mudou && !this.jaFechou(t)) this.abrir();
  }

  link(t: Transmissao): string {
    return `https://www.youtube.com/watch?v=${t.videoId}`;
  }

  abrir(): void {
    this.aberto.set(true);
  }

  @HostListener('document:keydown.escape', ['$event'])
  aoEsc(e: Event): void {
    if (!e.defaultPrevented) this.fechar();
  }

  /** Tab e Shift+Tab ficam dentro do modal. */
  prenderFoco(e: KeyboardEvent): void {
    if (e.key !== 'Tab') return;
    const itens = Array.from(this.dialogo()?.nativeElement.querySelectorAll<HTMLElement>('a[href], button') ?? []);
    if (!itens.length) return;
    const primeiro = itens[0], ultimo = itens[itens.length - 1];
    if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
  }

  fechar(): void {
    if (!this.visivel()) return;
    this.aberto.set(false);
    document.body.style.overflow = '';
    const t = this.transmissao();
    try { if (t) sessionStorage.setItem('ao-vivo-fechado-' + t.data, '1'); } catch { /* sem storage */ }
    const voltar = this.focoAntes;
    this.focoAntes = null;
    if (voltar && document.contains(voltar)) voltar.focus();
  }

  private jaFechou(t: Transmissao): boolean {
    try { return sessionStorage.getItem('ao-vivo-fechado-' + t.data) === '1'; } catch { return false; }
  }
}
