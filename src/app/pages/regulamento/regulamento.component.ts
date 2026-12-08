import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { PergunteComponent } from './pergunte.component';
import { BlocoRegra, CapituloRegra, ItemRegra, REGULAMENTO, REGULAMENTO_PAGINAS, REGULAMENTO_PDF, REGULAMENTO_TITULO } from './regulamento.data';

/** Bloco pronto para o template: parágrafos soltos e listas agrupadas. */
type Trecho =
  | { tipo: 'p'; texto: string; rotulo?: string; pena: boolean }
  | { tipo: 'lista'; itens: string[]; semMarcador: boolean };

interface ItemVista extends ItemRegra { trechos: Trecho[]; busca: string; }
interface CapituloVista extends Omit<CapituloRegra, 'itens'> { itens: ItemVista[]; artigos: number; }

/** Tira acentos e caixa para a busca ("arbitro" acha "ÁRBITRO"). */
const normalizar = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function agrupar(blocos: BlocoRegra[]): Trecho[] {
  const out: Trecho[] = [];
  for (const b of blocos) {
    if (b.tipo === 'li') {
      const ult = out[out.length - 1];
      if (ult?.tipo === 'lista') ult.itens.push(b.texto);
      else out.push({ tipo: 'lista', itens: [b.texto], semMarcador: /^(\d+[°º]|[a-z]\)|Categoria [AB])/.test(b.texto) });
    } else {
      out.push({ tipo: 'p', texto: b.texto, rotulo: b.rotulo, pena: !!b.rotulo && /^pena/i.test(b.rotulo) });
    }
  }
  return out;
}

const CAPITULOS: CapituloVista[] = REGULAMENTO.map(c => ({
  ...c,
  artigos: c.itens.filter(i => !i.subtitulo).length,
  itens: c.itens.map(i => ({
    ...i,
    trechos: agrupar(i.blocos),
    busca: normalizar([i.numero, i.subtitulo ?? '', ...i.blocos.map(b => `${b.rotulo ?? ''} ${b.texto}`)].join(' ')),
  })),
}));

/**
 * Regulamento oficial em HTML (texto fiel ao PDF), com índice, busca, link por item
 * e o PDF original (abre em nova aba ou no leitor embutido, carregado só quando pedido).
 */
