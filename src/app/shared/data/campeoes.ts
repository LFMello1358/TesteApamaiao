// Sala de Campeões: cartazes oficiais por temporada, sempre separados por categoria.
// Para uma temporada nova, acrescente um item no topo de CAMPEOES (e as artes em assets/img/campeoes/).

export interface Cartaz {
  src: string;
  alt: string;
  largura: number;
  altura: number;
  titulo: string;   // quem
  legenda: string;  // o que ganhou
}

export interface TemporadaCampea {
  ano: number;
  A: Cartaz[];      // o primeiro é o campeão da categoria; os demais são destaques
  B: Cartaz[];
}

const I = 'assets/img/campeoes/';

export const CAMPEOES: TemporadaCampea[] = [
  {
    ano: 2026,
    A: [
      { src: I + 'campeao-2026-franca-a.jpg', largura: 1122, altura: 1402, titulo: 'França', legenda: 'Campeã da Categoria A',
        alt: 'Cartaz: França, campeã da Categoria A do APAMAIÃO 2026, com o time posando com medalhas' },
    ],
    B: [
      { src: I + 'campeao-2026-espanha-b.jpg', largura: 1122, altura: 1402, titulo: 'Espanha', legenda: 'Campeã da Categoria B',
        alt: 'Cartaz: Espanha, campeã da Categoria B do APAMAIÃO 2026, com o time posando com medalhas' },
    ],
  },
  {
    ano: 2025,
    A: [
      { src: I + 'campeao-2025-liverpool-a.jpg', largura: 1024, altura: 1280, titulo: 'Liverpool', legenda: 'Campeão da Categoria A',
        alt: 'Cartaz: Liverpool, campeão da Categoria A do APAMAIÃO 2025, com a foto do time e os nomes dos jogadores' },
    ],
    B: [
      { src: I + 'campeao-2025-man-city-b.jpg', largura: 1024, altura: 1280, titulo: 'Man. City', legenda: 'Campeão da Categoria B',
        alt: 'Cartaz: Manchester City, campeão da Categoria B do APAMAIÃO 2025, com a foto do time e os nomes dos jogadores' },
    ],
  },
];

/** Hall da Fama: feitos únicos na história do APAMAIÃO. */
export const HALL_DA_FAMA = [
  {
    nome: 'Fenômeno Xingu',
    feito: 'Único campeão da Categoria A e da Categoria B no mesmo ano',
    detalhe: 'Em 2026 levantou as duas taças: zagueiro da França na A e goleiro da Espanha na B.',
    conquistas: ['Campeão da Categoria A pela França', 'Campeão da Categoria B pela Espanha', 'Goleiro menos vazado da Categoria B: 31 gols sofridos'],
    noticia: 'xingu-fenomeno',
    cartaz: { src: I + 'xingu-campeao-a-b.jpg', largura: 1122, altura: 1402, titulo: 'Xingu', legenda: 'Campeão da A e da B em 2026',
      alt: 'Cartaz: Xingu coroado no trono, campeão nas Categorias A e B em 2026, pela França e pela Espanha' } as Cartaz,
  },
];

/** Campeões da última temporada (A e B), para a home. */
export const ULTIMOS_CAMPEOES = { ano: CAMPEOES[0].ano, A: CAMPEOES[0].A[0], B: CAMPEOES[0].B[0] };
