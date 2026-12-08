import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { CarregandoComponent } from './shell/carregando.component';
import { AoVivoComponent } from './componentes/ao-vivo/ao-vivo.component';
import { aplicarMovimento, painelMaisAberto } from './shell/estado';
import { ligarMovimento } from './shell/movimento';
import { tituloDaRota } from './shell/navegacao';
import { RodapeComponent } from './shell/rodape.component';
import { TabbarComponent } from './shell/tabbar.component';
import { TopoComponent } from './shell/topo.component';

/**
 * Casca do site: "Pular para o conteúdo", topo fixo, <main id="conteudo"> com a página, rodapé,
 * barra de baixo do celular e o pop-up "Ao vivo" (montado uma vez só aqui).
 * A cada troca de página: título da aba, volta ao topo e foco no <h1> da página (não no primeiro carregamento).
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TopoComponent, RodapeComponent, TabbarComponent, AoVivoComponent, CarregandoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  title = 'Apamaiao';
  readonly maisAberto = painelMaisAberto;
  /** tela do mascote enquanto a página nova carrega (só se demorar mais de 180 ms) */
  readonly carregando = signal(false);
  private esperaCarregar?: ReturnType<typeof setTimeout>;

  private readonly router = inject(Router);
  private readonly titulo = inject(Title);
  private caminhoAnterior: string | null = null;

  constructor() {
    aplicarMovimento();
    // blocos entram ao chegar na tela, em todas as páginas
    afterNextRender(() => { const main = document.getElementById('conteudo'); if (main) ligarMovimento(main); });
    const sub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => this.aoNavegar(e.urlAfterRedirects));
    const subCarga = this.router.events.subscribe(e => {
      if (e instanceof NavigationStart) {
        clearTimeout(this.esperaCarregar);
        this.esperaCarregar = setTimeout(() => this.carregando.set(true), 180);
      } else if (e instanceof NavigationEnd || e instanceof NavigationCancel || e instanceof NavigationError) {
        clearTimeout(this.esperaCarregar);
        this.carregando.set(false);
      }
    });
    inject(DestroyRef).onDestroy(() => { sub.unsubscribe(); subCarga.unsubscribe(); });
  }

  private aoNavegar(url: string): void {
    // rota com `title` próprio (app.routes.ts) manda; senão, o título vem do mapa do shell
    if (!this.temTituloNaRota(this.router.routerState.snapshot.root)) this.titulo.setTitle(tituloDaRota(url));

    const caminho = url.split(/[?#]/)[0];
    const primeiraVez = this.caminhoAnterior === null;
    const mudouDePagina = caminho !== this.caminhoAnterior;
    this.caminhoAnterior = caminho;
    // primeira carga ou só troca de ?query (abas A/B, ?aba=…): não mexe no foco nem na rolagem
    if (primeiraVez || !mudouDePagina) return;

    const temAncora = url.includes('#');
    if (!temAncora) window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    // espera a página nova desenhar e leva o foco ao título dela (leitor de tela anuncia a página)
    setTimeout(() => {
      const main = document.getElementById('conteudo');
      if (!main) return;
      const h1 = main.querySelector<HTMLElement>('h1');
      const alvo = h1 ?? main;
      if (h1 && !h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1');
      alvo.focus({ preventScroll: true });
    }, 60);
  }

  private temTituloNaRota(no: ActivatedRouteSnapshot): boolean {
    let atual: ActivatedRouteSnapshot | null = no;
    while (atual?.firstChild) atual = atual.firstChild;
    return !!atual?.routeConfig?.title;
  }

  /** Leva o foco ao <main> sem mudar a URL (o roteador não usa #). */
  pularParaConteudo(e: Event): void {
    e.preventDefault();
    const main = document.getElementById('conteudo');
    main?.focus();
    main?.scrollIntoView();
  }
}
