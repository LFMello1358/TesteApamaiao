// Notícias do mata-mata (aba /noticias). Gerado a partir de SUMULAS-2026/noticias/materias-*.json.
// Fontes: súmulas oficiais e a narração das transmissões ao vivo. Para uma matéria nova, acrescente um item.

export interface NoticiaJogo { mandante: string; visitante: string; placarMandante: number; placarVisitante: number; }

export interface Noticia {
  id: string;
  categoria: 'A' | 'B';
  tipo: 'jogo' | 'panorama';
  /** Rodada do mata-mata (agrupa a capa), ex.: "Quartas de final · ida". */
  rodada: string;
  data: string; // AAAA-MM-DD
  titulo: string;
  linhaFina: string;
  chapeu: string;
  jogo: NoticiaJogo | null;
  corpo: string[];
  destaques: string[];
}

export const NOTICIAS: Noticia[] = [];
