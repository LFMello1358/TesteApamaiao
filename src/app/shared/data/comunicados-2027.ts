/**
 * Comunicados da diretoria (sino do topo e /comunicados). Só fatos que já estão publicados no site.
 * Para publicar um novo: acrescente no INÍCIO da lista, com `id` único e `quando` em ISO (AAAA-MM-DDTHH:mm).
 */
export type CategoriaComunicado =
  | 'oficial' | 'horario' | 'local' | 'regulamento' | 'suspensao' | 'resultado' | 'rodada' | 'fotos' | 'premiacao';

export const CATEGORIAS_COMUNICADO: { id: CategoriaComunicado; rotulo: string }[] = [
  { id: 'oficial', rotulo: 'Comunicado oficial' },
  { id: 'horario', rotulo: 'Horário' },
  { id: 'local', rotulo: 'Local' },
  { id: 'regulamento', rotulo: 'Regulamento' },
  { id: 'suspensao', rotulo: 'Suspensão' },
  { id: 'resultado', rotulo: 'Resultado' },
  { id: 'rodada', rotulo: 'Rodada' },
  { id: 'fotos', rotulo: 'Fotos' },
  { id: 'premiacao', rotulo: 'Premiação' },
];

export interface Comunicado {
  id: string;
  categoria: CategoriaComunicado;
  titulo: string;
  resumo: string;
  /** parágrafos do comunicado completo */
  texto: string[];
  /** AAAA-MM-DDTHH:mm */
  quando: string;
  link?: { rotulo: string; path: string; query?: Record<string, string> };
}

export const COMUNICADOS_2027: Comunicado[] = [
  {
    id: 'convocados-2027-b',
    categoria: 'oficial',
    titulo: 'Saiu a lista de convocados 2027 da Categoria B',
    resumo: 'A Diretoria divulgou a lista oficial de aprovados da Categoria B para o APAMAIÃO 2027.',
    texto: [
      'A Diretoria divulgou a lista oficial de aprovados (convocados) da Categoria B para o APAMAIÃO 2027.',
      'A lista completa, com número, nome e apelido de cada atleta, está na página de convocados.',
    ],
    quando: '2026-12-04T12:00',
    link: { rotulo: 'Ver convocados da Categoria B', path: '/convocados-2027', query: { cat: 'B' } },
  },
  {
    id: 'tabela-2027',
    categoria: 'rodada',
    titulo: 'Tabela 2027 publicada: estreia em 01/02/2027',
    resumo: 'Datas da fase classificatória e da fase final já estão no site, para as Categorias A e B.',
    texto: [
      'A tabela oficial do APAMAIÃO 2027 está publicada. A fase classificatória começa em 01/02/2027 e termina em 29/10/2027.',
      'Atenção: as datas são reais, mas o sorteio dos times ainda não aconteceu. Os times que aparecem no site são fictícios e servem só para mostrar como a tabela vai ficar.',
      'Ainda não há resultados em 2027. Os placares entram aqui conforme os jogos acontecerem.',
    ],
    quando: '2026-12-03T12:00',
    link: { rotulo: 'Ver a tabela da Categoria A', path: '/categoria-a' },
  },
  {
    id: 'regulamento-vigente',
    categoria: 'regulamento',
    titulo: 'Regulamento de 2026 segue valendo até sair o de 2027',
    resumo: 'Enquanto o regulamento de 2027 não for divulgado, vale o texto de 2026 publicado no site.',
    texto: [
      'O regulamento do APAMAIÃO 2026 continua em vigor até que a Diretoria divulgue o regulamento de 2027.',
      'O texto completo, com busca e índice, está na página do regulamento.',
    ],
    quando: '2026-12-03T11:00',
    link: { rotulo: 'Ler o regulamento', path: '/regulamento' },
  },
];

export function comunicadoPorId(id: string | null | undefined): Comunicado | undefined {
  return COMUNICADOS_2027.find(c => c.id === id);
}

export function rotuloCategoria(c: CategoriaComunicado): string {
  return CATEGORIAS_COMUNICADO.find(x => x.id === c)!.rotulo;
}

export function quandoBR(iso: string): string {
  const [d, h] = iso.split('T');
  const [a, m, di] = d.split('-');
  return `${di}/${m}/${a} às ${h.replace(':', 'h')}`;
}
