import { signal } from '@angular/core';
import { Transmissao } from '../shared/data/transmissoes';

/** Transmissão no ar agora (o <app-ao-vivo> confere de minuto em minuto e escreve aqui). */
export const transmissaoAoVivo = signal<Transmissao | null>(null);

/** Painel "Mais" do celular aberto: o resto da página fica `inert`. */
export const painelMaisAberto = signal(false);

/**
 * O botão "Pausar animações" foi retirado (pedido do usuário). Na abertura do site, limpa o que ficou
 * de versões anteriores (atributo e chave salva) para ninguém ficar com o site congelado.
 * O movimento reduzido do sistema (prefers-reduced-motion) continua respeitado pelo CSS.
 */
export function aplicarMovimento(): void {
  document.documentElement.removeAttribute('data-movimento');
  try { localStorage.removeItem('apa-movimento'); } catch { /* sem storage */ }
}
