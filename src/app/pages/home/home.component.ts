import { Component, ChangeDetectionStrategy, OnDestroy, OnInit, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LINK_INSTAGRAM, LINK_YOUTUBE } from '../../shared/links';
import { PATROCINADORES, Patrocinador } from '../../shared/data/patrocinadores';
import { UNIFORMES_2027 } from '../../shared/data/2027/times-2027';
import { Patros3dComponent } from './patros-3d.component';
import { Cat, HOME_TEMPORADA, JogoHome, PlacarCategoria, jogoDestaque } from './dados-home';

interface PainelPlacar {
  cat: Cat;
  info: PlacarCategoria;
  jogos: JogoHome[];          // até 3 jogos a partir do destaque
  destaque: JogoHome | null;
}

const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const dataBR = (iso: string) => iso.slice(8, 10) + '/' + iso.slice(5, 7);
const diaSemana = (iso: string) => DIAS[new Date(iso + 'T12:00:00').getDay()];

function montarPainel(cat: Cat, agora: Date): PainelPlacar {
  const info = HOME_TEMPORADA.placar[cat];
  const destaque = jogoDestaque(info.jogos, agora);
  const i = destaque ? info.jogos.indexOf(destaque) : 0;
  const ini = Math.max(0, Math.min(i, info.jogos.length - 3));
  return { cat, info, jogos: info.jogos.slice(ini, ini + 3), destaque };
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, Patros3dComponent],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  readonly temporada = HOME_TEMPORADA;
  readonly linkInstagram = LINK_INSTAGRAM;
  readonly linkYoutube = LINK_YOUTUBE;
  readonly uniformes = UNIFORMES_2027.img;
  readonly dataBR = dataBR;
  readonly diaSemana = diaSemana;

  /** Logos em ordem aleatória a cada visita: nenhum patrocinador fica sempre no fim da faixa. */
  readonly patrocinadores: Patrocinador[] = embaralhar([...PATROCINADORES]);

  /** Letreiro: velocidade constante (~7 caracteres por segundo), no mínimo 20s por volta. */
  readonly duracaoLetreiro = Math.max(20, Math.round(this.temporada.letreiro.reduce((s, n) => s + n.texto.length + 12, 0) / 7));

  // Placar da hero: próximo jogo de cada categoria por data, com alternância A | B.
  private readonly agora = signal(new Date());
  readonly paineis = computed(() => ({ A: montarPainel('A', this.agora()), B: montarPainel('B', this.agora()) }));
  readonly catPlacar = signal<Cat>(this.categoriaInicial());
  readonly painel = computed(() => this.paineis()[this.catPlacar()]);
  private relogio?: ReturnType<typeof setInterval>;

  // Inclinação 3D do placar: só com o mouse em cima (em repouso volta a "none").
  readonly tilt = signal<{ rx: number; ry: number } | null>(null);

  ngOnInit(): void {
    this.relogio = setInterval(() => this.agora.set(new Date()), 5 * 60_000);
  }

  ngOnDestroy(): void {
    clearInterval(this.relogio);
  }

  /** Abre na categoria que joga primeiro. */
  private categoriaInicial(): Cat {
    const f = this.paineis();
    const chave = (p: PainelPlacar) => p.destaque ? p.destaque.data + (p.destaque.hora ?? '') : '9999';
    return chave(f.B) < chave(f.A) ? 'B' : 'A';
  }

  inclinar(ev: PointerEvent): void {
    if (ev.pointerType !== 'mouse') return;
    const el = ev.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    const x = (ev.clientX - r.left) / r.width - 0.5;
    const y = (ev.clientY - r.top) / r.height - 0.5;
    this.tilt.set({ rx: +(-y * 8).toFixed(2), ry: +(x * 8).toFixed(2) });
  }

  soltar(): void {
    this.tilt.set(null);
  }
}

function embaralhar<T>(lista: T[]): T[] {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}
