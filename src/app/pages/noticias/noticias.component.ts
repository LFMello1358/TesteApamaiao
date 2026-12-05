import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { NOTICIAS, Noticia } from '../../shared/data/noticias';
import { time2027 } from '../../shared/data/2027/times-2027';

type Categoria = 'A' | 'B';

export interface Rodada {
  nome: string;
  data: string; // matéria mais recente da rodada
  total: number;
  A: { destaque: Noticia | null; jogos: Noticia[] };
  B: { destaque: Noticia | null; jogos: Noticia[] };
}

/** Matéria com link de vídeo opcional (quando a matéria tiver `video`, aparece o botão da transmissão). */
type ComVideo = Noticia & { video?: string };

/**
 * Resenha / notícias: capa por rodada (A | B lado a lado; no celular, uma categoria por vez)
 * e /noticias/:id com a matéria completa (link compartilhável). Matérias em shared/data/noticias.ts.
 * Temporada 2027: a lista começa vazia e a capa mostra quando a Resenha começa.
 */
@Component({
  selector: 'app-noticias',
  imports: [RouterLink],
  templateUrl: './noticias.component.html',
  styleUrl: './noticias.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoticiasComponent {
  private readonly rota = inject(ActivatedRoute);

  /** No celular aparece uma categoria por vez (abas A | B); no computador, as duas lado a lado. */
  readonly abaMobile = signal<Categoria>('A');
  readonly id = toSignal(this.rota.paramMap.pipe(map(p => p.get('id'))), { initialValue: null });

  /** Mais recentes primeiro; no mesmo dia, panorama antes dos jogos e A antes de B. */
  private readonly ordenadas = [...NOTICIAS].sort((x, y) =>
    y.data.localeCompare(x.data) || (x.tipo === y.tipo ? 0 : x.tipo === 'panorama' ? -1 : 1) || x.categoria.localeCompare(y.categoria));

  readonly temNoticias = NOTICIAS.length > 0;
  readonly aberta = computed(() => NOTICIAS.find(n => n.id === this.id()) ?? null);
  /** /noticias/:id com um id que não existe */
  readonly naoEncontrada = computed(() => !!this.id() && !this.aberta());

  /** Capa organizada por rodada, da mais recente para a mais antiga; em cada categoria o panorama em destaque. */
  readonly rodadas: Rodada[] = (() => {
    const mapa = new Map<string, Noticia[]>();
    for (const n of this.ordenadas) mapa.set(n.rodada, [...(mapa.get(n.rodada) ?? []), n]);
    const lado = (lista: Noticia[], c: Categoria) => {
      const da = lista.filter(n => n.categoria === c);
      return { destaque: da.find(n => n.tipo === 'panorama') ?? null, jogos: da.filter(n => n.tipo === 'jogo') };
    };
    return [...mapa.entries()]
      .map(([nome, lista]) => ({ nome, data: lista[0].data, total: lista.length, A: lado(lista, 'A'), B: lado(lista, 'B') }))
      .sort((x, y) => y.data.localeCompare(x.data));
  })();
  readonly categorias: Categoria[] = ['A', 'B'];
  /** Na matéria aberta: outras da mesma categoria. */
  readonly relacionadas = computed(() => {
    const a = this.aberta();
    return a ? this.ordenadas.filter(n => n.categoria === a.categoria && n.id !== a.id).slice(0, 4) : [];
  });
  readonly recentes = this.ordenadas.slice(0, 4);

  escolherAba(c: Categoria): void {
    this.abaMobile.set(c);
  }

  /** Setas esquerda/direita nas abas A | B. */
  teclaAba(ev: KeyboardEvent): void {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) return;
    ev.preventDefault();
    const nova: Categoria = ev.key === 'Home' ? 'A' : ev.key === 'End' ? 'B' : this.abaMobile() === 'A' ? 'B' : 'A';
    this.abaMobile.set(nova);
    (document.getElementById('nt-aba-' + nova) as HTMLElement | null)?.focus();
  }

  escudo(nome: string): string | null {
    return time2027(nome)?.escudo ?? null;
  }

  /** "10/11" (sem o ano, para a lista compacta) */
  diaMes(iso: string): string {
    const [, m, d] = iso.split('-');
    return `${d}/${m}`;
  }

  dataBr(iso: string): string {
    const [a, m, d] = iso.split('-');
    return `${d}/${m}/${a}`;
  }

  scout(n: Noticia): string {
    return n.categoria === 'A' ? '/categoria-a/scout' : '/categoria-b/scout';
  }

  video(n: Noticia): string | null {
    return (n as ComVideo).video ?? null;
  }
}
