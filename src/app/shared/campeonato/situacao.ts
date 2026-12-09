import { Jogador } from '../models/campeonato.model';

/**
 * Situação pública do jogador. O site mostra um único estado "suspenso", qualquer que seja o motivo
 * (3 amarelos, vermelho ou decisão da Diretoria): o motivo fica em `Jogador.motivoSuspensao`, só para uso interno.
 */
export type Situacao = 'suspenso' | 'pendurado' | 'disponivel';

/** Pendurado: 2 amarelos na contagem atual, ou seja, o próximo amarelo gera suspensão (regulamento, item 14.3.1). */
export function situacaoJogador(p: Jogador): Situacao {
  if (p.suspensao) return 'suspenso';
  return p.yellowCard % 3 === 2 ? 'pendurado' : 'disponivel';
}

export interface DesfalquesTime { suspensos: Jogador[]; pendurados: Jogador[] }

export function desfalquesDoTime(elenco: Jogador[]): DesfalquesTime {
  return {
    suspensos: elenco.filter(p => situacaoJogador(p) === 'suspenso'),
    pendurados: elenco.filter(p => situacaoJogador(p) === 'pendurado'),
  };
}
