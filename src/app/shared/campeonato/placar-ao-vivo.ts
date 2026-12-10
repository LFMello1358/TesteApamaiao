import { Injectable, OnDestroy, signal } from '@angular/core';

/**
 * Placar ao vivo (PROTÓTIPO).
 *
 * Guarda o placar dos dois jogos da noite (Cat. B às 20h e Cat. A às 21h) e qual deles está em destaque.
 * Nesta versão o estado fica no localStorage do navegador: o painel e a página se atualizam entre abas
 * do mesmo navegador (evento "storage"). Para todo mundo ver o mesmo placar em celulares diferentes,
 * troque `ler`/`gravar` por um banco em tempo real (Firebase/Supabase), mantendo a mesma interface.
 */

export type Categoria = 'A' | 'B';
export type StatusJogo = 'agendado' | '1t' | 'intervalo' | '2t' | 'encerrado';

export interface GolAoVivo {
  lado: 'mandante' | 'visitante';
  jogador: string; // '' = autor não informado
  minuto: string;  // ex.: "12'" ou "2º T 5'"
}

export interface PlacarJogo {
  mandante: number;
  visitante: number;
  /** gols na ordem em que saíram (o placar continua valendo mesmo sem autor) */
  gols?: GolAoVivo[];
  status: StatusJogo;
  /** quando o status mudou para 1º ou 2º tempo (ms), para o cronômetro */
  inicioTempo: number | null;
}

export interface EstadoAoVivo {
  data: string; // AAAA-MM-DD da transmissão
  /** jogo em destaque escolhido pelo operador; null = automático pelo horário */
  destaque: Categoria | null;
  jogos: Record<Categoria, PlacarJogo>;
  atualizadoEm: number;
}

export const STATUS_ROTULO: Record<StatusJogo, string> = {
  agendado: 'Não começou',
  '1t': '1º tempo',
  intervalo: 'Intervalo',
  '2t': '2º tempo',
  encerrado: 'Encerrado',
};

const CHAVE = 'apamaiao-placar-ao-vivo';

function jogoZerado(): PlacarJogo {
  return { mandante: 0, visitante: 0, gols: [], status: 'agendado', inicioTempo: null };
}

export function estadoInicial(data: string): EstadoAoVivo {
  return { data, destaque: null, jogos: { A: jogoZerado(), B: jogoZerado() }, atualizadoEm: Date.now() };
}

/**
 * Placar publicado para todo mundo: arquivo JSON numa branch própria do repositório do site
 * (não mexe no código da main). Quem lança o placar atualiza esse arquivo; o site lê a cada 30 s.
 */
// API do GitHub: atualiza em ~1 min; com ETag, a resposta "não mudou" (304) não gasta o limite de 60/h por aparelho.
const URL_PLACAR_API = 'https://api.github.com/repos/LFMello1358/TesteApamaiao/contents/aovivo.json?ref=placar-ao-vivo';
// Reserva se a API recusar (limite estourado): o raw pode atrasar até 5 min por causa do cache.
export const URL_PLACAR_PUBLICADO = 'https://raw.githubusercontent.com/LFMello1358/TesteApamaiao/placar-ao-vivo/aovivo.json';
const INTERVALO_LEITURA_MS = 45_000;

@Injectable({ providedIn: 'root' })
export class PlacarAoVivoService implements OnDestroy {
  /** estado de todas as noites gravadas, por data */
  private readonly todos = signal<Record<string, EstadoAoVivo>>(this.ler());
  private readonly aoMudarStorage = (e: StorageEvent) => { if (e.key === CHAVE) this.todos.set(this.ler()); };
  private readonly timer = setInterval(() => this.buscarPublicado(), INTERVALO_LEITURA_MS);
  private etag: string | null = null;
  private readonly aoVoltarAba = () => { if (document.visibilityState === 'visible') this.buscarPublicado(); };

