// Temporada exibida por padrão no site e lista de temporadas disponíveis (mais recente primeiro).
export const TEMPORADA_ATUAL = 2027 as const;

export type Temporada = 2027 | 2026;

export const TEMPORADAS: { ano: Temporada; rotulo: string }[] = [
  { ano: 2027, rotulo: 'Cariocão 2027' },
  { ano: 2026, rotulo: '2026' },
];
