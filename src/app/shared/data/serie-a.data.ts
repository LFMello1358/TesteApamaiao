// Dados oficiais da Série A: totais por turno (com bônus de campeão/vice já somados),
// elenco com estatísticas individuais e placares do mata-mata.
// Estes dados alimentam a página da categoria e a aba Scout.
import { Artilheiro, PlacaresMataMata, TimeElenco, TimeTurno, Goleiro } from '../models/campeonato.model';

export const TURNO_1_SERIE_A: TimeTurno[] = [
    { name: 'Alemanha', points: 20, games: 10, wins: 6, draws: 2, losses: 2, goalsFor: 25, goalsAgainst: 18, SaldoGols: 7, woLosses: 0, players: [], icon: 'assets/img/alemanha.png' },
    { name: 'Argentina', points: 12, games: 10, wins: 4, draws: 0, losses: 6, goalsFor: 20, goalsAgainst: 30, SaldoGols: -10, woLosses: 0, players: [], icon: 'assets/img/argentina.png' },
    { name: 'Brasil', points: 4, games: 10, wins: 1, draws: 1, losses: 8, goalsFor: 12, goalsAgainst: 25, SaldoGols: -13, woLosses: 0, players: [], icon: 'assets/img/brasil.png' },
    { name: 'Espanha', points: 14, games: 10, wins: 4, draws: 2, losses: 4, goalsFor: 22, goalsAgainst: 19, SaldoGols: 3, woLosses: 0, players: [], icon: 'assets/img/espanha.png' },
    { name: 'França', points: 24, games: 10, wins: 7, draws: 0, losses: 3, goalsFor: 24, goalsAgainst: 14, SaldoGols: 10, woLosses: 0, players: [], icon: 'assets/img/frança.png' },
    { name: 'Holanda', points: 7, games: 10, wins: 1, draws: 4, losses: 5, goalsFor: 14, goalsAgainst: 19, SaldoGols: -5, woLosses: 0, players: [], icon: 'assets/img/holanda.png' },
    { name: 'Inglaterra', points: 16, games: 10, wins: 4, draws: 4, losses: 2, goalsFor: 13, goalsAgainst: 9, SaldoGols: 4, woLosses: 0, players: [], icon: 'assets/img/inglaterra.png' },
    { name: 'Itália', points: 11, games: 10, wins: 3, draws: 2, losses: 5, goalsFor: 16, goalsAgainst: 19, SaldoGols: -3, woLosses: 0, players: [], icon: 'assets/img/italia.png' },
    { name: 'México', points: 17, games: 10, wins: 5, draws: 2, losses: 3, goalsFor: 17, goalsAgainst: 14, SaldoGols: 3, woLosses: 0, players: [], icon: 'assets/img/mexico.png' },
    { name: 'Portugal', points: 13, games: 10, wins: 4, draws: 1, losses: 5, goalsFor: 20, goalsAgainst: 24, SaldoGols: -4, woLosses: 0, players: [], icon: 'assets/img/portugal.png' },
    { name: 'Uruguai', points: 21, games: 10, wins: 6, draws: 2, losses: 2, goalsFor: 26, goalsAgainst: 18, SaldoGols: 8, woLosses: 0, players: [], icon: 'assets/img/uruguai.png' },
  ];

export const TURNO_2_SERIE_A: TimeTurno[] = [
    { name: 'Alemanha', points: 12, games: 10, wins: 4, draws: 0, losses: 6, goalsFor: 16, goalsAgainst: 22, SaldoGols: -6, woLosses: 0, players: [], icon: 'assets/img/alemanha.png' },
    { name: 'Argentina', points: 10, games: 10, wins: 3, draws: 1, losses: 6, goalsFor: 11, goalsAgainst: 19, SaldoGols: -8, woLosses: 0, players: [], icon: 'assets/img/argentina.png' },
    { name: 'Brasil', points: 18, games: 10, wins: 6, draws: 0, losses: 4, goalsFor: 23, goalsAgainst: 20, SaldoGols: 3, woLosses: 0, players: [], icon: 'assets/img/brasil.png' },
    { name: 'Espanha', points: 18, games: 10, wins: 6, draws: 0, losses: 4, goalsFor: 32, goalsAgainst: 20, SaldoGols: 12, woLosses: 0, players: [], icon: 'assets/img/espanha.png' },
    { name: 'França', points: 22, games: 10, wins: 6, draws: 3, losses: 1, goalsFor: 24, goalsAgainst: 18, SaldoGols: 6, woLosses: 0, players: [], icon: 'assets/img/frança.png' },
    { name: 'Holanda', points: 10, games: 10, wins: 3, draws: 1, losses: 6, goalsFor: 9, goalsAgainst: 20, SaldoGols: -11, woLosses: 0, players: [], icon: 'assets/img/holanda.png' },
    { name: 'Inglaterra', points: 11, games: 10, wins: 3, draws: 2, losses: 5, goalsFor: 15, goalsAgainst: 22, SaldoGols: -7, woLosses: 0, players: [], icon: 'assets/img/inglaterra.png' },
    { name: 'Itália', points: 16, games: 10, wins: 5, draws: 1, losses: 4, goalsFor: 20, goalsAgainst: 18, SaldoGols: 2, woLosses: 0, players: [], icon: 'assets/img/italia.png' },
    { name: 'México', points: 13, games: 10, wins: 4, draws: 1, losses: 5, goalsFor: 18, goalsAgainst: 15, SaldoGols: 3, woLosses: 0, players: [], icon: 'assets/img/mexico.png' },
    { name: 'Portugal', points: 8, games: 10, wins: 2, draws: 2, losses: 6, goalsFor: 19, goalsAgainst: 24, SaldoGols: -5, woLosses: 0, players: [], icon: 'assets/img/portugal.png' },
    { name: 'Uruguai', points: 25, games: 10, wins: 7, draws: 1, losses: 2, goalsFor: 21, goalsAgainst: 10, SaldoGols: 11, woLosses: 0, players: [], icon: 'assets/img/uruguai.png' },
  ];

