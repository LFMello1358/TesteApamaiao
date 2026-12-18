import { Component, ChangeDetectionStrategy, OnDestroy, OnInit, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LINK_INSTAGRAM, LINK_YOUTUBE } from '../../shared/links';
import { PATROCINADORES, Patrocinador } from '../../shared/data/patrocinadores';
import { UNIFORMES_2027 } from '../../shared/data/2027/times-2027';
import { INICIO_2027 } from '../../shared/data/2027/tabela-2027';
import { ordemTabela } from '../../shared/campeonato/temporada';
import { dadosDaSerie } from '../categoria/dados-categoria';
import { TimeTurno } from '../../shared/models/campeonato.model';
import { COMUNICADOS_2027, quandoBR, rotuloCategoria } from '../../shared/data/comunicados-2027';
import { Patros3dComponent } from './patros-3d.component';
import { ListasTemporadaComponent } from './listas-temporada.component';
import { CartazCampeaoComponent } from '../campeoes/cartaz-campeao.component';
import { ULTIMOS_CAMPEOES } from '../../shared/data/campeoes';
import { Cat, HOME_TEMPORADA, JogoHome, hojeISO, jogoDestaque } from './dados-home';

const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const dataBR = (iso: string) => iso.slice(8, 10) + '/' + iso.slice(5, 7);
const dataLonga = (iso: string) => iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4);
const diaSemana = (iso: string) => DIAS[new Date(iso + 'T12:00:00').getDay()];
const mesCurto = (iso: string) => MESES[+iso.slice(5, 7) - 1];
const chave = (j: JogoHome) => j.data + (j.hora ?? '');

export interface LinhaClassificacao {
  nome: string; escudo: string; pts: number; j: number; v: number; sg: number;
}

interface Painel {
  cat: Cat;
  destaque: JogoHome | null;
  proximas: JogoHome[];         // até 5 depois do destaque
  ultimo: JogoHome | null;      // último jogo com placar até hoje
  tabela: LinhaClassificacao[]; // classificação geral (soma dos turnos)
  comecou: boolean;             // algum jogo já tem placar
  artilharia: { nome: string; time: string; escudo: string; gols: number }[];
}

/** Soma os três turnos (com bônus já aplicados) na ordem do regulamento. */
function geral(turnos: TimeTurno[][]): LinhaClassificacao[] {
  const mapa = new Map<string, TimeTurno>();
  for (const t of turnos) for (const l of t) {
    const a = mapa.get(l.name);
    if (!a) { mapa.set(l.name, { ...l }); continue; }
    a.points += l.points; a.games += l.games; a.wins += l.wins; a.draws += l.draws; a.losses += l.losses;
    a.goalsFor += l.goalsFor; a.goalsAgainst += l.goalsAgainst; a.SaldoGols += l.SaldoGols;
  }
  return [...mapa.values()].sort(ordemTabela)
    .map(l => ({ nome: l.name, escudo: l.icon, pts: l.points, j: l.games, v: l.wins, sg: l.SaldoGols }));
}

