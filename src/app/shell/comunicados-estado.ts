import { computed, signal } from '@angular/core';
import { COMUNICADOS_2027 } from '../shared/data/comunicados-2027';

const CHAVE = 'apa-comunicados-lidos';

function ler(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(CHAVE) ?? '[]');
    return Array.isArray(v) ? v.filter(x => typeof x === 'string') : [];
  } catch { return []; }
}

/** Comunicados já lidos (guardado só neste aparelho, em localStorage). */
const lidosSig = signal<Set<string>>(new Set(ler()));

export const comunicadosLidos = lidosSig.asReadonly();
export const naoLidos = computed(() => COMUNICADOS_2027.filter(c => !lidosSig().has(c.id)).length);

function gravar(s: Set<string>): void {
  lidosSig.set(s);
  try { localStorage.setItem(CHAVE, JSON.stringify([...s])); } catch { /* sem storage */ }
}

export function marcarLido(id: string): void {
  if (lidosSig().has(id)) return;
  gravar(new Set(lidosSig()).add(id));
}

export function marcarTodosLidos(): void {
  gravar(new Set(COMUNICADOS_2027.map(c => c.id)));
}

/** Painel do sino aberto: o resto da página fica inert. */
export const painelSinoAberto = signal(false);
