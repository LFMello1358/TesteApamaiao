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

export const NOTICIAS: Noticia[] = [
  {
    "id": "xingu-fenomeno",
    "categoria": "B",
    "tipo": "panorama",
    "rodada": "Final · volta",
    "data": "2026-12-17",
    "titulo": "Fenômeno Xingu: campeão da A com a França, campeão da B com a Espanha e o goleiro menos vazado da B",
    "linhaFina": "O mesmo jogador levantou duas taças em 2026: zagueiro na França, goleiro na Espanha, com 31 gols sofridos em toda a campanha",
    "chapeu": "Personagem da temporada",
    "jogo": null,
    "corpo": [
      "Existe campeão, existe bicampeão e existe o Xingu. Em 2026, o Fenômeno terminou a temporada com duas taças nas mãos: a da Categoria A, com a França, e a da Categoria B, com a Espanha. As duas finais do APAMAIÃO foram decididas por times que tinham o Xingu no elenco.",
      "Na França, ele foi zagueiro e ajudou a segurar a virada histórica sobre a Argentina: depois de perder por 3 a 0 na ida, o time venceu a volta por 5 a 1 e levou o título por 5 a 4 no agregado. Ainda sobrou tempo para ele marcar cinco gols no campeonato, número nada comum para um defensor.",
      "Na Espanha, trocou a posição e foi para o gol. Foi dele a última linha de uma defesa que fechou a Categoria B campeã: 3 a 1 no agregado sobre o México na final. E fez isso com a melhor marca da categoria: 31 gols sofridos ao longo do campeonato, o goleiro menos vazado da B.",
      "Duas categorias, duas camisas, duas taças e um prêmio individual. Se o APAMAIÃO tivesse uma seleção do ano só de quem joga em todos os lugares, o Fenômeno já teria vaga garantida."
    ],
    "destaques": [
      "🏆 Campeão da Categoria A pela França",
      "🏆 Campeão da Categoria B pela Espanha",
      "🧤 Goleiro menos vazado da B: 31 gols sofridos",
      "⚽ 5 gols na França (zagueiro)"
    ]
  }
];