function montarPainel(cat: Cat, agora: Date): Painel {
  const jogos = HOME_TEMPORADA.placar[cat].jogos;
  const hoje = hojeISO(agora);
  const ordem = [...jogos].sort((x, y) => chave(x).localeCompare(chave(y)));
  const destaque = jogoDestaque(jogos, agora);
  const jogados = ordem.filter(j => j.golsM !== null && j.data <= hoje);
  const d = dadosDaSerie(cat);
  return {
    cat,
    destaque: destaque && destaque.golsM === null ? destaque : null,
    proximas: ordem.filter(j => j.golsM === null && j.data >= hoje && j !== destaque).slice(0, 5),
    ultimo: jogados[jogados.length - 1] ?? null,
    tabela: geral(d.turnos),
    comecou: jogados.length > 0,
    artilharia: [...d.artilharia].sort((a, b) => b.goals - a.goals).slice(0, 5)
      .map(a => ({ nome: a.name, time: a.time, escudo: a.icon, gols: a.goals })),
  };
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, Patros3dComponent, ListasTemporadaComponent, CartazCampeaoComponent],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  readonly campeoes = ULTIMOS_CAMPEOES;
  readonly temporada = HOME_TEMPORADA;
  readonly linkInstagram = LINK_INSTAGRAM;
  readonly linkYoutube = LINK_YOUTUBE;
  readonly uniformes = UNIFORMES_2027.img;
  readonly inicio = dataLonga(INICIO_2027);
  readonly dataBR = dataBR;
  readonly diaSemana = diaSemana;
  readonly mesCurto = mesCurto;
  readonly escudo = (nome: string) => this.temporada.escudo(nome);

  /** Logos em ordem aleatória a cada visita: nenhum patrocinador fica sempre no fim da faixa. */
  readonly patrocinadores: Patrocinador[] = embaralhar([...PATROCINADORES]);

  /** Comunicados da diretoria (mais novo primeiro); sem nenhum, os avisos do letreiro da temporada. */
  readonly noticias: { id: string; tag: string; texto: string; resumo: string | null; quando: string | null; link: string | string[]; query?: Record<string, string> }[] =
    COMUNICADOS_2027.length
      ? [...COMUNICADOS_2027].sort((a, b) => b.quando.localeCompare(a.quando)).slice(0, 4).map(c => ({
        id: c.id, tag: rotuloCategoria(c.categoria), texto: c.titulo, resumo: c.resumo, quando: quandoBR(c.quando), link: ['/comunicados', c.id],
      }))
      : this.temporada.letreiro.slice(0, 4).map(n => ({ ...n, resumo: null, quando: null }));
  readonly noticiasLink = COMUNICADOS_2027.length ? '/comunicados' : '/noticias';

  // Dados (recalculados a cada 5 min) e relógio da contagem (a cada 1 s).
  private readonly agora = signal(new Date());
  private readonly tique = signal(Date.now());
  readonly paineis = computed(() => ({ A: montarPainel('A', this.agora()), B: montarPainel('B', this.agora()) }));
  readonly cat = signal<Cat>(this.categoriaInicial());
  readonly painel = computed(() => this.paineis()[this.cat()]);
  readonly topN = signal<4 | 8>(4);
  readonly tabela = computed(() => this.painel().tabela.slice(0, this.topN()));

  /** Contagem até o dia do jogo em destaque (sem horário definido, conta até 0h do dia). */
  readonly contagem = computed(() => {
    const j = this.painel().destaque;
    if (!j) return null;
    const alvo = new Date(j.data + 'T' + (j.hora ? j.hora.padStart(5, '0') : '20:00') /* horário previsto */ + ':00').getTime();
    const resta = Math.max(0, Math.floor((alvo - this.tique()) / 1000));
    const p2 = (n: number) => String(n).padStart(2, '0');
    return {
      hoje: resta === 0,
      blocos: [
        { rotulo: 'dias', valor: String(Math.floor(resta / 86400)).padStart(2, '0') },
        { rotulo: 'horas', valor: p2(Math.floor(resta / 3600) % 24) },
        { rotulo: 'min', valor: p2(Math.floor(resta / 60) % 60) },
        { rotulo: 'seg', valor: p2(resta % 60) },
      ],
    };
  });

  private relogio?: ReturnType<typeof setInterval>;
  private segundos?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.relogio = setInterval(() => this.agora.set(new Date()), 5 * 60_000);
    this.segundos = setInterval(() => this.tique.set(Date.now()), 1000);
  }

  ngOnDestroy(): void {
    clearInterval(this.relogio);
    clearInterval(this.segundos);
  }

  /** Abre na categoria que joga primeiro. */
  private categoriaInicial(): Cat {
    const f = this.paineis();
    const k = (p: Painel) => p.destaque ? chave(p.destaque) : '9999';
    return k(f.B) < k(f.A) ? 'B' : 'A';
  }

  /** Dígitos separados para o "virar" de cada número do placar. */
  digitos(v: string): string[] {
    return v.split('');
  }

  chaveJogo(j: JogoHome): string {
    return j.data + j.mandante + j.visitante;
  }

  rotaCat(sufixo = ''): string {
    return (this.cat() === 'A' ? '/categoria-a' : '/categoria-b') + sufixo;
  }
}

function embaralhar<T>(lista: T[]): T[] {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}