  constructor() {
    window.addEventListener('storage', this.aoMudarStorage);
    document.addEventListener('visibilitychange', this.aoVoltarAba);
    this.buscarPublicado();
  }

  ngOnDestroy(): void {
    window.removeEventListener('storage', this.aoMudarStorage);
    document.removeEventListener('visibilitychange', this.aoVoltarAba);
    clearInterval(this.timer);
  }

  /** Lê o placar publicado; para cada noite, fica a versão mais recente (publicada ou do painel local). */
  private async buscarPublicado(): Promise<void> {
    if (document.visibilityState === 'hidden') return;
    try {
      let publicado: Record<string, EstadoAoVivo> | null = null;
      const headers: Record<string, string> = { Accept: 'application/vnd.github.raw+json' };
      if (this.etag) headers['If-None-Match'] = this.etag;
      const r = await fetch(URL_PLACAR_API, { headers, cache: 'no-store' }).catch(() => null);
      if (r?.status === 304) return; // nada mudou
      if (r?.ok) {
        this.etag = r.headers.get('ETag');
        publicado = await r.json();
      } else {
        const raw = await fetch(`${URL_PLACAR_PUBLICADO}?t=${Date.now()}`, { cache: 'no-store' });
        if (!raw.ok) return;
        publicado = await raw.json();
      }
      if (!publicado) return;
      const atual = this.todos();
      let mudou = false;
      const novo = { ...atual };
      for (const [data, est] of Object.entries(publicado)) {
        if (est?.jogos && (est.atualizadoEm ?? 0) > (atual[data]?.atualizadoEm ?? 0)) { novo[data] = est; mudou = true; }
      }
      if (mudou) this.todos.set(novo);
    } catch { /* sem internet ou arquivo ainda não publicado: segue com o que tem */ }
  }

  estado(data: string): EstadoAoVivo {
    return this.todos()[data] ?? estadoInicial(data);
  }

  alterar(data: string, mudar: (e: EstadoAoVivo) => void): void {
    const atual = structuredClone(this.estado(data));
    mudar(atual);
    atual.atualizadoEm = Date.now();
    const novo = { ...this.todos(), [data]: atual };
    this.todos.set(novo);
    this.gravar(novo);
  }

  /** +1 gol (com autor e minuto) ou −1 (tira o último gol daquele time) */
  gol(data: string, cat: Categoria, lado: 'mandante' | 'visitante', delta: 1 | -1, jogador = '', minuto = ''): void {
    this.alterar(data, e => {
      const j = e.jogos[cat];
      j.gols ??= [];
      if (delta === 1) {
        j[lado] += 1;
        j.gols.push({ lado, jogador, minuto });
      } else if (j[lado] > 0) {
        j[lado] -= 1;
        const i = j.gols.map(g => g.lado).lastIndexOf(lado);
        if (i >= 0) j.gols.splice(i, 1);
      }
    });
  }

  status(data: string, cat: Categoria, status: StatusJogo): void {
    this.alterar(data, e => {
      const j = e.jogos[cat];
      if (j.status !== status) j.inicioTempo = status === '1t' || status === '2t' ? Date.now() : null;
      j.status = status;
      // jogo que começa vira o destaque; quando o B encerra, o A assume sozinho pelo horário
      if (status === '1t' || status === '2t') e.destaque = cat;
    });
  }

  destacar(data: string, cat: Categoria | null): void {
    this.alterar(data, e => { e.destaque = cat; });
  }

  zerar(data: string): void {
    this.alterar(data, e => Object.assign(e, estadoInicial(data)));
  }

  private ler(): Record<string, EstadoAoVivo> {
    try { return JSON.parse(localStorage.getItem(CHAVE) ?? '{}'); } catch { return {}; }
  }

  private gravar(v: Record<string, EstadoAoVivo>): void {
    try { localStorage.setItem(CHAVE, JSON.stringify(v)); } catch { /* sem storage: fica só na memória */ }
  }
}
