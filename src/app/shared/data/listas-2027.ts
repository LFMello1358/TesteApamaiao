// Listas públicas da temporada 2027: goleiros BY (reservas) e lista de espera, por categoria.
// Só nome e apelido, na ordem oficial. Sem telefone ou observação (dados internos).
// `nota` (letra na Cat. B, nota na Cat. A) é opcional: quando preenchida, as listas aparecem separadas por nota,
// só para consulta (o regulamento não define essa separação; a ordem oficial de chamada continua a da Diretoria).
// Fonte da Categoria B: planilha "Lista_110_Aprovados_APAMAIAO_2027_com_goleiros_Final" (abas Goleiros e
// Lista de espera, 03/12/2026). Lista de espera publicada = quem saiu dos 110 + lista de espera 2026 com
// pré-inscrição para 2027. Categoria A: aguardando as listas da Diretoria (fica "em breve").

export interface NomeDaLista { n: number; apelido: string; nome?: string; nota?: string; }
export interface ListasDaCategoria {
  goleirosBy: NomeDaLista[];
  espera: NomeDaLista[];
  atualizadoEm: string | null; // dd/mm/aaaa
}

/**
 * Substituições da temporada (regulamento, cap. 6). Uma linha por troca, em ordem cronológica.
 * A lista de espera publicada (`LISTAS_2027`) já sai descontada de quem entrou: basta lançar a troca aqui.
 * - Quem entra: `entrouN` = número na lista de espera ORIGINAL (`LISTAS_BASE_2027`), ou `entrouApelido`
 *   quando a Diretoria escolheu alguém de fora da lista (6.3.6).
 * - Quem sai não volta para a espera neste ano (6.2); só no ano seguinte.
 * - Troca de goleiro: `goleiro: true` (sai da categoria do goleiro BY, regra 6.3.4).
 * - Troca só até a última partida da equipe na 1ª fase (6.3.5).
 * Exemplo: { categoria: 'B', data: '15/03/2027', time: 'Americano', saiu: 'Fulano', entrouN: 3, motivo: 'Lesão' }
 */
export interface Substituicao {
  categoria: 'A' | 'B';
  data: string;            // dd/mm/aaaa
  time: string;
  saiu: string;            // apelido de quem saiu
  entrouN?: number;
  entrouApelido?: string;
  goleiro?: boolean;
  motivo?: string;         // opcional; só aparece se preenchido
}
export const SUBSTITUICOES_2027: Substituicao[] = [];

export interface TrocaPublica {
  data: string; time: string; saiu: string; goleiro: boolean; motivo?: string;
  entrou: { apelido: string; nome?: string; nota?: string };
}

/** Trocas da categoria já com o nome de quem entrou, da mais recente para a mais antiga. */
export function trocasDaCategoria(cat: 'A' | 'B'): TrocaPublica[] {
  const base = LISTAS_BASE_2027[cat].espera;
  return SUBSTITUICOES_2027.filter(s => s.categoria === cat).map(s => {
    const x = s.entrouN != null ? base.find(b => b.n === s.entrouN) : undefined;
    return {
      data: s.data, time: s.time, saiu: s.saiu, goleiro: !!s.goleiro, motivo: s.motivo,
      entrou: { apelido: x?.apelido ?? s.entrouApelido ?? '?', nome: x?.nome, nota: x?.nota },
    };
  }).reverse();
}

export const LISTAS_BASE_2027: Record<'A' | 'B', ListasDaCategoria> = {
  A: { goleirosBy: [], espera: [], atualizadoEm: null },
  B: {
    atualizadoEm: '03/12/2026',
    goleirosBy: [
      { n: 1, apelido: 'Flavinho', nome: 'Flavio Campanario de Oliveira' },
      { n: 2, apelido: 'Baiano', nome: 'Juscelino C. Santos' },
      { n: 3, apelido: 'Bacon' },
      { n: 4, apelido: 'Bruno Souza (Aero)' },
      { n: 5, apelido: 'Gilmar' },
      { n: 6, apelido: 'Marquinhos Ititioca' },
      { n: 7, apelido: 'Tinoco', nome: 'Bruno Tinoco Santana' },
      { n: 8, apelido: 'Vinicius Prevot', nome: 'Vinicius da Motta Prevot' },
      { n: 9, apelido: 'Yuri' },
      { n: 10, apelido: 'Zuqui', nome: 'Ediwilson Zuqui' },
      { n: 11, apelido: 'Brasil', nome: 'Antônio Carlos Brasil' },
    ],
    espera: [
      { n: 1, apelido: 'Kaveirão', nome: 'Fabio Gonçalves Ribeiro' },
      { n: 2, apelido: 'Baiano', nome: 'Luiz Henrique Costa de Oliveira' },
      { n: 3, apelido: 'Valente', nome: 'Marcello Valente' },
      { n: 4, apelido: 'Marcelinho', nome: 'Marcelo Alexandre Melo de Sá' },
      { n: 5, apelido: 'Alvaro', nome: 'Alvaro Augusto Oliveira Magalhães' },
      { n: 6, apelido: 'Bruninho', nome: 'Bruno Bastos Oliveira' },
      { n: 7, apelido: 'Ciço', nome: 'Carlos Mauricio Bogado Fassbender' },
      { n: 8, apelido: 'Caroço', nome: 'Cláudio José Nanci Campos' },
      { n: 9, apelido: 'Shaolin', nome: 'Cláudio Martins de Lima e Silva' },
      { n: 10, apelido: 'Jun', nome: 'Fabricio Jun Kimoto' },
      { n: 11, apelido: 'Ivan', nome: 'Ivan Saide de Mello' },
      { n: 12, apelido: 'Jean', nome: 'Jeã Carlos Santos Moreira' },
      { n: 13, apelido: 'Jeander', nome: 'Jeander Veiga Guimarães' },
      { n: 14, apelido: 'Jorginho', nome: 'Jorge Ricardo Borges Rodrigues' },
      { n: 15, apelido: 'Julio', nome: 'Julio Cesar Barros' },
      { n: 16, apelido: 'Lulucha', nome: 'Luiz Augusto Cury Vasconcellos' },
      { n: 17, apelido: 'Nilsão', nome: 'Nilson Porfiro da Silva' },
      { n: 18, apelido: 'Renatinho', nome: 'Renato Macedo de Oliveira' },
      { n: 19, apelido: 'Ronaldo Cunha', nome: 'Ronaldo Santos Cunha' },
      { n: 20, apelido: 'Gatinho', nome: 'Wilson Francisco Celeiroz' },
    ],
  },
};

/** Lista publicada: a base menos quem já entrou em alguma troca, renumerada na ordem oficial de chamada. */
function descontar(cat: 'A' | 'B'): ListasDaCategoria {
  const base = LISTAS_BASE_2027[cat];
  const trocas = SUBSTITUICOES_2027.filter(s => s.categoria === cat);
  const entraram = new Set(trocas.map(s => s.entrouN).filter((n): n is number => n != null));
  return {
    goleirosBy: base.goleirosBy,
    espera: base.espera.filter(x => !entraram.has(x.n)).map((x, i) => ({ ...x, n: i + 1 })),
    atualizadoEm: trocas.length ? trocas[trocas.length - 1].data : base.atualizadoEm,
  };
}

export const LISTAS_2027: Record<'A' | 'B', ListasDaCategoria> = { A: descontar('A'), B: descontar('B') };