@Component({
  selector: 'app-regulamento',
  imports: [PdfViewerModule, PergunteComponent],
  templateUrl: './regulamento.component.html',
  styleUrl: './regulamento.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegulamentoComponent {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly rota = inject(ActivatedRoute);
  private readonly router = inject(Router);

  /** Aba da página: leitura (padrão) ou ?aba=pergunte. A leitura fica no DOM, só escondida, para não perder rolagem e índice. */
  readonly aba = signal<'leitura' | 'pergunte'>(this.rota.snapshot.queryParamMap.get('aba') === 'pergunte' ? 'pergunte' : 'leitura');

  readonly titulo = REGULAMENTO_TITULO;
  readonly pdf = REGULAMENTO_PDF;
  readonly paginas = REGULAMENTO_PAGINAS;
  readonly totalCapitulos = CAPITULOS.filter(c => c.numero).length;
  readonly totalArtigos =CAPITULOS.reduce((n, c) => n + c.artigos, 0);

  readonly busca = signal('');
  private readonly termo = computed(() => normalizar(this.busca().trim()));

  /** Capítulos com os itens que batem com a busca (sem busca: tudo). Subtítulos ficam se algum item da seção bate. */
  readonly capitulos = computed<CapituloVista[]>(() => {
    const t = this.termo();
    if (t.length < 2) return CAPITULOS;
    return CAPITULOS.map(c => {
      const itens = c.itens.filter(i => !i.subtitulo && i.busca.includes(t));
      return { ...c, itens, artigos: itens.length };
    }).filter(c => c.itens.length || normalizar(c.titulo).includes(t));
  });
  readonly achados = computed(() => this.capitulos().reduce((n, c) => n + c.artigos, 0));
  readonly buscando = computed(() => this.termo().length >= 2);

  /** Capítulo visível (destaca no índice). */
  readonly capAtual = signal(CAPITULOS[0].id);
  /** Leitor do PDF: só existe depois do primeiro clique. */
  readonly leitorAberto = signal(false);
  readonly paginaPdf = signal(1);
  readonly aviso = signal('');
  readonly indiceAberto = signal(false);

  constructor() {
    const destroy = inject(DestroyRef);
    this.rota.queryParamMap.pipe(takeUntilDestroyed(destroy)).subscribe(q => this.aba.set(q.get('aba') === 'pergunte' ? 'pergunte' : 'leitura'));
    afterNextRender(() => {
      const raiz: HTMLElement = this.host.nativeElement;
      // chegou com #art-6-4-5 na URL: rola até o item
      const alvo = location.hash.slice(1);
      // (espera o roteador terminar a rolagem dele e as fontes assentarem)
      if (alvo) {
        const rolar = () => raiz.querySelector(`[id="${CSS.escape(alvo)}"]`)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
        setTimeout(rolar, 150);
        document.fonts?.ready.then(() => setTimeout(rolar, 50));
      }
      // índice acompanha a leitura
      if (!('IntersectionObserver' in window)) return;
      const io = new IntersectionObserver(entradas => {
        const vis = entradas.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vis) this.capAtual.set((vis.target as HTMLElement).id);
      }, { rootMargin: '-20% 0px -70% 0px' });
      const observar = () => { io.disconnect(); raiz.querySelectorAll('section.rg-cap').forEach(s => io.observe(s)); };
      observar();
      const mo = new MutationObserver(observar);
      mo.observe(raiz.querySelector('.rg-texto') ?? raiz, { childList: true });
      destroy.onDestroy(() => { io.disconnect(); mo.disconnect(); });
    });
  }

  /** Divide o texto em partes, marcando o termo buscado (ignora acentos e caixa). */
  partes(texto: string): { t: string; m: boolean }[] {
    const termo = this.termo();
    if (termo.length < 2) return [{ t: texto, m: false }];
    const base = normalizar(texto);
    // normalizar() mantém o comprimento (só remove marcas combinantes depois do NFD), então mapeamos índice a índice
    const mapa: number[] = [];
    let plano = '';
    for (let i = 0; i < texto.length; i++) {
      const n = normalizar(texto[i]);
      for (const ch of n) { plano += ch; mapa.push(i); }
    }
    if (plano !== base) return [{ t: texto, m: false }];
    const out: { t: string; m: boolean }[] = [];
    let ini = 0, k = plano.indexOf(termo);
    while (k >= 0) {
      const a = mapa[k], b = mapa[k + termo.length - 1] + 1;
      if (a > ini) out.push({ t: texto.slice(ini, a), m: false });
      out.push({ t: texto.slice(a, b), m: true });
      ini = b;
      k = plano.indexOf(termo, k + termo.length);
    }
    if (ini < texto.length) out.push({ t: texto.slice(ini), m: false });
    return out;
  }

  ir(ev: Event, id: string): void {
    ev.preventDefault();
    this.indiceAberto.set(false);
    const el = this.host.nativeElement.querySelector(`[id="${CSS.escape(id)}"]`) as HTMLElement | null;
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth' });
    history.replaceState(history.state, '', `${location.pathname}#${id}`);
    const foco = el.querySelector<HTMLElement>('h2, h3, .rg-num') ?? el;
    foco.setAttribute('tabindex', '-1');
    foco.focus({ preventScroll: true });
  }

  async copiarLink(item: ItemVista): Promise<void> {
    const url = `${location.origin}${location.pathname}#${item.id}`;
    try {
      await navigator.clipboard.writeText(url);
      this.aviso.set(`Link do item ${item.numero} copiado.`);
    } catch {
      history.replaceState(history.state, '', `${location.pathname}#${item.id}`);
      this.aviso.set(`Não deu para copiar. O link do item ${item.numero} está na barra de endereço.`);
    }
    setTimeout(() => this.aviso.set(''), 3000);
  }

  trocarAba(aba: 'leitura' | 'pergunte'): Promise<boolean> {
    this.aba.set(aba);
    return this.router.navigate([], { relativeTo: this.rota, queryParams: { aba: aba === 'pergunte' ? 'pergunte' : null }, queryParamsHandling: 'merge', replaceUrl: true });
  }

  /** "Ver no regulamento": volta para a leitura e rola até o item citado. */
  async verItem(id: string): Promise<void> {
    await this.trocarAba('leitura');
    afterNextRenderLike(() => {
      const el = this.host.nativeElement.querySelector(`[id="${CSS.escape(id)}"]`) as HTMLElement | null;
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth' });
      history.replaceState(history.state, '', `${location.pathname}${location.search}#${id}`);
      const foco = el.querySelector<HTMLElement>('.rg-num') ?? el;
      foco.setAttribute('tabindex', '-1');
      foco.focus({ preventScroll: true });
    });
  }

  abrirLeitor(pagina = 1): void {
    this.paginaPdf.set(pagina);
    this.leitorAberto.set(true);
    afterNextRenderLike(() => this.host.nativeElement.querySelector('#rg-leitor')?.scrollIntoView({ block: 'start' }));
  }

  fecharLeitor(): void {
    this.leitorAberto.set(false);
  }

  limparBusca(): void {
    this.busca.set('');
  }

  idTitulo(c: CapituloVista): string {
    return `${c.id}-t`;
  }

  nomeCapitulo(c: CapituloVista): string {
    return c.numero ? `${c.numero}. ${c.titulo}` : c.titulo;
  }
}

/** Espera o próximo quadro (o leitor acabou de entrar no DOM). */
function afterNextRenderLike(fn: () => void): void {
  requestAnimationFrame(() => requestAnimationFrame(fn));
}
