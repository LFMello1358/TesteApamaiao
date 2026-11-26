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

@Injectable({ providedIn: 'root' })
export class PlacarAoVivoService implements OnDestroy {
  /** estado de todas as noites gravadas, por data */
  private readonly todos = signal<Record<string, EstadoAoVivo>>(this.ler());
  private readonly aoMudarStorage = (e: StorageEvent) => { if (e.key === CHAVE) this.todos.set(this.ler()); };

  constructor() {
    window.addEventListener('storage', this.aoMudarStorage);
  }

  ngOnDestroy(): void {
    window.removeEventListener('storage', this.aoMudarStorage);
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