export const TURNO_3_SERIE_A: TimeTurno[] = [
    { name: 'Alemanha', points: 18, games: 10, wins: 5, draws: 3, losses: 2, goalsFor: 30, goalsAgainst: 22, SaldoGols: 8, woLosses: 0, players: [], icon: 'assets/img/alemanha.png' },
    { name: 'Argentina', points: 22, games: 10, wins: 7, draws: 0, losses: 3, goalsFor: 25, goalsAgainst: 18, SaldoGols: 7, woLosses: 0, players: [], icon: 'assets/img/argentina.png' },
    { name: 'Brasil', points: 16, games: 10, wins: 5, draws: 1, losses: 4, goalsFor: 24, goalsAgainst: 22, SaldoGols: 2, woLosses: 0, players: [], icon: 'assets/img/brasil.png' },
    { name: 'Espanha', points: 19, games: 10, wins: 6, draws: 1, losses: 3, goalsFor: 30, goalsAgainst: 21, SaldoGols: 9, woLosses: 0, players: [], icon: 'assets/img/espanha.png' },
    { name: 'França', points: 17, games: 10, wins: 5, draws: 2, losses: 3, goalsFor: 28, goalsAgainst: 27, SaldoGols: 1, woLosses: 0, players: [], icon: 'assets/img/frança.png' },
    { name: 'Holanda', points: 2, games: 10, wins: 0, draws: 2, losses: 8, goalsFor: 15, goalsAgainst: 32, SaldoGols: -17, woLosses: 0, players: [], icon: 'assets/img/holanda.png' },
    { name: 'Inglaterra', points: 11, games: 10, wins: 3, draws: 2, losses: 5, goalsFor: 18, goalsAgainst: 19, SaldoGols: -1, woLosses: 0, players: [], icon: 'assets/img/inglaterra.png' },
    { name: 'Itália', points: 9, games: 10, wins: 2, draws: 3, losses: 5, goalsFor: 25, goalsAgainst: 25, SaldoGols: 0, woLosses: 0, players: [], icon: 'assets/img/italia.png' },
    { name: 'México', points: 11, games: 10, wins: 3, draws: 2, losses: 5, goalsFor: 19, goalsAgainst: 20, SaldoGols: -1, woLosses: 0, players: [], icon: 'assets/img/mexico.png' },
    { name: 'Portugal', points: 10, games: 10, wins: 3, draws: 1, losses: 6, goalsFor: 24, goalsAgainst: 45, SaldoGols: -21, woLosses: 0, players: [], icon: 'assets/img/portugal.png' },
    { name: 'Uruguai', points: 25, games: 10, wins: 7, draws: 1, losses: 2, goalsFor: 29, goalsAgainst: 16, SaldoGols: 13, woLosses: 0, players: [], icon: 'assets/img/uruguai.png' },
  ];

