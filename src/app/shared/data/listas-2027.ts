// Listas públicas da temporada 2027: goleiros BY (reservas) e lista de espera, por categoria.
// Só nome e apelido, na ordem oficial. Sem telefone, nota, conceito ou observação (dados internos).
// Fonte da Categoria B: planilha "Lista_110_Aprovados_APAMAIAO_2027_com_goleiros_Final" (abas Goleiros e
// Lista de espera, 03/12/2026). Lista de espera publicada = quem saiu dos 110 + lista de espera 2026 com
// pré-inscrição para 2027. Categoria A: aguardando as listas da Diretoria (fica "em breve").

export interface NomeDaLista { n: number; apelido: string; nome?: string; }
export interface ListasDaCategoria {
  goleirosBy: NomeDaLista[];
  espera: NomeDaLista[];
  atualizadoEm: string | null; // dd/mm/aaaa
}

export const LISTAS_2027: Record<'A' | 'B', ListasDaCategoria> = {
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