export const ELENCO_SERIE_A: TimeElenco[] = [
    {
      name: 'Alemanha',
      icon: 'assets/img/alemanha.png',
      players: [
        {
          name: 'Luizinho Jansen',
          position: 'Goleiro',
          fouls: 1,
          yellowCard: 0,
          redCard: 0,
          goals: 0,
          suspensao: false,
          jogosSuspensao: 1
        },
        {
          name: 'Bernardo Filé',
          position: 'Zagueiro',
          fouls: 4,
          yellowCard: 1,
          redCard: 1,
          goals: 6,
          suspensao: true,
          jogosSuspensao: 1
        },
        {
          name: 'Ítalo',
          position: 'Lateral 1',
          fouls: 2,
          yellowCard: 1,
          redCard: 0,
          goals: 10,
          suspensao: false,
          jogosSuspensao: 1
        },
        {
          name: 'Gabriel Palmieri',
          position: 'Lateral 2',
          fouls: 2,
          yellowCard: 0,
          redCard: 0,
          goals: 3,
          suspensao: false,
          jogosSuspensao: 1
        },
        {
          name: 'Lucas Siri',
          position: 'Volante',
          fouls: 4,
          yellowCard: 1,
          redCard: 1,
          goals: 6,
          suspensao: true,
          jogosSuspensao: 1
        },
        {
          name: 'Rodrigo Lima',
          position: 'm1',
          fouls: 1,
          yellowCard: 1,
          redCard: 0,
          goals: 14,
          suspensao: false,
          jogosSuspensao: 1
        },
        {
          name: 'Pinna',
          position: 'M2',
          fouls: 4,
          yellowCard: 0,
          redCard: 0,
          goals: 4,
          suspensao: false,
          jogosSuspensao: 1
        },
        {
          name: 'Allan',
          position: 'Atacante',
          fouls: 1,
          yellowCard: 0,
          redCard: 0,
          goals: 27,
          suspensao: false,
          jogosSuspensao: 1
        },
        {
          name: 'Rodrigo Saramago',
          position: 'Flex 1',
          fouls: 7,
          yellowCard: 0,
          redCard: 0,
          goals: 1,
          suspensao: false,
          jogosSuspensao: 1
        },
        {
          name: 'Parrilha',
          position: 'Flex 2',
          fouls: 3,
          yellowCard: 0,
          redCard: 0,
          goals: 2,
          suspensao: false,
          jogosSuspensao: 1
        },
        {
          name: 'Leandro',
          position: 'Flex 3',
          fouls: 5,
          yellowCard: 0,
          redCard: 0,
          goals: 0,
          suspensao: false,
          jogosSuspensao: 1
        }
      ],
      points: 0,
      games: 0,
      wins: 0,
      draws: 0,
      losses: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      woLosses: 0,
      SaldoGols: 0
    }, {
      name: 'Argentina',
      icon: 'assets/img/argentina.png',
      players: [
        { name: 'Somália', position: 'Goleiro', fouls: 8, yellowCard: 0, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Rodrigo Pinheiro', position: 'Zagueiro', fouls: 0, yellowCard: 0, redCard: 0, goals: 2, suspensao: false, jogosSuspensao: 1 },
        { name: 'Victor Careca', position: 'Lateral 1', fouls: 1, yellowCard: 1, redCard: 0, goals: 4, suspensao: false, jogosSuspensao: 1 },
        { name: 'Flavinho', position: 'Lateral 2', fouls: 1, yellowCard: 1, redCard: 0, goals: 3,suspensao: false, jogosSuspensao: 1 },
        { name: 'Belladonna', position: 'Volante', fouls: 3, yellowCard: 2, redCard: 0, goals: 2, suspensao: false, jogosSuspensao: 1 },
        { name: 'Rafael Almeida', position: 'Meio Campo 1', fouls: 2, yellowCard: 2, redCard: 0, goals: 9, suspensao: false, jogosSuspensao: 1 },
        { name: 'Alexandre', position: 'Meio Campo 2', fouls: 0, yellowCard: 1, redCard: 0, goals: 7, suspensao: false, jogosSuspensao: 1 },
        { name: 'Thiago Pinheiro', position: 'Atacante', fouls: 2, yellowCard: 0, redCard: 0, goals: 3, suspensao: false, jogosSuspensao: 1 },
        { name: 'Douglas', position: 'Flex 1', fouls: 1, yellowCard: 0, redCard: 0, goals: 9, suspensao: false, jogosSuspensao: 1 },
        { name: 'Caroço', position: 'Flex 2', fouls: 6, yellowCard: 0, redCard: 0, goals: 1, suspensao: false, jogosSuspensao: 1 },
        { name: 'Ricardo Rego', position: 'Flex 3', fouls: 8, yellowCard: 0, redCard: 1, goals: 7, suspensao: false, jogosSuspensao: 1 }
      ],
      points: 0, games: 0, wins: 0, draws: 0, losses: 0,
      goalsFor: 0, goalsAgainst: 0, woLosses: 0, SaldoGols: 0
    },
    {
      name: 'Brasil',
      icon: 'assets/img/brasil.png',
      players: [
        { name: 'Enzo Merecci', position: 'Goleiro', fouls: 1, yellowCard: 1, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Lucas Figueiredo', position: 'Zagueiro', fouls: 3, yellowCard: 0, redCard: 0, goals: 2, suspensao: false, jogosSuspensao: 1 },
        { name: 'Paulinho Aldeia', position: 'Lateral 1', fouls: 1, yellowCard: 0, redCard: 0, goals: 6, suspensao: false, jogosSuspensao: 1 },
        { name: 'Telles', position: 'Lateral 2', fouls: 1, yellowCard: 0, redCard: 0, goals: 3, suspensao: false, jogosSuspensao: 1 },
        { name: 'Fabiano', position: 'Volante', fouls: 2, yellowCard: 0, redCard: 0, goals: 5, suspensao: false, jogosSuspensao: 1 },
        { name: 'Clebinho', position: 'Meio Campo 1', fouls: 0, yellowCard: 0, redCard: 0, goals: 11, suspensao: false, jogosSuspensao: 1 },
        { name: 'Chalu', position: 'Meio Campo 2', fouls: 0, yellowCard: 0, redCard: 0, goals: 9, suspensao: false, jogosSuspensao: 1 },
        { name: 'Rodrigo Silva', position: 'Atacante', fouls: 0, yellowCard: 0, redCard: 0, goals: 9, suspensao: false, jogosSuspensao: 1 },
        { name: 'Sergio', position: 'Flex 1', fouls: 5, yellowCard: 0, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Minha Joia', position: 'Flex 2', fouls: 5, yellowCard: 0, redCard: 0, goals: 2, suspensao: false, jogosSuspensao: 1},
        { name: 'Josué Campos', position: 'Flex 3', fouls: 6, yellowCard: 0, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 }
      ],
      points: 0, games: 0, wins: 0, draws: 0, losses: 0,
      goalsFor: 0, goalsAgainst: 0, woLosses: 0, SaldoGols: 0
    }
    ,
    {
      name: 'Espanha',
      icon: 'assets/img/espanha.png',
      players: [
        { name: 'Lucas Milward', position: 'Goleiro', fouls: 1, yellowCard: 1, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Muniz', position: 'Zagueiro', fouls: 10, yellowCard: 1, redCard: 0, goals: 4, suspensao: false, jogosSuspensao: 1 },
        { name: 'Leleco', position: 'Lateral 1', fouls: 2, yellowCard: 0, redCard: 0, goals: 11, suspensao: false, jogosSuspensao: 1 },
        { name: 'Guilherme Amaral', position: 'Lateral 2', fouls: 1, yellowCard: 1, redCard: 0, goals: 1, suspensao: false, jogosSuspensao: 1 },
        { name: 'Leonardo Py', position: 'Volante', fouls: 3, yellowCard: 0, redCard: 0, goals: 2, suspensao: false, jogosSuspensao: 1 },
        { name: 'Luizinho Costela', position: 'Meio Campo 1', fouls: 0, yellowCard: 2, redCard: 0, goals: 31, suspensao: false, jogosSuspensao: 1 },
        { name: 'Fred', position: 'Meio Campo 2', fouls: 2, yellowCard: 1, redCard: 0, goals: 8, suspensao: false, jogosSuspensao: 1 },
        { name: 'Mauricio Batata', position: 'Atacante', fouls: 10, yellowCard: 0, redCard: 0, goals: 13, suspensao: false, jogosSuspensao: 1 },
        { name: 'Villander', position: 'Flex 1', fouls: 7, yellowCard: 1, redCard: 0, goals: 11, suspensao: false, jogosSuspensao: 1 },
        { name: 'Leco', position: 'Flex 2', fouls: 1, yellowCard: 0, redCard: 0, goals: 3, suspensao: false, jogosSuspensao: 1 },
        { name: 'Francisco N.', position: 'Flex 3', fouls: 0, yellowCard: 2, redCard: 0, goals: 2, suspensao: false, jogosSuspensao: 1 }
      ],
      points: 0, games: 0, wins: 0, draws: 0, losses: 0,
      goalsFor: 0, goalsAgainst: 0, woLosses: 0, SaldoGols: 0
    }
    ,
    {
      name: 'França',
      icon: 'assets/img/frança.png',
      players: [
        { name: 'Gilmar', position: 'Goleiro', fouls: 4, yellowCard: 0, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Xingu', position: 'Zagueiro', fouls: 1, yellowCard: 0, redCard: 0, goals: 5, suspensao: false, jogosSuspensao: 1 },
        { name: 'Reseck', position: 'Lateral 1', fouls: 2, yellowCard: 0, redCard: 0, goals: 7, suspensao: false, jogosSuspensao: 1 },
        { name: 'Edson Ferreira', position: 'Lateral 2', fouls: 8, yellowCard: 0, redCard: 0, goals: 3, suspensao: false, jogosSuspensao: 1 },
        { name: 'Rico', position: 'Volante', fouls: 7, yellowCard: 1, redCard: 0, goals: 1, suspensao: false, jogosSuspensao: 1 },
        { name: 'Topiquinho', position: 'Meio Campo 1', fouls: 0, yellowCard: 0, redCard: 0, goals: 22, suspensao: false, jogosSuspensao: 1 },
        { name: 'Nando', position: 'Meio Campo 2', fouls: 3, yellowCard: 0, redCard: 0, goals: 13, suspensao: false, jogosSuspensao: 1 },
        { name: 'Luiz Fellipe', position: 'Atacante', fouls: 1, yellowCard: 1, redCard: 0, goals: 36, suspensao: false, jogosSuspensao: 1},
        { name: 'Pedro Tostes', position: 'Flex 1', fouls: 5, yellowCard: 1, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Almiro', position: 'Flex 2', fouls: 3, yellowCard: 0, redCard: 0, goals: 2, suspensao: false, jogosSuspensao: 1 },
        { name: 'Vitor Coreixas', position: 'Flex 3', fouls: 5, yellowCard: 0, redCard: 0, goals: 1, suspensao: false, jogosSuspensao: 1 }
      ],
      points: 0, games: 0, wins: 0, draws: 0, losses: 0,
      goalsFor: 0, goalsAgainst: 0, woLosses: 0, SaldoGols: 0
    }
    ,
    {
      name: 'Holanda',
      icon: 'assets/img/holanda.png',
      players: [
        { name: 'Markito', position: 'Goleiro', fouls: 1, yellowCard: 1, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Netto', position: 'Zagueiro', fouls: 1, yellowCard: 2, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Bruno Fiuza', position: 'Lateral 1', fouls: 5, yellowCard: 6, redCard: 1, goals: 1, suspensao: false, jogosSuspensao: 1 },
        { name: 'Bruno Troia', position: 'Lateral 2', fouls: 3, yellowCard: 1, redCard: 0, goals: 2, suspensao: false, jogosSuspensao: 1 },
        { name: 'Jonas', position: 'Volante', fouls: 3, yellowCard: 1, redCard: 0, goals: 2, suspensao: false, jogosSuspensao: 1 },
        { name: 'Felipe Cid', position: 'Meio Campo 1', fouls: 0, yellowCard: 3, redCard: 0, goals: 11, suspensao: false, jogosSuspensao: 1 },
        { name: 'Thomaz', position: 'Meio Campo 2', fouls: 8, yellowCard: 0, redCard: 0, goals: 3, suspensao: false, jogosSuspensao: 1 },
        { name: 'Aranha', position: 'Atacante', fouls: 1, yellowCard: 4, redCard: 0, goals: 14, suspensao: false, jogosSuspensao: 1 },
        { name: 'Modesto', position: 'Flex 1', fouls: 0, yellowCard: 0, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'João Alberto', position: 'Flex 2', fouls: 5, yellowCard: 4, redCard: 0, goals: 1, suspensao: false, jogosSuspensao: 1 },
        { name: 'Leone', position: 'Flex 3', fouls: 8, yellowCard: 0, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 }
      ],
      points: 0, games: 0, wins: 0, draws: 0, losses: 0,
      goalsFor: 0, goalsAgainst: 0, woLosses: 0, SaldoGols: 0
    }
    ,
    {
      name: 'Inglaterra',
      icon: 'assets/img/inglaterra.png',
      players: [
        { name: 'Bacon', position: 'Goleiro', fouls: 4, yellowCard: 0, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Igor Natário', position: 'Zagueiro', fouls: 0, yellowCard: 2, redCard: 0, goals: 1, suspensao: false, jogosSuspensao: 1 },
        { name: 'Mariano', position: 'Lateral 1', fouls: 0, yellowCard: 0, redCard: 0, goals: 5, suspensao: false, jogosSuspensao: 1 },
        { name: 'Eduardo Menezes', position: 'Lateral 2', fouls: 3, yellowCard: 1, redCard: 0, goals: 3, suspensao: false, jogosSuspensao: 1 },
        { name: 'Thiago Rangel', position: 'Volante', fouls: 3, yellowCard: 2, redCard: 0, goals: 10, suspensao: false, jogosSuspensao: 1 },
        { name: 'Bruno Pão', position: 'Meio Campo 1', fouls: 1, yellowCard: 0, redCard: 0, goals: 8, suspensao: false, jogosSuspensao: 1 },
        { name: 'Ginho', position: 'Meio Campo 2', fouls: 0, yellowCard: 0, redCard: 0, goals: 4, suspensao: false, jogosSuspensao: 1 },
        { name: 'Hélio', position: 'Atacante', fouls: 8, yellowCard: 2, redCard: 1, goals: 12, suspensao: true, jogosSuspensao: 2 }, // decisão da Diretoria (25/11): 3 jogos; cumpriu 1 em 02/12, faltam 2 (Inglaterra eliminada: 2027)
        { name: 'Allan Titonelli', position: 'Flex 1', fouls: 8, yellowCard: 1, redCard: 0, goals: 4, suspensao: false, jogosSuspensao: 1 },
        { name: 'Chicão', position: 'Flex 2', fouls: 6, yellowCard: 0, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Léo Novarino', position: 'Flex 3', fouls: 8, yellowCard: 0, redCard: 0, goals: 2, suspensao: false, jogosSuspensao: 1 }
      ],
      points: 0, games: 0, wins: 0, draws: 0, losses: 0,
      goalsFor: 0, goalsAgainst: 0, woLosses: 0, SaldoGols: 0
    }
    ,
    {
      name: 'Itália',
      icon: 'assets/img/italia.png',
      players: [
        { name: 'Magela', position: 'Goleiro', fouls: 2, yellowCard: 2, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Fred Gallo', position: 'Zagueiro', fouls: 2, yellowCard: 8, redCard: 1, goals: 2, suspensao: false, jogosSuspensao: 1 },
        { name: 'Benito', position: 'Lateral 1', fouls: 6, yellowCard: 2, redCard: 2, goals: 3, suspensao: false, jogosSuspensao: 1 },
        { name: 'Pedro Carvalho', position: 'Lateral 2', fouls: 0, yellowCard: 0, redCard: 0, goals: 5, suspensao: false, jogosSuspensao: 1, },
        { name: 'Berton', position: 'Volante', fouls: 5, yellowCard: 6, redCard: 1, goals: 4, suspensao: false, jogosSuspensao: 1 },
        { name: 'Ungerer', position: 'Meio Campo 1', fouls: 0, yellowCard: 2, redCard: 0, goals: 25, suspensao: false, jogosSuspensao: 1 },
        { name: 'Victor Carlota', position: 'Meio Campo 2', fouls: 1, yellowCard: 5, redCard: 1, goals: 10, suspensao: false, jogosSuspensao: 1 },
        { name: 'Caio Assad', position: 'Atacante', fouls: 0, yellowCard: 1, redCard: 0, goals: 4, suspensao: false, jogosSuspensao: 1 },
        { name: 'Capelli', position: 'Flex 1', fouls: 5, yellowCard: 2, redCard: 0, goals: 1, suspensao: false, jogosSuspensao: 1 },
        { name: 'Vittorio', position: 'Flex 2', fouls: 6, yellowCard: 2, redCard: 1, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Poiava', position: 'Flex 3', fouls: 8, yellowCard: 4, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1}
      ],
      points: 0, games: 0, wins: 0, draws: 0, losses: 0,
      goalsFor: 0, goalsAgainst: 0, woLosses: 0, SaldoGols: 0
    }
    ,
    {
      name: 'México',
      icon: 'assets/img/mexico.png',
      players: [
        { name: 'João Victor', position: 'Goleiro', fouls: 5, yellowCard: 0, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Renato Furtado', position: 'Zagueiro', fouls: 7, yellowCard: 0, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Messias', position: 'Lateral 1', fouls: 1, yellowCard: 0, redCard: 0, goals: 1, suspensao: false, jogosSuspensao: 1 },
        { name: 'Rafael Harduim', position: 'Lateral 2', fouls: 0, yellowCard: 0, redCard: 0, goals: 3, suspensao: false, jogosSuspensao: 1 },
        { name: 'Artur', position: 'Volante', fouls: 4, yellowCard: 0, redCard: 0, goals: 8, suspensao: false, jogosSuspensao: 1 },
        { name: 'Caleb', position: 'Meio Campo 1', fouls: 4, yellowCard: 0, redCard: 0, goals: 10, suspensao: false, jogosSuspensao: 1 },
        { name: 'Vinicius Reis', position: 'Meio Campo 2', fouls: 1, yellowCard: 0, redCard: 0, goals: 13, suspensao: false, jogosSuspensao: 1 },
        { name: 'Coutinho', position: 'Atacante', fouls: 0, yellowCard: 0, redCard: 0, goals: 7, suspensao: false, jogosSuspensao: 1 },
        { name: 'Breno', position: 'Flex 1', fouls: 3, yellowCard: 0, redCard: 0, goals: 1, suspensao: false, jogosSuspensao: 1 },
        { name: 'Bruno Alfieri', position: 'Flex 2', fouls: 0, yellowCard: 0, redCard: 0, goals: 9, suspensao: false, jogosSuspensao: 1 },
        { name: 'Pimentel', position: 'Flex 3', fouls: 2, yellowCard: 0, redCard: 0, goals: 2, suspensao: false, jogosSuspensao: 1 }
      ],
      points: 0, games: 0, wins: 0, draws: 0, losses: 0,
      goalsFor: 0, goalsAgainst: 0, woLosses: 0, SaldoGols: 0
    }
    ,
    {
      name: 'Portugal',
      icon: 'assets/img/portugal.png',
      players: [
        { name: 'Matheus Merecci', position: 'Goleiro', fouls: 3, yellowCard: 1, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Daniel Tessari', position: 'Zagueiro', fouls: 3, yellowCard: 4, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Bruno Aquino', position: 'Lateral 1', fouls: 1, yellowCard: 3, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Bruno Filé', position: 'Lateral 2', fouls: 6, yellowCard: 1, redCard: 0, goals: 4, suspensao: false, jogosSuspensao: 1 },
        { name: 'Gregório', position: 'Volante', fouls: 1, yellowCard: 5, redCard: 1, goals: 6, suspensao: false, jogosSuspensao: 1 },
        { name: 'Paulo Nunes', position: 'Meio Campo 1', fouls: 1, yellowCard: 4, redCard: 0, goals: 14, suspensao: false, jogosSuspensao: 1 },
        { name: 'Mourão', position: 'Meio Campo 2', fouls: 0, yellowCard: 4, redCard: 0, goals: 5, suspensao: false, jogosSuspensao: 1 },
        { name: 'Rafa', position: 'Atacante', fouls: 3, yellowCard: 3, redCard: 0, goals: 9, suspensao: false, jogosSuspensao: 1 },
        { name: 'Rodrigo Vila Chã', position: 'Flex 1', fouls: 3, yellowCard: 4, redCard: 0, goals: 12, suspensao: false, jogosSuspensao: 1 },
        { name: 'Felix', position: 'Flex 2', fouls: 1, yellowCard: 1, redCard: 0, goals: 7, suspensao: false, jogosSuspensao: 1 },
        { name: 'Angelo Russo', position: 'Flex 3', fouls: 5, yellowCard: 1, redCard: 0, goals: 1, suspensao: false, jogosSuspensao: 1 }
      ],
      points: 0, games: 0, wins: 0, draws: 0, losses: 0,
      goalsFor: 0, goalsAgainst: 0, woLosses: 0, SaldoGols: 0
    }
    ,
    {
      name: 'Uruguai',
      icon: 'assets/img/uruguai.png',
      players: [
        { name: 'Thomás', position: 'Goleiro', fouls: 12, yellowCard: 0, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Renato Tostes', position: 'Zagueiro', fouls: 3, yellowCard: 1, redCard: 0, goals: 4, suspensao: false, jogosSuspensao: 1 },
        { name: 'Diego Blois', position: 'Lateral 1', fouls: 1, yellowCard: 0, redCard: 1, goals: 3, suspensao: true, jogosSuspensao: 1 },
        { name: 'Oteciano', position: 'Lateral 2', fouls: 6, yellowCard: 0, redCard: 0, goals: 15, suspensao: false, jogosSuspensao: 1 },
        { name: 'Hugo Sillero', position: 'Volante', fouls: 2, yellowCard: 0, redCard: 0, goals: 4, suspensao: false, jogosSuspensao: 1 },
        { name: 'Léo Rocha', position: 'Meio Campo 1', fouls: 1, yellowCard: 0, redCard: 0, goals: 12, suspensao: false, jogosSuspensao: 1 },
        { name: 'Eduardo Garcia', position: 'Meio Campo 2', fouls: 2, yellowCard: 1, redCard: 0, goals: 18, suspensao: false, jogosSuspensao: 1 },
        { name: 'Pedro Valente', position: 'Atacante', fouls: 3, yellowCard: 1, redCard: 0, goals: 17, suspensao: false, jogosSuspensao: 1 },
        { name: 'Gabriel Lima', position: 'Flex 1', fouls: 2, yellowCard: 1, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Indiano', position: 'Flex 2', fouls: 7, yellowCard: 0, redCard: 0, goals: 0, suspensao: false, jogosSuspensao: 1 },
        { name: 'Paura', position: 'Flex 3', fouls: 10, yellowCard: 0, redCard: 0, goals: 4, suspensao: false, jogosSuspensao: 1 }
      ],
      points: 0, games: 0, wins: 0, draws: 0, losses: 0,
      goalsFor: 0, goalsAgainst: 0, woLosses: 0, SaldoGols: 0
    }



    // Adicione outros times aqui
  ];

// Preencha os resultados do mata-mata aqui (null = ainda não jogado).
// A = time da esquerda, B = time da direita.
export const PLACARES_MATA_MATA_SERIE_A: PlacaresMataMata = {

    quartas: {
      q1: { idaA: 2, idaB: 3, voltaA: 0, voltaB: 2 },
      q2: { idaA: 3, idaB: 1, voltaA: 2, voltaB: 2 },
      q3: { idaA: 1, idaB: 1, voltaA: 5, voltaB: 1 },
      q4: { idaA: 1, idaB: 1, voltaA: 1, voltaB: 3 }
    },

    semifinais: {
      s1: { idaA: 2, idaB: 0, voltaA: 0, voltaB: 1 },
      s2: { idaA: 2, idaB: 5, voltaA: 1, voltaB: 3 }
    },

    final: {
      idaA: null,
      idaB: null,
      voltaA: null,
      voltaB: null
    },

    terceiroLugar: {
      golsA: null,
      golsB: null
    }

  };

/** Artilharia oficial da 1ª fase: a mesma tabela da página da categoria (lá aparecem os 10 primeiros). */
export const ARTILHARIA_SERIE_A: Artilheiro[] = [
      { name: 'Luiz Fellipe', goals: 36, time: 'França', icon: 'assets/img/frança.png' },
      { name: 'Luizinho Costela', goals: 31, time: 'Espanha', icon: 'assets/img/espanha.png' },
      { name: 'Allan', goals: 27, time: 'Alemanha', icon: 'assets/img/alemanha.png' },
      { name: 'Ungerer', goals: 25, time: 'Itália', icon: 'assets/img/italia.png' },
      { name: 'Topiquinho', goals: 22, time: 'França', icon: 'assets/img/frança.png' },
      { name: 'Eduardo Garcia', goals: 18, time: 'Uruguai', icon: 'assets/img/uruguai.png' },
      { name: 'Pedro Valente', goals: 17, time: 'Uruguai', icon: 'assets/img/uruguai.png' },
      { name: 'Oteciano', goals: 15, time: 'Uruguai', icon: 'assets/img/uruguai.png' },
      { name: 'Aranha', goals: 14, time: 'Holanda', icon: 'assets/img/holanda.png' },
      { name: 'Paulo Nunes', goals: 14, time: 'Portugal', icon: 'assets/img/portugal.png' },
      { name: 'Rodrigo Lima', goals: 14, time: 'Alemanha', icon: 'assets/img/alemanha.png' },
      { name: 'Mauricio Batata', goals: 13, time: 'Espanha', icon: 'assets/img/espanha.png' },
      { name: 'Nando', goals: 13, time: 'França', icon: 'assets/img/frança.png' },
      { name: 'Vinicius Reis', goals: 13, time: 'México', icon: 'assets/img/mexico.png' },
      { name: 'Hélio', goals: 12, time: 'Inglaterra', icon: 'assets/img/inglaterra.png' },
      { name: 'Léo Rocha', goals: 12, time: 'Uruguai', icon: 'assets/img/uruguai.png' },
      { name: 'Rodrigo Vila Chã', goals: 12, time: 'Portugal', icon: 'assets/img/portugal.png' },
      { name: 'Clebinho', goals: 11, time: 'Brasil', icon: 'assets/img/brasil.png' },
      { name: 'Felipe Cid', goals: 11, time: 'Holanda', icon: 'assets/img/holanda.png' },
      { name: 'Leleco', goals: 11, time: 'Espanha', icon: 'assets/img/espanha.png' },
      { name: 'Villander', goals: 11, time: 'Espanha', icon: 'assets/img/espanha.png' },
      { name: 'Caleb', goals: 10, time: 'México', icon: 'assets/img/mexico.png' },
      { name: 'Ítalo', goals: 10, time: 'Alemanha', icon: 'assets/img/alemanha.png' },
      { name: 'Thiago Rangel', goals: 10, time: 'Inglaterra', icon: 'assets/img/inglaterra.png' },
      { name: 'Victor Carlota', goals: 10, time: 'Itália', icon: 'assets/img/italia.png' },
      { name: 'Bruno Alfieri', goals: 9, time: 'México', icon: 'assets/img/mexico.png' },
      { name: 'Chalu', goals: 9, time: 'Brasil', icon: 'assets/img/brasil.png' },
      { name: 'Douglas', goals: 9, time: 'Argentina', icon: 'assets/img/argentina.png' },
      { name: 'Rafa', goals: 9, time: 'Portugal', icon: 'assets/img/portugal.png' },
      { name: 'Rafael Almeida', goals: 9, time: 'Argentina', icon: 'assets/img/argentina.png' },
      { name: 'Rodrigo Silva', goals: 9, time: 'Brasil', icon: 'assets/img/brasil.png' },
      { name: 'Artur', goals: 8, time: 'México', icon: 'assets/img/mexico.png' },
      { name: 'Bruno Pão', goals: 8, time: 'Inglaterra', icon: 'assets/img/inglaterra.png' },
      { name: 'Fred', goals: 8, time: 'Espanha', icon: 'assets/img/espanha.png' },
      { name: 'Alexandre', goals: 7, time: 'Argentina', icon: 'assets/img/argentina.png' },
      { name: 'Coutinho', goals: 7, time: 'México', icon: 'assets/img/mexico.png' },
      { name: 'Felix', goals: 7, time: 'Portugal', icon: 'assets/img/portugal.png' },
      { name: 'Reseck', goals: 7, time: 'França', icon: 'assets/img/frança.png' },
      { name: 'Ricardo Rego', goals: 7, time: 'Argentina', icon: 'assets/img/argentina.png' },
      { name: 'Bernardo Filé', goals: 6, time: 'Alemanha', icon: 'assets/img/alemanha.png' },
      { name: 'Gregório', goals: 6, time: 'Portugal', icon: 'assets/img/portugal.png' },
      { name: 'Lucas Siri', goals: 6, time: 'Alemanha', icon: 'assets/img/alemanha.png' },
      { name: 'Paulinho Aldeia', goals: 6, time: 'Brasil', icon: 'assets/img/brasil.png' },
      { name: 'Fabiano', goals: 5, time: 'Brasil', icon: 'assets/img/brasil.png' },
      { name: 'Mariano', goals: 5, time: 'Inglaterra', icon: 'assets/img/inglaterra.png' },
      { name: 'Mourão', goals: 5, time: 'Portugal', icon: 'assets/img/portugal.png' },
      { name: 'Pedro Carvalho', goals: 5, time: 'Itália', icon: 'assets/img/italia.png' },
      { name: 'Xingu', goals: 5, time: 'França', icon: 'assets/img/frança.png' },
      { name: 'Allan Titonelli', goals: 4, time: 'Inglaterra', icon: 'assets/img/inglaterra.png' },
      { name: 'Berton', goals: 4, time: 'Itália', icon: 'assets/img/italia.png' },
      { name: 'Bruno Filé', goals: 4, time: 'Portugal', icon: 'assets/img/portugal.png' },
      { name: 'Caio Assad', goals: 4, time: 'Itália', icon: 'assets/img/italia.png' },
      { name: 'Ginho', goals: 4, time: 'Inglaterra', icon: 'assets/img/inglaterra.png' },
      { name: 'Hugo Sillero', goals: 4, time: 'Uruguai', icon: 'assets/img/uruguai.png' },
      { name: 'Muniz', goals: 4, time: 'Espanha', icon: 'assets/img/espanha.png' },
      { name: 'Paura', goals: 4, time: 'Uruguai', icon: 'assets/img/uruguai.png' },
      { name: 'Pinna', goals: 4, time: 'Alemanha', icon: 'assets/img/alemanha.png' },
      { name: 'Renato Tostes', goals: 4, time: 'Uruguai', icon: 'assets/img/uruguai.png' },
      { name: 'Victor Careca', goals: 4, time: 'Argentina', icon: 'assets/img/argentina.png' },
      { name: 'Vitor VZ', goals: 4, time: 'Argentina', icon: 'assets/img/argentina.png' },
      { name: 'Benito', goals: 3, time: 'Itália', icon: 'assets/img/italia.png' },
      { name: 'Diego Blois', goals: 3, time: 'Uruguai', icon: 'assets/img/uruguai.png' },
      { name: 'Edson Ferreira', goals: 3, time: 'França', icon: 'assets/img/frança.png' },
      { name: 'Eduardo Menezes', goals: 3, time: 'Inglaterra', icon: 'assets/img/inglaterra.png' },
      { name: 'Flavinho', goals: 3, time: 'Argentina', icon: 'assets/img/argentina.png' },
      { name: 'Gabriel Palmieri', goals: 3, time: 'Alemanha', icon: 'assets/img/alemanha.png' },
      { name: 'Jorge Martins', goals: 3, time: 'Brasil', icon: 'assets/img/brasil.png' },
      { name: 'Leco', goals: 3, time: 'Espanha', icon: 'assets/img/espanha.png' },
      { name: 'Rafael Harduim', goals: 3, time: 'México', icon: 'assets/img/mexico.png' },
      { name: 'Telles', goals: 3, time: 'Brasil', icon: 'assets/img/brasil.png' },
      { name: 'Thiago Pinheiro', goals: 3, time: 'Argentina', icon: 'assets/img/argentina.png' },
      { name: 'Thomaz', goals: 3, time: 'Holanda', icon: 'assets/img/holanda.png' },
      { name: 'Almiro', goals: 2, time: 'França', icon: 'assets/img/frança.png' },
      { name: 'Belladonna', goals: 2, time: 'Argentina', icon: 'assets/img/argentina.png' },
      { name: 'Bruno Troia', goals: 2, time: 'Holanda', icon: 'assets/img/holanda.png' },
      { name: 'Francisco N.', goals: 2, time: 'Espanha', icon: 'assets/img/espanha.png' },
      { name: 'Fred Gallo', goals: 2, time: 'Itália', icon: 'assets/img/italia.png' },
      { name: 'Jonas', goals: 2, time: 'Holanda', icon: 'assets/img/holanda.png' },
      { name: 'Léo Novarino', goals: 2, time: 'Inglaterra', icon: 'assets/img/inglaterra.png' },
      { name: 'Leonardo Py', goals: 2, time: 'Espanha', icon: 'assets/img/espanha.png' },
      { name: 'Lucas Figueiredo', goals: 2, time: 'Brasil', icon: 'assets/img/brasil.png' },
      { name: 'Max Oliveira', goals: 2, time: 'Holanda', icon: 'assets/img/holanda.png' },
      { name: 'Minha Joia', goals: 2, time: 'Brasil', icon: 'assets/img/brasil.png' },
      { name: 'Parrilha', goals: 2, time: 'Alemanha', icon: 'assets/img/alemanha.png' },
      { name: 'Pimentel', goals: 2, time: 'México', icon: 'assets/img/mexico.png' },
      { name: 'Rodrigo Pinheiro', goals: 2, time: 'Argentina', icon: 'assets/img/argentina.png' },
      { name: 'Angelo Russo', goals: 1, time: 'Portugal', icon: 'assets/img/portugal.png' },
      { name: 'Breno', goals: 1, time: 'México', icon: 'assets/img/mexico.png' },
      { name: 'Bruno Fiuza', goals: 1, time: 'Holanda', icon: 'assets/img/holanda.png' },
      { name: 'Capelli', goals: 1, time: 'Itália', icon: 'assets/img/italia.png' },
      { name: 'Caroço', goals: 1, time: 'Argentina', icon: 'assets/img/argentina.png' },
      { name: 'Guilherme Amaral', goals: 1, time: 'Espanha', icon: 'assets/img/espanha.png' },
      { name: 'Igor Natário', goals: 1, time: 'Inglaterra', icon: 'assets/img/inglaterra.png' },
      { name: 'João Alberto', goals: 1, time: 'Holanda', icon: 'assets/img/holanda.png' },
      { name: 'Léo Canena', goals: 1, time: 'Portugal', icon: 'assets/img/portugal.png' },
      { name: 'LF Pai Novo', goals: 1, time: 'Italia', icon: 'assets/img/italia.png' },
      { name: 'Manarte', goals: 1, time: 'Inglaterra', icon: 'assets/img/inglaterra.png' },
      { name: 'Messias', goals: 1, time: 'México', icon: 'assets/img/mexico.png' },
      { name: 'Rico', goals: 1, time: 'França', icon: 'assets/img/frança.png' },
      { name: 'Rodrigo Saramago', goals: 1, time: 'Alemanha', icon: 'assets/img/alemanha.png' },
      { name: 'Rogerio Cordeiro', goals: 1, time: 'Argentina', icon: 'assets/img/argentina.png' },
      { name: 'Sigilião', goals: 1, time: 'Italia', icon: 'assets/img/italia.png' },
      { name: 'Vitor Coreixas', goals: 1, time: 'França', icon: 'assets/img/frança.png' },
      { name: 'Zambrotti', goals: 1, time: 'Brasil', icon: 'assets/img/brasil.png' },
    ];

/** Goleiros menos vazados (gols sofridos). A página da categoria ordena: menos gols primeiro, empate em ordem alfabética. */
export const GOLEIROS_SERIE_A: Goleiro[] = [
      {
        name: 'Luizinho Jansen',
        goalsConceded: 67,
        time: 'Alemanha',
        icon: 'assets/img/alemanha.png'
      },
      {
        name: 'Somália',
        goalsConceded: 70,
        time: 'Argentina',
        icon: 'assets/img/argentina.png'
      },
      {
        name: 'Enzo Merecci',
        goalsConceded: 73,
        time: 'Brasil',
        icon: 'assets/img/brasil.png'
      },
      {
        name: 'Lucas Milward',
        goalsConceded: 65,
        time: 'Espanha',
        icon: 'assets/img/espanha.png'
      },
      {
        name: 'Gilmar',
        goalsConceded: 64,
        time: 'França',
        icon: 'assets/img/frança.png'
      },
      {
        name: 'Markito',
        goalsConceded: 71,
        time: 'Holanda',
        icon: 'assets/img/holanda.png'
      },
      {
        name: 'Bacon',
        goalsConceded: 60,
        time: 'Inglaterra',
        icon: 'assets/img/inglaterra.png'
      },
      {
        name: 'Magela',
        goalsConceded: 62,
        time: 'Itália',
        icon: 'assets/img/italia.png'
      },
      {
        name: 'João Victor',
        goalsConceded: 54,
        time: 'México',
        icon: 'assets/img/mexico.png'
      },
      {
        name: 'Matheus Merecci',
        goalsConceded: 93,
        time: 'Portugal',
        icon: 'assets/img/portugal.png'
      },
      {
        name: 'Thomás',
        goalsConceded: 48,
        time: 'Uruguai',
        icon: 'assets/img/uruguai.png'
      }
    ];
