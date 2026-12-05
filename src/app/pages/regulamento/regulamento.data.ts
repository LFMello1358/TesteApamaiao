// Regulamento APAMAIÃO 2026 em HTML, extraído de assets/img/REGULAMENTO APAMAIA 2026 FINAL - 02022026.pdf.
// Texto fiel ao PDF: só foram desfeitas quebras de linha e hifenizações do PDF (e o trecho com letras espaçadas do 5.1.1.1).
// A numeração (inclusive repetições como 6.2.1 e 6.4) é a do documento original. Gerado por script; edite com cuidado.

export interface BlocoRegra {
  tipo: 'p' | 'li';
  texto: string;
  /** "Parágrafo único", "PENALIDADE", "§ 1º", "Obs." ... (aparece em destaque antes do texto) */
  rotulo?: string;
}

export interface ItemRegra {
  /** âncora (#art-2-2-1-3) */
  id: string;
  numero: string;
  /** página do PDF original */
  pagina: number;
  /** quando o item é só um título de seção (ex.: 2.3 DA SEMIFINAL) */
  subtitulo?: string;
  blocos: BlocoRegra[];
}

export interface CapituloRegra {
  id: string;
  numero: string;
  titulo: string;
  pagina: number;
  itens: ItemRegra[];
}

export const REGULAMENTO_TITULO = ["REGULAMENTO APAMAIÃO 2026","CAMPEONATO AUGUSTO CÉSAR DE BARROS SILVA","AUGUSTO – A LENDA"] as const;

export const REGULAMENTO_PDF = 'assets/img/REGULAMENTO APAMAIA 2026 FINAL - 02022026.pdf';
export const REGULAMENTO_PAGINAS = 24;

export const REGULAMENTO: CapituloRegra[] = [
  {
    "id": "preambulo",
    "numero": "",
    "titulo": "Preâmbulo",
    "pagina": 1,
    "itens": [
      {
        "id": "preambular-1",
        "numero": "Preambular 1",
        "pagina": 1,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O presente regulamento servirá de base para as diretrizes que deverão ser seguidas em 2026 e posteriormente após a implantação em data determinada para realização da AGE da APAMAIA em 2026, de manutenção e organização do “Campeonato de Futebol”, incluídos no item “A” do Edital de Convocação e somente poderão ser modificadas, por cada diretoria anual empossada, nos exatos termos do que for votado em AGE e com a devida modificação do Estatuto da Apamaia, para inclusão de tais diretrizes, concedendo ao Presidente da APAMAIA o poder de veto em modificações de clausula pelas diretorias empossadas. No caso de veto, ficará valendo a clausula originária do Regulamento de 2026, que é o regulamento inicial e valido para todos os fins."
          }
        ]
      },
      {
        "id": "preambular-2",
        "numero": "Preambular 2",
        "pagina": 1,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O “Campeonato de Futebol”, será independente administrativamente da APAMAIA, dirigido por 4 ou 5 diretores de cada categoria (A e B) e um Diretor Geral em cada categoria(que somente será o voto de desempate nas questões discutidas), as decisões a serem tomadas serão feitas exclusivamente por tais diretores de Futebol empossados sempre no final de cada campeonato para a gerencia do campeonato do ano seguinte, sem que tais decisões sejam levadas para qualquer assembleia da APAMAIA, que não terá qualquer ingerência administrativa no campeonato e somente em relação ao futebol, sendo que as finanças serão geridas e contabilizadas pela Diretoria empossada da APAMAIA, não recaindo qualquer responsabilidade financeira sobre os diretores de futebol, por conta da autonomia ora informada. As regras estabelecidas, retificadas ou ratificadas anualmente serão obrigatoriamente colocadas publicamente juntamente com a lista de inscritos para o campeonato que se inicia, no site oficial que estiver operante na época. Tais regras serão feitas pela diretoria empossada para o ano do campeonato e serão aprovadas após a chancela do presidente da APAMAIA"
          }
        ]
      },
      {
        "id": "preambular-3",
        "numero": "Preambular 3",
        "pagina": 1,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Pais de ex-alunos e atletas participantes, não terão direito a voto perante assembleia geral ordinária ou extraordinária da APAMAIA, já que o estatuto da APAMAIA não prevê a qualidade de pai de ex-aluno, ex-aluno ou convidado, , como membro, além de que os valores pagos são utilizados exclusivamente para a manutenção e despesas administrativas e operacionais do campeonato."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-1",
    "numero": "1",
    "titulo": "DA TEMPORADA",
    "pagina": 1,
    "itens": [
      {
        "id": "art-1-1",
        "numero": "1.1",
        "pagina": 1,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A temporada 2026 será disputado em módulo único dividido em duas fases."
          }
        ]
      },
      {
        "id": "art-1-1-1",
        "numero": "1.1.1",
        "pagina": 2,
        "blocos": [
          {
            "tipo": "p",
            "texto": "CAMPEONATO DISPUTADO EM DUAS FASES;"
          }
        ]
      }
    ]
  },
  {
    "id": "cap-2",
    "numero": "2",
    "titulo": "DO CAMPEONATO",
    "pagina": 2,
    "itens": [
      {
        "id": "sub-2-1",
        "numero": "2.1",
        "pagina": 2,
        "subtitulo": "Distribuição de Equipes por Categoria",
        "blocos": []
      },
      {
        "id": "art-2-1-1",
        "numero": "2.1.1",
        "pagina": 2,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O certame, referente ao ano em exercício, será disputado por 11 (onze) equipes na Categoria A e 11 (onze) equipes na Categoria B, as quais se enfrentarão durante as fases previstas pelo presente regulamento, contando com um goleiro e dez atletas de linha (7 jogadores e 3 reservas)."
          }
        ]
      },
      {
        "id": "art-2-1-2",
        "numero": "2.1.2",
        "pagina": 2,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Cada equipe, das categorias A e B, deverá ter um atleta como capitão, QUE NÃO PODERÁ SER DIRETOR DE FUTEBOL E SOMENTE ESSE ATLETA PODERÁ SE DIRIGIR AO ARBITRO, que deverá ser identificado com uma tarja fixada em um dos braços, de cor diferente do uniforme, devendo se for expulso ou tiver que deixar o campo de jogo por lesão, determinar um novo capitão, entregando-lhe a braçadeira."
          }
        ]
      },
      {
        "id": "art-2-1-3",
        "numero": "2.1.3",
        "pagina": 2,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A primeira faixa, será disponibilizada para cada time de forma gratuita, a perda da faixa, deverá ser imediatamente informada a diretoria pelo representante e será cobrado o valor da reposição ao time que perdeu a faixa, devendo ser quitada até o jogo imediatamente posterior a entrega da faixa substituída."
          }
        ]
      },
      {
        "id": "art-2-1-4",
        "numero": "2.1.4",
        "pagina": 2,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A falta da faixa no dia do jogo, não impedirá a participação do atleta, mas fará com que o representante do time já inicie a partida com um cartão amarelo, para todos os fins."
          }
        ]
      },
      {
        "id": "sub-2-2",
        "numero": "2.2",
        "pagina": 2,
        "subtitulo": "Campeonato disputado em duas fases",
        "blocos": []
      },
      {
        "id": "sub-2-2-1",
        "numero": "2.2.1",
        "pagina": 2,
        "subtitulo": "DA PRIMEIRA FASE DO CAMPEONATO",
        "blocos": []
      },
      {
        "id": "art-2-2-1-1",
        "numero": "2.2.1.1",
        "pagina": 2,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A primeira fase do campeonato será disputada em 3 (TRÊS) turnos, com as equipes jogando entre si."
          }
        ]
      },
      {
        "id": "art-2-2-1-2",
        "numero": "2.2.1.2",
        "pagina": 2,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A equipe CAMPEÃ de cada turno, em ambas as categorias, receberá uma bonificação de 3 (três) pontos a serem adicionados ao seu respectivo total de pontos ganhos (TPG)."
          }
        ]
      },
      {
        "id": "art-2-2-1-3",
        "numero": "2.2.1.3",
        "pagina": 2,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A equipe VICE-CAMPEÃ de cada turno, em ambas as categorias, receberá uma bonificação de 1 (um) ponto a ser adicionado ao seu respectivo TPG."
          }
        ]
      },
      {
        "id": "art-2-2-1-4",
        "numero": "2.2.1.4",
        "pagina": 2,
        "blocos": [
          {
            "tipo": "p",
            "texto": "As equipes CAMPEÃS E VICE-CAMPEÃS de cada turno, em ambas as categorias, serão premiadas com medalhas."
          }
        ]
      },
      {
        "id": "sub-2-2-2",
        "numero": "2.2.2",
        "pagina": 2,
        "subtitulo": "DA SEGUNDA FASE DO CAMPEONATO",
        "blocos": []
      },
      {
        "id": "art-2-2-2-1",
        "numero": "2.2.2.1",
        "pagina": 3,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Ao término da primeira fase, classificar-se-ão para a fase seguinte (2ª fase), as 8 (oito) equipes com maior TPG, em suas respectivas categorias."
          }
        ]
      },
      {
        "id": "art-2-2-2-2",
        "numero": "2.2.2.2",
        "pagina": 3,
        "blocos": [
          {
            "tipo": "p",
            "texto": "As três últimas equipes no TPG, em sua respectiva categoria, não disputarão a segunda fase do certame."
          }
        ]
      },
      {
        "id": "art-2-2-2-3",
        "numero": "2.2.2.3",
        "pagina": 3,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Os cruzamentos entre as equipes na segunda fase do certame serão definidos mediante os seguintes critérios:"
          }
        ]
      },
      {
        "id": "art-2-2-2-3-1",
        "numero": "2.2.2.3.1",
        "pagina": 3,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A equipe com o maior TPG conquistado durante a primeira fase, em sua respectiva categoria, estará classificada em primeiro lugar e jogará sempre em vantagem, nas fases subsequentes, contra a equipe de menor TPG dentre as oito classificadas. Ex. 1ª x 8ª (Primeira Classificada contra Oitava Classificada); 2ª x 7ª; 3ª x 6ª e 4ª x 5ª."
          }
        ]
      },
      {
        "id": "art-2-2-2-3-2",
        "numero": "2.2.2.3.2",
        "pagina": 3,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Na segunda fase, as equipes se enfrentarão em dois jogos. A equipe com o maior TPG, obtido na primeira fase, entrará na disputa com a vantagem de dois empates ou de uma derrota e uma vitória pela mesma diferença no placar."
          },
          {
            "tipo": "p",
            "texto": "Na hipótese de empate, nos dois jogos, classificar-se-ão para a próxima fase as equipes com o maior TPG ao longo da primeira fase, suas respectivas categorias.",
            "rotulo": "Obs."
          }
        ]
      },
      {
        "id": "sub-2-3",
        "numero": "2.3",
        "pagina": 3,
        "subtitulo": "DA SEMIFINAL",
        "blocos": []
      },
      {
        "id": "art-2-3-1",
        "numero": "2.3.1",
        "pagina": 3,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Classificar-se-ão para a fase semifinal, as 4 (quatro) equipes vencedoras dos confrontos da segunda fase."
          }
        ]
      },
      {
        "id": "art-2-3-2",
        "numero": "2.3.2",
        "pagina": 3,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Essa fase será disputada, em dois jogos, adotando-se os mesmos critérios estabelecidos no item 2.2.2.3.1 do presente regulamento."
          }
        ]
      },
      {
        "id": "sub-2-4",
        "numero": "2.4",
        "pagina": 3,
        "subtitulo": "DA FINAL",
        "blocos": []
      },
      {
        "id": "art-2-4-1",
        "numero": "2.4.1",
        "pagina": 3,
        "blocos": [
          {
            "tipo": "p",
            "texto": "As equipes vencedoras dos confrontos da fase semifinal classificar-se-ão para a fase final do campeonato."
          }
        ]
      },
      {
        "id": "art-2-4-2",
        "numero": "2.4.2",
        "pagina": 3,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A equipe com o maior TPG, obtido na primeira fase, entrará na disputa com a vantagem de dois empates ou de uma derrota e uma vitória pela mesma diferença no placar."
          }
        ]
      },
      {
        "id": "art-2-4-3",
        "numero": "2.4.3",
        "pagina": 3,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A disputa pelo terceiro lugar será feita em única partida. Entrará com a vantagem do empate, a equipe com o melhor TPG."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-3",
    "numero": "3",
    "titulo": "DOS CRITÉRIOS DE DESEMPATE",
    "pagina": 4,
    "itens": [
      {
        "id": "art-3-1",
        "numero": "3.1",
        "pagina": 4,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Na hipótese de empate no TPG e dos turnos, ao final da primeira fase, serão adotados os seguintes critérios para efeito de desempate, inclusive nas fases subsequentes:"
          },
          {
            "tipo": "li",
            "texto": "1° - Maior número de vitórias;"
          },
          {
            "tipo": "li",
            "texto": "2° - Melhor saldo de gols;"
          },
          {
            "tipo": "li",
            "texto": "3° - Menor número de WO;"
          },
          {
            "tipo": "li",
            "texto": "4º - Maior número de gols pró;"
          },
          {
            "tipo": "li",
            "texto": "5º - Menor número de cartões vermelhos na primeira fase;"
          },
          {
            "tipo": "li",
            "texto": "6º - Menor número de cartões amarelos na primeira fase;"
          },
          {
            "tipo": "li",
            "texto": "7° - Menor número de gols sofridos;"
          },
          {
            "tipo": "li",
            "texto": "8º - Confronto direto entre as equipes nos três turnos da primeira fase;"
          },
          {
            "tipo": "li",
            "texto": "9º - Sorteio."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-4",
    "numero": "4",
    "titulo": "DAS DISPOSIÇÕES GERAIS",
    "pagina": 4,
    "itens": [
      {
        "id": "art-4-1",
        "numero": "4.1",
        "pagina": 4,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Em qualquer fase, a vitória vale três pontos e o empate um ponto."
          }
        ]
      },
      {
        "id": "art-4-2",
        "numero": "4.2",
        "pagina": 4,
        "blocos": [
          {
            "tipo": "p",
            "texto": "As partidas serão divididas em dois tempos distintos de 25 (vinte e cinco) minutos, com 1 (um) minuto de intervalo."
          }
        ]
      },
      {
        "id": "art-4-3",
        "numero": "4.3",
        "pagina": 4,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O horário de início das partidas será O ESTABELECIDO PELA TABELA OFICIAL LANÇADA NO SITE (Único Canal oficial do campeonato) https://campeonatoapamaia.com e/ou no grupo de whatsApp de representantes das respectivas categorias A e B."
          }
        ]
      },
      {
        "id": "art-4-4",
        "numero": "4.4",
        "pagina": 4,
        "blocos": [
          {
            "tipo": "p",
            "texto": "As equipes e o árbitro devem respeitar os horários estabelecidos para o início dos jogos."
          }
        ]
      },
      {
        "id": "art-4-5",
        "numero": "4.5",
        "pagina": 4,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Na hipótese das equipes não possuírem no horário previsto para o início das partidas, em sua respectiva categoria, o número mínimo de atletas (5 (cinco) atletas de linha e 1 (um) goleiro, estas poderão dispor do tempo de tolerância de, no máximo, 5 (cinco) minutos."
          },
          {
            "tipo": "p",
            "texto": "O arbitro sinalizará com um apito para início da contagem de tempo dos 5 (cinco) minutos. Ao término o mesmo dará outro apito indicando o término da contagem e consequente término da partida.",
            "rotulo": "PARAGRAFO ÚNICO"
          }
        ]
      },
      {
        "id": "art-4-6",
        "numero": "4.6",
        "pagina": 4,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Os atletas da categoria B NÃO poderão ser utilizados para completar a categoria A (Dobra)."
          }
        ]
      },
      {
        "id": "art-4-7",
        "numero": "4.7",
        "pagina": 5,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O atleta para atuar deverá estar em dia com suas obrigações financeiras com o campeonato. Entende-se para isso:"
          },
          {
            "tipo": "li",
            "texto": "O atleta que estiver inadimplente no dia 10 de cada mês estará suspenso da rodada posterior a essa data, excetuando-se os meses de maio e outubro, os quais a data limite será, respectivamente 12 e 11."
          },
          {
            "tipo": "li",
            "texto": "Para estar apto nas rodadas seguintes, o atleta deverá efetuar o pagamento até a sexta-feira da semana subsequente a data limite de pagamento."
          },
          {
            "tipo": "li",
            "texto": "A primeira falta por inadimplência será contabilizada normalmente. Em caso de reincidência, as faltas serão contabilizadas em dobro."
          },
          {
            "tipo": "li",
            "texto": "Caso o atleta esteja suspenso e inadimplente, ele somente cumprirá a suspensão a partir do momento que estiver apto financeiramente para jogar."
          },
          {
            "tipo": "p",
            "texto": "A UTILIZAÇÃO INDEVIDA SERÁ PUNIDA COM A PERDA DOS PONTOS. CASO A EQUIPE TENHA PERDIDO PERDERÁ UM PONTO NO TURNO. O ATLETA SERÁ PUNIDO COM 2 OU MAIS JOGOS A CRITÉRIO DA DIRETORIA.",
            "rotulo": "PENALIDADE"
          }
        ]
      }
    ]
  },
  {
    "id": "cap-5",
    "numero": "5",
    "titulo": "DO NÃO COMPARECIMENTO DE ATLETAS",
    "pagina": 5,
    "itens": [
      {
        "id": "art-5-1",
        "numero": "5.1",
        "pagina": 5,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Na hipótese de partida não realizada, pelo não comparecimento do número mínimo de atletas de uma das equipes, será confirmado o resultado de WO e o resultado a ser computado a favor da equipe que compareceu será de 6 x 0. Os gols serão computados para as equipes, e aos goleiros, mas não para os atletas da equipe vencedora."
          }
        ]
      },
      {
        "id": "art-5-1-1",
        "numero": "5.1.1",
        "pagina": 5,
        "blocos": [
          {
            "tipo": "p",
            "texto": "No intuito de se prevenir a ocorrência de partidas não realizadas pelo não comparecimento do número mínimo de atletas, será facultada a possibilidade de se utilizar, excepcionalmente, a lista de espera de jogadores, podendo “recrutar” até dois atletas da lista de espera para completar, o número de 7 jogadores de linha, fazendo com que os times joguem completos."
          }
        ]
      },
      {
        "id": "art-5-1-1-1",
        "numero": "5.1.1.1",
        "pagina": 5,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Para tal fato, as escolhas dos atletas da lista de espera serão balizadas pelo conceito (categoria B) dos jogadores ausentes. Utilizando o seguinte critério, os 2 jogadores BY a serem utilizados deverão ser com conceito de letra, sendo utilizados os atletas by com conceito inferior ao menor conceito entre os ausentes da equipe, para aquela partida, caso o menor conceito dos ausentes seja a letra “P”, poderá utilizar um jogador de conceito igual"
          }
        ]
      },
      {
        "id": "art-5-1-1-2",
        "numero": "5.1.1.2",
        "pagina": 6,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Na categoria A, Em caso de 4 desfalques, poderão convocar um atleta de nota até 7,55 (Flex 2) da lista de espera. Em caso de 5 ou mais desfalques, poderão chamar um atleta com nota inferior à 7,80 (Flex 1) e outro inferior à 7,55 (Flex 2)."
          }
        ]
      },
      {
        "id": "art-5-1-1-3",
        "numero": "5.1.1.3",
        "pagina": 6,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Para que a utilização deste dispositivo seja efetivada, as respectivas diretorias, categoria A e categoria B, deverão ser notificadas até 2 (duas) horas impreterivelmente e de forma expressa, devendo ser informada a inclusão no grupo de WhatsApp dos representes/diretoria antes do início das partidas em questão."
          },
          {
            "tipo": "p",
            "texto": "Fica sob a responsabilidade dos representantes das equipes, o acionamento dos atletas da lista de espera. As diretorias não se responsabilizarão pela ausência de jogadores disponíveis para a eventualidade que o item 5.1.1. se refere.",
            "rotulo": "PARAGRAFO ÚNICO"
          }
        ]
      },
      {
        "id": "art-5-2",
        "numero": "5.2",
        "pagina": 6,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A equipe derrotada por WO também perderá mais três pontos no turno, quantas forem às derrotas registradas por esse motivo."
          }
        ]
      },
      {
        "id": "sub-5-3",
        "numero": "5.3",
        "pagina": 6,
        "subtitulo": "Não comparecimento de goleiros",
        "blocos": []
      },
      {
        "id": "art-5-3-1",
        "numero": "5.3.1",
        "pagina": 6,
        "blocos": [
          {
            "tipo": "p",
            "texto": "As equipes da Categoria A e B poderão utilizar, em caso de necessidade, um atleta designado pela Direção, através de lista formal previamente disponibilizada pelo diretor de goleiros com critério de conceitos, como goleiro reserva (goleiro by). Fica sob a responsabilidade dos representantes das equipes, o acionamento a tempo de utilização do goleiro by para a partida. Este contato deverá ser feito diretamente ao Diretor de goleiro."
          }
        ]
      },
      {
        "id": "art-5-3-1-1",
        "numero": "5.3.1.1",
        "pagina": 6,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Caso não o façam, os goleiros by na categoria A e B serão os jogadores de linha;"
          }
        ]
      },
      {
        "id": "art-5-3-1-2",
        "numero": "5.3.1.2",
        "pagina": 6,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O goleiro suspenso só poderá ser substituído de acordo com os critérios abaixo:"
          },
          {
            "tipo": "li",
            "texto": "Categoria A – Pelo goleiro by de nota da categoria inferior à sua nota."
          },
          {
            "tipo": "li",
            "texto": "Categoria B – Pelo goleiro by de conceito da categoria inferior à sua nota."
          },
          {
            "tipo": "p",
            "texto": "A UTILIZAÇÃO INDEVIDA SERÁ PUNIDA COM A PERDA DOS PONTOS. CASO A EQUIPE TENHA PERDIDO PERDERÁ UM PONTO NO TURNO.",
            "rotulo": "PENALIDADE"
          }
        ]
      },
      {
        "id": "art-5-4",
        "numero": "5.4",
        "pagina": 7,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O goleiro by não poderá ser acionado, após o início da partida, sob nenhuma hipótese, devendo o goleiro titular, ser substituído por um atleta de linha;"
          }
        ]
      },
      {
        "id": "art-5-5",
        "numero": "5.5",
        "pagina": 7,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Após o início da partida com goleiro by o mesmo não poderá ser substituído pelo goleiro titular da equipe."
          }
        ]
      },
      {
        "id": "art-5-6",
        "numero": "5.6",
        "pagina": 7,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Se uma das equipes se ausentar em qualquer partida da segunda fase estará automaticamente eliminada do campeonato."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-6",
    "numero": "6",
    "titulo": "DA SUBSTITUIÇÃO DE ATLETAS NAS EQUIPES",
    "pagina": 7,
    "itens": [
      {
        "id": "art-6-1",
        "numero": "6.1",
        "pagina": 7,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A substituição de atletas apenas pode ser realizada até o final da primeira fase do campeonato de acordo com o item 6.2 e 6.3. Caso o atleta complete a 9ª (nona) falta OU SUA PROPORCIONALIDADE CONFORME PARAGRAFO UNICO ABAIXO ao longo da primeira fase do campeonato, a substituição dele deverá ser solicitada pelo representante da equipe à Direção do Campeonato."
          },
          {
            "tipo": "p",
            "texto": "O número de faltas máxima dos atletas seguirá a seguinte regra de proporcionalidade: Para atletas que iniciarem o campeonato na escolha dos times 9 (nove) faltas, para atletas que entrarem em substituição no decorrer do se segundo turno 6 (seis) faltas e para atletas que entrarem em substituição no decorrer do terceiro turno 3 (três) faltas, sendo certo que da mesma forma será obedecida a proporcionalidade no decorrer do terceiro turno, caso o atleta seja substituído até a 5ª rodada terá direito a 3 (três) faltas, após a 5ª rodada terá direito a 2 (duas) faltas, caso o atleta ultrapasse o limite de faltas na ultima rodada do terceiro turno, , a diretoria de forma soberana deverá indicar novo atleta para substituir e ser inscrito na fase de mata-mata, utilizando os critérios adotados no item 5.1.1.1, não sendo assim, mais permitido uma equipe ficar com menos um jogador para fase final.",
            "rotulo": "Parágrafo Único"
          }
        ]
      },
      {
        "id": "art-6-1-1",
        "numero": "6.1.1",
        "pagina": 7,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O atleta seguirá responsável financeiramente pelas rodadas enquanto estiver presente no campeonato. Caso o time não efetue a troca imediatamente, o atleta a ser substituído deverá sinalizar à diretoria para que não seja cobrado pelas rodadas a seguir."
          },
          {
            "tipo": "p",
            "texto": "Os goleiros que excederem ao limite de faltas deverão ser substituídos por um dos goleiros by de sua categoria."
          }
        ]
      },
      {
        "id": "art-6-2",
        "numero": "6.2",
        "pagina": 7,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O ATLETA QUE VIER A SER SUBSTITUÍDO EM QUALQUER HIPÓTESE, SOMENTE PODERÁ RETORNAR AO CAMPEONATO NO ANO SEGUINTE E SE ESTIVER DISPONÍVEL NA LISTA DE ESPERA."
          }
        ]
      },
      {
        "id": "art-6-2-1",
        "numero": "6.2.1",
        "pagina": 8,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O ATLETA QUE VIER A SE DESLIGAR DA SUA EQUIPE, SEJA POR QUALQUER MOTIVO (EX: SAUDE, CONTUSÃO, INSATISFAÇÃO, ETC.) DEVERÁ INFORMAR IMEDIATAMENTE A DIRETORIA, ASSIM COMO SEU REPRESENTANTE, QUE DEVERÁ INFORMAR O DESLIGAMENTO À DIRETORIA E INDICAR O SUBSTITUTO ATÉ A SEGUNDA PARTIDA APÓS O DESLIGAMENTO EFETIVO, SOB PENA DA SUBSTITUIÇÃO SER FEITA PELA DIRETORIA. NÃO PODERÁ A EQUIPE CONTINUAR COM O PAGAMENTO DO ATLETA QUE SE DESLIGOU EVITANDO A SUA SUBSTITUIÇÃO NAQUELE MOMENTO PARA AGUARDAR SEJA ESTOURADO O NUMERO DE FALTAS, SOB PENA DE PERDER 3(TRES) PONTOS NO RANKING GERAL."
          }
        ]
      },
      {
        "id": "art-6-2-1-2",
        "numero": "6.2.1",
        "pagina": 8,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O ATLETA QUE SE DESLIGAR VOLUNTARIAMENTE DE SUA EQUIPE, PODERÁ SER ALOCADO NA LISTA DE ESPERA PARA O ANO SUBSEQUENTE, NÃO PODENDO EM QUALQUER HIPÓTESE RETORNAR AO CAMPEONATO NO ANO DE SEU DESLIGAMENTO."
          }
        ]
      },
      {
        "id": "art-6-2-2",
        "numero": "6.2.2",
        "pagina": 8,
        "blocos": [
          {
            "tipo": "p",
            "texto": "FICA ESTABELECIDO QUE NO CASO DE FORÇA MAIOR A CRITERIO DA DIRETORIA E/OU POR SOLICITAÇÃO DA DIREÇÃO DO COLEGIO, AS PARTIDAS QUE FOREM ADIADAS DA SUA DATA ESTABELECIDA INICIALMENTE QUANDO DA DISPONIBILIZAÇÃO DA TABELA NO SITE OFICIAL DO CAMPEONATO, TERÃO NOVA DATA DESIGNADA A CRITÉRIO EXCLUSIVO DA DIRETORIA DE ESPORTES, QUE DESIGNARÁ NOVA DATA INDEPENDENTEMENTE DE SOLICITAÇÕES DE DATAS DAS EQUIPES ENVOLVIDAS E NA NOVA DATA DESIGNADA QUALQUER FALTA DE ATLETA NÃO SERÁ COMPUTADA PARA FINS DO LIMITE DE FALTAS PARA EXCLUSÃO DO ATLETA."
          }
        ]
      },
      {
        "id": "sub-6-3",
        "numero": "6.3",
        "pagina": 8,
        "subtitulo": "REGRAS PARA TROCA",
        "blocos": []
      },
      {
        "id": "art-6-3-1",
        "numero": "6.3.1",
        "pagina": 8,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O campeonato terá uma lista única de atletas com notas para Categoria A e conceitos para Categoria B atribuídos. Nesta lista constarão atletas que estão em atividade no campeonato e atletas que estão na espera:"
          }
        ]
      },
      {
        "id": "art-6-3-2",
        "numero": "6.3.2",
        "pagina": 8,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Atleta que vier a substituir um atleta que saiu do campeonato deve obrigatoriamente ter nota igual ou inferior para Categoria A e conceito igual ou inferior para Categoria B a este que deixou o campeonato."
          }
        ]
      },
      {
        "id": "art-6-3-3",
        "numero": "6.3.3",
        "pagina": 8,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Não existirá qualquer tipo de prioridade na troca, apenas a condição do item 6.3.2."
          }
        ]
      },
      {
        "id": "art-6-3-4",
        "numero": "6.3.4",
        "pagina": 8,
        "blocos": [
          {
            "tipo": "p",
            "texto": "No caso da saída de um goleiro, existirá uma tabela fornecida no início do campeonato aos Representantes contendo os goleiros aptos a substituir cada deles."
          }
        ]
      },
      {
        "id": "art-6-3-5",
        "numero": "6.3.5",
        "pagina": 9,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Qualquer troca deverá ser realizada antes da última partida da equipe na primeira fase, não podendo ser efetuada no mata-mata."
          }
        ]
      },
      {
        "id": "art-6-3-6",
        "numero": "6.3.6",
        "pagina": 9,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Caso ocorra de um atleta completar a 9ª (nona) falta ou a proporcionalidade estabelecida no parágrafo único do item 6.1, no último jogo da primeira fase, a equipe em questão perderá o poder de escolha da troca e caberá a diretoria escolher um jogador , a seu critério e na forma do artigo 5.1.1.1, para completar o plantel."
          }
        ]
      },
      {
        "id": "art-6-3-7",
        "numero": "6.3.7",
        "pagina": 9,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Caso o representante de equipe não indique o atleta substituto até a rodada seguinte desde que não infrinja o item 6.2 supra, a Direção do Campeonato, soberanamente, o fará, de acordo com os critérios e regras constantes no item 6.3 e seguintes."
          }
        ]
      },
      {
        "id": "art-6-4",
        "numero": "6.4",
        "pagina": 9,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A taxa de inscrição para os atletas que ingressarem ao longo do campeonato será proporcional ao número de jogos a disputar, além da obrigatória taxa da APAMAIA."
          }
        ]
      },
      {
        "id": "art-6-4-1",
        "numero": "6.4.1",
        "pagina": 9,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O atleta que sair do campeonato fará jus à devolução do valor dos jogos que faltarem, sendo que não fará jus a devolução da taxa da APAMAIA. A devolução do valor ao atleta que sai é de responsabilidade da APAMAIA ao atleta que entra. O atleta que entra só poderá atuar após o adimplemento do valor do campeonato acrescido da taxa da APAMAIA."
          }
        ]
      },
      {
        "id": "art-6-4-2",
        "numero": "6.4.2",
        "pagina": 9,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O valor devido do atleta que entra poderá ser divido no máximo ao número de meses que faltar até O FIM DO CALENDÁRIO ESTABELECIDO PARA TODOS OS ATLETAS. O atleta que entra após o fim do calendário estabelecido terá que pagar integralmente o valor devido antes de sua estreia."
          }
        ]
      },
      {
        "id": "art-6-5",
        "numero": "6.5",
        "pagina": 9,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O atleta substituído e/ou excluído deverá entregar o uniforme completo ao representante do seu time ou algum representante da diretoria."
          }
        ]
      },
      {
        "id": "art-6-6",
        "numero": "6.6",
        "pagina": 9,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A inclusão de um atleta ocorrerá automaticamente após a substituição e/ ou exclusão de outro. O NOVO ATLETA INSCRITO PODERÁ PARTICIPAR IMEDIATAMENTE, APÓS O ADIMPLEMENTO DE SUAS OBRIGAÇÕES."
          },
          {
            "tipo": "p",
            "texto": "Não será aceito qualquer tipo de justificava ou atestado médico para isenção de faltas nas duas fases. O Atleta deverá, obrigatoriamente, assinar a súmula e tem o direito de atuar no mínimo 25 (vinte e cinco) minutos do tempo regulamentar do jogo, obedecido o tempo mínimo de 15(quinze) minutos conforme regras estabelecidas nos itens 8 e incisos abaixo. Não será computado o tempo de acréscimo dado pelo árbitro na contagem do tempo mínimo, para evitar a falta.",
            "rotulo": "PARÁGRAFO ÚNICO"
          }
        ]
      },
      {
        "id": "sub-6-4",
        "numero": "6.4",
        "pagina": 10,
        "subtitulo": "DAS DISPOSIÇÕES TÉCNICAS/DISCIPLINARES",
        "blocos": []
      },
      {
        "id": "art-6-4-1-2",
        "numero": "6.4.1",
        "pagina": 10,
        "blocos": [
          {
            "tipo": "p",
            "texto": "As equipes participantes são responsáveis pelos atos praticados pelos seus atletas;"
          }
        ]
      },
      {
        "id": "art-6-4-2-2",
        "numero": "6.4.2",
        "pagina": 10,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Caberá às equipes participantes, resguardar as condições físicas e morais da equipe de arbitragem e coordenação do evento;"
          }
        ]
      },
      {
        "id": "art-6-4-3",
        "numero": "6..4.3",
        "pagina": 10,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A APAMAIA, não se responsabilizará por acidentes ocorridos com atletas, dentro ou fora do campo de jogo ou local da realização do evento;"
          },
          {
            "tipo": "p",
            "texto": "O atleta que, no AMBIENTE ESPORTIVO (local dos jogos) e campo de jogo, se manifestar de forma grosseira ou injuriosa contra membros da própria equipe ou da equipe adversária e/ou contra a equipe de arbitragem e/ou integrantes da Diretoria, além da figura do técnico na categoria A, estarão passivos de punições, mesmo ele (atleta) não participando dos jogos da rodada vigentes no dia da rodada. Serão julgados pelos artigos deste Regulamento que deverão estar relatados em súmula e/ou atos analisados pelos diretores que se encontrarem pessoalmente nos dias de jogos ou analisadas nas imagens das partidas que serão 100% gravadas e transmitidas ao vivo (Relatório da arbitragem).",
            "rotulo": "Parágrafo único"
          },
          {
            "tipo": "p",
            "texto": "Manifestar-se de forma injuriosa, grosseira ou desrespeitar o adversário, árbitros, torcedores, membros da Diretoria, além da figura do técnico na categoria A e parceiros:",
            "rotulo": "Parágrafo Primeiro"
          },
          {
            "tipo": "p",
            "texto": "Advertência e/ou suspensão por até 02(duas) partidas; e suspensão por até 10(dez) partidas em caso de reincidência.",
            "rotulo": "PENA"
          },
          {
            "tipo": "p",
            "texto": "Praticar agressão física, incluindo o item 6.4.4 abaixo, ao adversário, árbitros, mesário, representantes Diretoria, além da figura do técnico na categoria A ou qualquer outro participante do evento/Campeonato, antes, durante ou após a realização dos jogos, ainda que sem lesão corporal aparente",
            "rotulo": "Parágrafo Segundo"
          },
          {
            "tipo": "p",
            "texto": "Pena de 9(nove) jogos, com punição conjunta de não ser relacionado na lista de Atletas para o campeonato seguinte e nem constar para a lista de espera do campeonato seguinte, podendo retornar após esse período de um ano a critério da Diretoria até a Pena máxima de exclusão definitiva dos campeonatos.",
            "rotulo": "PENA"
          }
        ]
      },
      {
        "id": "art-6-4-4",
        "numero": "6.4.4",
        "pagina": 10,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O comportamento antidesportivo, bem como animosidades, agressões tentadas ou consumadas, (tais como socos, cabeçadas, joelhadas, pontapés, cusparadas, tapas, ou qualquer outro meio físico), física ou verbal, brigas, arremesso de objetos, líquidos de qualquer espécie, dentro do campo, tumultos de qualquer natureza ou incidentes que venham causar ou não a suspensão ou paralisação de jogo, independentemente de serem membros das equipes (atletas, técnicos ou afins, filhos ou convidados) contra a equipe de arbitragem, mesário, integrantes de outra equipe ou da mesma equipe ou a pessoas presentes, receberão penações de acordo com as penalidades constadas neste Regulamento."
          }
        ]
      },
      {
        "id": "art-6-4-5",
        "numero": "6.4.5",
        "pagina": 11,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A solicitação de protesto ou recurso, no caso de denuncia para penalização de um atleta, proveniente da equipe prejudicada, somente serão aceitos em única instância, em formato PDF, com a assinatura do representante da equipe, e deverão ser encaminhados no prazo máximo de 48 horas após a denúncia formalizada no grupo dos representantes. Tal solicitação deverá ser encaminhada pelo grupo de WhatsApp dos representantes com a Diretoria (Os diretores de futebol serão escolhidos nas duas categorias A e B, pelo Presidente da APAMAIA, como cargos de confiança e poderão ser trocados ao seu critério exclusivo, e o voto do Presidente da Apamaia, em caso de julgamento será de desempate, ressaltando o caso de substituição por conta de punição dos membros da diretoria, conforme item 6.4.7 abaixo) ."
          },
          {
            "tipo": "p",
            "texto": "Protestos encaminhados fora do prazo acima citado ou que não estejam de acordo com a exigência serão sumariamente rejeitados e sem validade.",
            "rotulo": "§ 1º"
          },
          {
            "tipo": "p",
            "texto": "Passados os prazos estabelecidos nos artigos anteriores, sem ter havido protesto ou recurso sobre decisões tomadas, as decisões, serão homologadas definitivamente, não cabendo outros protestos e ou recursos de qualquer ordem referente ao mesmo;",
            "rotulo": "§ 2º"
          }
        ]
      },
      {
        "id": "art-6-4-6",
        "numero": "6.4.6",
        "pagina": 11,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A diretoria assim que tomar ciência do protesto/recurso, deverá no mesmo prazo: 48(quarenta e oito) horas, realizar julgamento com decisão de maioria simples para obter a punição ou descarta-la, sendo o resultado encaminhado no grupo de representantes, que deverão fornecer o resultado apenas no grupo de seu respectivo time, ficando terminantemente proibida a divulgação em qualquer meio, seja em rede social, ou grupos diversos de mensagens, sob pena de ser responsabilizado por seus atos, civil e criminalmente, pelo vazamento de tais dados."
          }
        ]
      },
      {
        "id": "art-6-4-7",
        "numero": "6.4.7",
        "pagina": 11,
        "blocos": [
          {
            "tipo": "p",
            "texto": "No caso de punição aos membros da Diretoria que sejam atletas, o diretor em questão não poderá votar em seu próprio recurso ou protesto interposto por seu representante, devendo ser substituído pelo Diretor de Futebol da outra categoria (ou por sorteio entre os diretores da outra categoria)"
          }
        ]
      },
      {
        "id": "art-6-4-8",
        "numero": "6.4.8",
        "pagina": 11,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Outros casos omissos fora do escopo dos itens acima e, levando em conta que o campeonato da Apamaia é realizado no interior de uma instituição de ensino religioso e deve pautar pela boa conduta dos atletas envolvidos, serão resolvidos pela Diretoria e, em caso de punição, seguirá as normas acima, inclusive quanto aos protestos e recursos."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-7",
    "numero": "7",
    "titulo": "DA INTERRUPÇÃO DE JOGOS",
    "pagina": 11,
    "itens": [
      {
        "id": "art-7-1",
        "numero": "7.1",
        "pagina": 11,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Em caso de interrupção de jogos por motivos de força maior, tais como: chuvas fortes, falta de energia elétrica ou quaisquer outros motivos impeditivos para a realização dos jogos, EXCETO PELA INSUFICIÊNCIA DE ATLETAS (ÍTEM 9), os critérios a serem adotados são os seguintes:"
          }
        ]
      },
      {
        "id": "art-7-1-2",
        "numero": "7.1.2",
        "pagina": 12,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Jogo interrompido até o 13º minuto (ou o correspondente à terça parte do total do jogo): realização de novo jogo, com data a ser marcada pela Direção, podendo ocorrer, no caso, a inclusão de jogadores que não compareceram ao jogo interrompido."
          }
        ]
      },
      {
        "id": "art-7-1-3",
        "numero": "7.1.3",
        "pagina": 12,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Jogo interrompido entre o 13º e o 38° minutos: realização do restante do jogo, com o placar do momento da interrupção e com mesmos jogadores de ambos os times que participavam da partida;"
          }
        ]
      },
      {
        "id": "art-7-1-4",
        "numero": "7.1.4",
        "pagina": 12,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Jogo interrompido a partir do 38° minuto: a partida é dada como encerrada e o placar mantido com os números do momento da interrupção."
          }
        ]
      },
      {
        "id": "art-7-2",
        "numero": "7.2",
        "pagina": 12,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A impossibilidade de realização de uma partida, não impedirá que haja a partida seguinte do mesmo dia. A avaliação das condições favoráveis para a realização da partida é de responsabilidade do árbitro do jogo."
          }
        ]
      },
      {
        "id": "art-7-3",
        "numero": "7.3",
        "pagina": 12,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Caso quem der causa a esta interrupção, seja uma das equipes e/ou um dos seus atletas, esta será declarada perdedora pelo placar de 5x0 ou o placar do jogo no momento, o que for maior e haverá perda de 1 (hum) ponto no turno. A esta hipótese não se aplica os critérios descritos nos itens 7.1 e os seus subitens. Ver item 9.1."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-8",
    "numero": "8",
    "titulo": "DA UTILIZAÇÃO DE ATLETAS",
    "pagina": 12,
    "itens": [
      {
        "id": "art-8-1",
        "numero": "8.1",
        "pagina": 12,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Todo atleta que comparecer ao local da partida e assinar a súmula antes do horário previsto para o início do jogo tem a OBRIGATORIEDADE de jogar no mínimo 15 (quinze) minutos, PORÉM PODERÁ EXERCER O DIREITO de participar de 25 (vinte e cinco) minutos do jogo. A utilização do atleta, acima do tempo, a que ele tem DIREITO, fica a critério da sua equipe."
          },
          {
            "tipo": "p",
            "texto": "Caso seja impedido por sua equipe, o mesmo poderá solicitar uma observação na súmula, ao mesário responsável ou uma comunicação por escrito para a diretoria, de que foi impedido pelo representante ou outro atleta do elenco.",
            "rotulo": "Paragrafo Primeiro"
          },
          {
            "tipo": "p",
            "texto": "Devidamente comprovada a atitude pela denuncia formalizada a equipe será punida da seguinte forma: o adversário será automaticamente declarado como vencedor pelo placar de 5 x 0.",
            "rotulo": "Paragrafo Segundo"
          },
          {
            "tipo": "p",
            "texto": "Comprovada a atitude irregular acima, o representante e/ou o atleta responsável em impedir o atleta de jogar os 25 minutos que o mesmo tem direito, o infrator poderá ser advertido em primeira ocorrência e caso reincida será retirado do campeonato pela atitude antidesportiva.",
            "rotulo": "Paragrafo Terceiro"
          },
          {
            "tipo": "p",
            "texto": "Caso isso ocorra na segunda fase do campeonato, a equipe infratora é automaticamente desclassificada",
            "rotulo": "Paragrafo Quarto"
          }
        ]
      },
      {
        "id": "art-8-1-1",
        "numero": "8.1.1",
        "pagina": 13,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O Atleta que assinar a súmula e for exercer seu direito de atuar os 25 (vinte e cinco) minutos do tempo regulamentar do jogo (não será computado o tempo de acréscimo dado pelo árbitro na contagem do tempo mínimo), deverá comunicar ao seu representante sua vontade. A seu critério exclusivo, como contusão, ou qualquer outro motivo pessoal, ou a seu pedido próprio, o atleta poderá jogar o tempo mínimo obrigatório de 15 (quinze) minutos, evitando assim não ser computada falta no jogo, DEVENDO RELATAR IMEDIATAMENTE NA SUMULA QUE SUA SAÍDA ANTES DOS 25º. (VINTE E CINCO) MINUTO A QUE TEM DIREITO, SE DEU POR MOTIVO DE CONTUSÃO OU OUTRO MOTIVO PESSOAL, MAS SEM A INTERFERÊNCIA DE QUALQUER OUTRO ATLETA OU REPRESENTANTE, NA DECISÃO."
          },
          {
            "tipo": "p",
            "texto": "Caso o atleta sofra uma lesão, durante a partida, que o impossibilite de atuar o tempo mínimo previsto no item 8.1, A EQUIPE NÃO SERÁ PUNIDA, APENAS O ATLETA LEVARÁ FALTA NA PARTIDA. Excetuando, o descrito no item 7.3. Há a necessidade de notificação da lesão ao mesário, para que esta conste na súmula, conforme item 8.1.1 supra.",
            "rotulo": "PARAGRAFO PRIMEIRO"
          },
          {
            "tipo": "p",
            "texto": "O atleta que incorrer por 3 (três) vezes no mesmo turno sem atuar o tempo mínimo, TENDO COMPARECIDO E ASSINADO A SUMULA, a equipe será punida com a perda de 1 (um) ponto e o atleta além das 3 (três) faltas será punido com mais 2 (duas) faltas.",
            "rotulo": "PARAGRAFO SEGUNDO"
          }
        ]
      },
      {
        "id": "art-8-2",
        "numero": "8.2",
        "pagina": 13,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Quando do atendimento a qualquer atleta lesionado, este obrigatoriamente deverá deixar o campo de jogo por qualquer lugar do mesmo, desde que autorizado por um dos Árbitros, podendo ser substituído imediatamente, e o atleta em questão estará apto a retornar somente quando da próxima posse de bola de sua equipe e com autorização do Árbitro, exceto o goleiro que poderá continuar no jogo, sem a obrigatoriedade de ser substituído."
          }
        ]
      },
      {
        "id": "art-8-3",
        "numero": "8.3",
        "pagina": 13,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Atletas com ferimentos que estejam sangrando, não poderão permanecer no campo de jogo devendo OBRIGATORIAMENTE deixar o campo para serem medicados, podendo ser substituído imediatamente, e poderão retornar assim que o árbitro constatar que houve o atendimento e o estancamento do sangramento."
          }
        ]
      },
      {
        "id": "art-8-4",
        "numero": "8.4",
        "pagina": 13,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A SAÍDA DO ATLETA PARA ENTRADA DO SUBSTITUTO NO DECORRER DA PARTIDA, SERÁ FEITA (SAÍDA E ENTRADA) ÚNICA E EXCLUSIVAMENTE PELA GRADE ONDE FICA LOCALIZADO O MESÁRIO, NÃO PODENDO SAIR POR QUALQUER OUTRA PARTE DO CAMPO. A NÃO OBSERVAÇÃO DO LOCAL CORRETO DE SAÍDA E ENTRADA, SERÁ PUNIDA PELO ARBITRO COM CARTÃO AMARELO PARA QUE DER CAUSA AO DESCUMPRIMENTO."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-9",
    "numero": "9",
    "titulo": "DA INSUFICIÊNCIA DE ATLETAS NO DECORRER DA PARTIDA",
    "pagina": 13,
    "itens": [
      {
        "id": "art-9-1",
        "numero": "9.1",
        "pagina": 13,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A equipe que por qualquer motivo não puder chegar ao fim da partida com o número mínimo de atletas, 5 (cinco) atletas de linha e 1 (um) goleiro, será declarada perdedora, pelo placar de 5x0, ou pelo placar da partida, no momento da interrupção (o que apresentar maior saldo de gols), independentemente, do resultado até então e do tempo de jogo e a equipe em questão perderá 1 (hum) ponto no turno."
          },
          {
            "tipo": "p",
            "texto": "No caso de uma equipe não terminar uma partida por insuficiência de atletas, os atletas que tiverem ocasionado esta insuficiência, seja por cartões ou por não comparecimento no dia, receberão 2 (duas) faltas.",
            "rotulo": "PARÁGRAFO ÚNICO"
          }
        ]
      },
      {
        "id": "art-9-2",
        "numero": "9.2",
        "pagina": 14,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Os gols marcados, até a paralisação da partida, serão computados para a artilharia, bem como para os goleiros."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-10",
    "numero": "10",
    "titulo": "DAS ATRIBUIÇÕES DO MESÁRIO",
    "pagina": 14,
    "itens": [
      {
        "id": "art-10-1",
        "numero": "10.1",
        "pagina": 14,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O Mesário é o responsável pelo cumprimento do horário de início das partidas, bem como pelas bolas, súmulas dos jogos, anotação das substituições, dos cartões e pela contagem das faltas coletivas."
          }
        ]
      },
      {
        "id": "art-10-2",
        "numero": "10.2",
        "pagina": 14,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O Mesário tem o dever de alertar o árbitro sobre o horário de início dos jogos e também se uma das equipes cometer a 6ª (Sexta) falta em cada tempo de jogo."
          }
        ]
      },
      {
        "id": "art-10-3",
        "numero": "10.3",
        "pagina": 14,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Cabe ao Mesário fazer constar em relatório todas as observações pertinentes ao jogo, tais como: ausência por lesão; motivo de saída de um atleta antes de ter cumprido o tempo mínimo; reclamações tanto dos atletas ou das equipes pelo não cumprimento do tempo mínimo, ou outras questões relevantes sobre a partida."
          }
        ]
      },
      {
        "id": "art-10-3-1",
        "numero": "10.3.1",
        "pagina": 14,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Deverá ainda o mesário em atendimento ao item 8.1.1, supra, proceder ao final da partida com a devida anotação sobre a posição do atleta em relação a sua opção ou não de jogar apenas o tempo mínimo de 15(quinze) minutos, ao invés ao tempo de direito de 25(vinte e cinco) minutos, colocando na sumula, após o atleta ser questionado, se foi sua opção ou se foi determinado pelo representante ou por qualquer outro jogador de seu time, relatando inclusive o nome de quem fez a imposição."
          }
        ]
      },
      {
        "id": "art-10-4",
        "numero": "10.4",
        "pagina": 14,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Cabe ao Mesário avisar ao representante da equipe caso algum atleta não se apresente rigorosamente uniformizado. Havendo, após o aviso, a participação do atleta, estará sujeito à penalidade prevista no item 11.2, sendo o fato registrado em relatório do jogo pelo mesário."
          }
        ]
      },
      {
        "id": "art-10-5",
        "numero": "10.5",
        "pagina": 14,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Apenas as observações do árbitro da partida serão relatadas na súmula, haverá um relatório a parte para as observações do representante da equipe, se assim julgar necessário."
          }
        ]
      },
      {
        "id": "art-10-6",
        "numero": "10.6",
        "pagina": 14,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O Mesário lançará FALTA na Sumula, quando da ausência do atleta, ou quando o mesmo não jogar o tempo mínimo de 15 (quinze) minutos."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-11",
    "numero": "11",
    "titulo": "DOS UNIFORMES",
    "pagina": 14,
    "itens": [
      {
        "id": "art-11-1",
        "numero": "11.1",
        "pagina": 14,
        "blocos": [
          {
            "tipo": "p",
            "texto": "No ano de 2026, serão dois uniformes padronizados para cada equipe (calção, meia e duas camisa), o uniforme padrão para a respectiva partida será determinado conforme posição na tabela disponibilizada no site (lado esquerdo da tabela – MANDANTE – Lado direito da tabela – VISITANTE). A equipe mandante deverá utilizar o uniforme \"Escuro\" enquanto o visitante deverá utilizar o uniforme \"CLARO\". Tal denominação poderá ser consultada diretamente no site na aba \"Uniformes\". Os times podem entrar em acordo para utilização de uniformes diferentes do padrão do confronto, INFORMANDO NO NIICIO DO JOGO AO MESARIO QUE LANÇARA A DECISÃO NA SUMULA. Caso não o façam, o uniforme padrão deverá ser obedecido."
          },
          {
            "tipo": "p",
            "texto": "Caso ocorra a confecção de uniformes extras com padrão de cores diferentes dos fornecidos pela direção do campeonato, estes poderão ser utilizados desde que haja acordo entre as equipes que disputarão o jogo. Do contrário, a equipe que estiver com uniforme diferente do padrão fornecido pela diretoria será punida com a perda dos pontos da partida e, em caso de derrota, a perda de 1 (hum) ponto.",
            "rotulo": "Parágrafo único"
          }
        ]
      },
      {
        "id": "art-11-2",
        "numero": "11.2",
        "pagina": 15,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Todos os atletas (exceto os goleiros que utilizarão apenas as camisas como padrão), que alertados pelo mesário, atuarem com peças do uniforme diferentes do padrão estabelecido, sofrerão uma punição inicial de 01 (um) jogo. A falta de qualquer peça do uniforme obrigatório por parte de um atleta não suspenderá a partida, mas acarretará em punição apenas ao jogador infrator E NÃO SERÁ PERMITIDA A SUA ATUAÇÃO NA PARTIDA."
          },
          {
            "tipo": "p",
            "texto": "Caso haja insistência em jogar, haverá a perda dos pontos da partida pelo time do atleta infrator, cabendo ao representante e ao capitão do jogo fazer valer a regra e retirar o atleta infrator.",
            "rotulo": "Parágrafo Primeiro"
          },
          {
            "tipo": "p",
            "texto": "A punição é acrescida de um jogo a cada nova reincidência.",
            "rotulo": "Paragrafo Segundo"
          }
        ]
      },
      {
        "id": "art-11-3",
        "numero": "11.3",
        "pagina": 15,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O atleta que estiver sem o uniforme correto (ex: usar calção de cor diferente, camisa de cor oposta à definida para o jogo) não poderá entrar em campo ou, se já estiver jogando, será obrigado a sair imediatamente, além das punições previstas nos artigos antecedentes."
          }
        ]
      },
      {
        "id": "art-11-3-1",
        "numero": "11.3.1",
        "pagina": 15,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Caso o atleta permaneça em campo ou entre sem o uniforme regularizado, será registrado em súmula e punido com cartão amarelo por conduta antidesportiva, além das punições previstas nos artigos antecedentes."
          }
        ]
      },
      {
        "id": "art-11-3-2",
        "numero": "11.3.2",
        "pagina": 15,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Antes do início da partida, a arbitragem verificará a conformidade dos uniformes (Mandante - escuro x Visitante - claro)."
          }
        ]
      },
      {
        "id": "sub-11-4",
        "numero": "11.4",
        "pagina": 15,
        "subtitulo": "Do Goleiro",
        "blocos": []
      },
      {
        "id": "art-11-4-1",
        "numero": "11.4.1",
        "pagina": 15,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Esta punição vale para todo o certame, ou seja, não é zerada no início de um novo turno ou de uma nova fase."
          }
        ]
      },
      {
        "id": "art-11-4-2",
        "numero": "11.4.2",
        "pagina": 15,
        "blocos": [
          {
            "tipo": "p",
            "texto": "No caso da utilização de goleiros “by”, estes deverão agarrar com a camisa do campeonato, a qual pegará com o Mesário antes do jogo, devendo devolvê-la ao término da partida em questão.."
          }
        ]
      },
      {
        "id": "art-11-5",
        "numero": "11.5",
        "pagina": 16,
        "blocos": [
          {
            "tipo": "p",
            "texto": "É proibido o uso de chuteiras de travas, até mesmo as que tiverem suas travas seccionadas ou lixadas. Apenas são permitidas chuteiras tipo “society”, salão ou sem solado. O atleta será impedido de participar da partida até que modifique-a."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-12",
    "numero": "12",
    "titulo": "DAS REGRAS GERAIS",
    "pagina": 16,
    "itens": [
      {
        "id": "sub-12-1",
        "numero": "12.1",
        "pagina": 16,
        "subtitulo": "GOLEIROS",
        "blocos": []
      },
      {
        "id": "art-12-1-1",
        "numero": "12.1.1",
        "pagina": 16,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Os goleiros não poderão recepcionar com as mãos, bolas intencionalmente recuadas com os pés. Recuos com outras partes do corpo poderão ser receptados. A identificação da intenção ou não, fica a critério da interpretação do árbitro. Não poderão ser recepcionadas com as mãos pelos goleiros as bolas de cobrança de lateral."
          }
        ]
      },
      {
        "id": "art-12-1-2",
        "numero": "12.1.2",
        "pagina": 16,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A Penalidade para a recepção com as mãos pelos goleiros, de bolas recuadas intencionalmente ou por arremesso lateral, será a cobrança de tiro livre indireto contra a equipe infratora, no ponto fora da linha da grande área mais próxima de onde a infração foi cometida, com os atletas adversários respeitando a distância mínima de 8 (oito) metros da bola."
          }
        ]
      },
      {
        "id": "art-12-1-3",
        "numero": "12.1.3",
        "pagina": 16,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A reposição da bola em tiro de meta só poderá ser feita única e exclusivamente pelo goleiro. Sempre com as mãos, em no máximo 6 (seis) segundos. Exceção feita quando a bola tenha ido parar fora das dependências da escola."
          }
        ]
      },
      {
        "id": "art-12-1-4",
        "numero": "12.1.4",
        "pagina": 16,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Os goleiros, somente poderão segurar a bola com as mãos por no máximo 6 (seis) segundos, não sendo permitido que, uma vez com a bola dominada nas mãos, solte-a no chão e torne a segurá-la, sem que esta tenha tocado em outro atleta. A contagem dos 6 (seis) segundos ocorrerá assim que o goleiro tiver posse da bola, a despeito de sua posição em campo (em pé ou deitado)."
          }
        ]
      },
      {
        "id": "art-12-1-5",
        "numero": "12.1.5",
        "pagina": 16,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A penalidade prevista para a infração constante no item 12.1.3 e 12.1.4 será a cobrança de tiro livre indireto contra a equipe infratora, no ponto fora da linha de extensão da grande área mais próximo de onde ocorreu a infração, com os atletas adversários respeitando a distância mínima de 8 (oito) metros da bola."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-13",
    "numero": "13",
    "titulo": "FALTAS",
    "pagina": 16,
    "itens": [
      {
        "id": "art-13-1-1",
        "numero": "13.1.1",
        "pagina": 16,
        "blocos": [
          {
            "tipo": "p",
            "texto": "As faltas cometidas antes do meio campo podem ser cobradas em tiro livre direto. Depois do meio campo, todas as faltas serão cobradas em tiro livre indireto, respeitando-se a distância mínima de 8 (oito) metros."
          }
        ]
      },
      {
        "id": "art-13-1-2",
        "numero": "13.1.2",
        "pagina": 17,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Durante a execução da batida de falta o atleta da equipe que baterá a falta NÃO poderá ficar na frente do goleiro adversário com propósito de obstruir sua visão. Somente podendo se deslocar após a execução da batida da falta."
          }
        ]
      },
      {
        "id": "art-13-1-3",
        "numero": "13.1.3",
        "pagina": 17,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Caso ocorra de algum atleta da equipe infratora adiantar-se durante a execução da batida, será marcada nova falta. A nova infração será batida do local em que a bola acertou a barreira e, também, será computada para o limites de faltas de cada tempo."
          }
        ]
      },
      {
        "id": "art-13-1-4",
        "numero": "13.1.4",
        "pagina": 17,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Todas as faltas serão computadas PARA O LIMITE DE FALTAS DE CADA TEMPO, inclusive as que originarem pênaltis."
          }
        ]
      },
      {
        "id": "art-13-1-5",
        "numero": "13.1.5",
        "pagina": 17,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Todo carrinho onde houver disputa efetiva de dois atletas será considerado falta, a punição com cartão será a critério do arbitro. No caso de cartão caberá ao juiz definir de acordo com o carrinho o tipo de cartão a ser aplicado."
          },
          {
            "tipo": "p",
            "texto": "Carrinho - Projetar-se de forma deslizante ao solo na disputa de bola com a participação de outro atleta na jogada, mesmo que não atinja o atleta.",
            "rotulo": "DEFINIÇÃO"
          }
        ]
      },
      {
        "id": "art-13-1-6",
        "numero": "13.1.6",
        "pagina": 17,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Todo lateral ou escanteio terá tempo máximo de 6 (seis) segundos para serem repostos caso excedam o tempo o árbitro reverterá o lance."
          }
        ]
      },
      {
        "id": "art-13-1-6-1",
        "numero": "13.1.6.1",
        "pagina": 17,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Escanteio a penalidade será a reversão em tiro de meta;"
          }
        ]
      },
      {
        "id": "art-13-1-6-2",
        "numero": "13.1.6.2",
        "pagina": 17,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Lateral a penalidade será a reversão em favor da outra equipe;"
          }
        ]
      },
      {
        "id": "art-13-1-7",
        "numero": "13.1.7",
        "pagina": 17,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Toda bola que atingir o árbitro, a jogada deverá ser paralisada e reiniciada com a posse de bola para o último time que tocou na bola;"
          }
        ]
      },
      {
        "id": "art-13-1-8",
        "numero": "13.1.8",
        "pagina": 17,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Todos os cartões vermelhos serão contabilizados também como falta para o jogador;"
          }
        ]
      },
      {
        "id": "art-13-1-9",
        "numero": "13.1.9",
        "pagina": 17,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Cada equipe terá um limite de 6 (Seis) faltas em cada tempo da partida. Caso uma equipe ultrapasse este limite, dará à equipe adversária o direito de cobrar um tiro livre direto, da marca posta a 3 (três) metros atrás da linha de extensão da grande área. Neste tipo de cobrança, os atletas têm de ficar atrás da linha da bola, excetuando-se o goleiro da equipe infratora."
          }
        ]
      },
      {
        "id": "art-13-1-9-1",
        "numero": "13.1.9.1",
        "pagina": 18,
        "blocos": [
          {
            "tipo": "p",
            "texto": "NESTE CASO O GOLEIRO DEVE ESTAR COM PARTE DOS PÉS SOBRE A LINHA DE FUNDO, ENTRE OS POSTES DE META, PODENDO MOVIMENTAR-SE LATERALMENTE."
          }
        ]
      },
      {
        "id": "art-13-1-9-2",
        "numero": "13.1.9.2",
        "pagina": 18,
        "blocos": [
          {
            "tipo": "p",
            "texto": "CASO O GOLEIRO SAIA DA POSIÇÃO CORRETA E DEFENDA O CHUTE, DEVE SER REPETIDA A COBRANÇA. NO MESMO CASO, SE A BOLA ENTRAR NA META O GOL É VALIDO."
          }
        ]
      },
      {
        "id": "art-13-1-9-3",
        "numero": "13.1.9.3",
        "pagina": 18,
        "blocos": [
          {
            "tipo": "p",
            "texto": "CASO HAJA IRREGULARIDADE POR PARTE DO QUADRO DEFENSOR E NÃO TENHA RESULTADO EM GOL, DEVE SER REPETIDA A COBRANÇA."
          }
        ]
      },
      {
        "id": "art-13-2",
        "numero": "13.2",
        "pagina": 18,
        "blocos": [
          {
            "tipo": "p",
            "texto": "QUANDO DA COBRANÇA DA PENALIDADE MÁXIMA, DURANTE O JOGO, SE A BOLA BATER NA TRAVE OU NO ÁRBITRO, ESTE POSTADO DENTRO DO CAMPO, O ATLETA EXECUTOR NÃO PODERÁ TOCAR NA BOLA ANTES QUE OUTRO O FAÇA"
          }
        ]
      },
      {
        "id": "art-13-3",
        "numero": "13.3",
        "pagina": 18,
        "blocos": [
          {
            "tipo": "p",
            "texto": "OS ATLETAS INSCRITOS NO CAMPEONATO QUE (ESTEJAM OU NÃO EM CAMPO) E QUE PORVENTURA OFENDAM VERBAL OU FISICAMENTE ATLETAS, ÁRBITROS OU MESÁRIOS ENVOLVIDOS NA PARTIDA ESTARÃO SUJEITO A PUNIÇÃO (SENDO RELATADO NA SÚMULA PELO ARBITRO). TAL PUNIÇÃO FICARÁ A CRITÉRIO DA DIRETORIA, OBEDECENDO OS CRITÉRIOS ESTABELECIDOS NO ITEM 6.4 E INCISOS."
          }
        ]
      },
      {
        "id": "art-13-4",
        "numero": "13.4",
        "pagina": 18,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Em casos omissos, a diretoria também poderá intervir e aplicar punições. Agressões físicas poderão ser punidas com exclusão do campeonato, CONFORME ESTABELECIDO NO ITEM 6.4 E INCISOS."
          }
        ]
      },
      {
        "id": "art-13-5",
        "numero": "13.5",
        "pagina": 18,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Se uma falta for cometida entre a linha da grande área e a marca de três metros, e, sendo esta a sétima falta ou superior, a equipe infringida pode escolher realizar a cobrança do ponto onde ocorreu a falta ou da marca de três metros. Em ambos os casos, todos os atletas têm de ficar atrás da linha da bola, com exceção do goleiro da equipe infratora, que deverá ficar como descrito no item 12.2.7.1"
          }
        ]
      },
      {
        "id": "art-13-5-1",
        "numero": "13.5.1",
        "pagina": 18,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A contagem das faltas ficará a cargo do árbitro e do mesário."
          }
        ]
      },
      {
        "id": "art-13-6",
        "numero": "13.6",
        "pagina": 18,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A partir da sétima falta computada em um dos tempos de partida, a cobrança do tiro livre poderá ser feita por qualquer atleta de linha da equipe beneficiada, desde que esteja efetivamente jogando em campo no momento em que esta ocorrer. O atleta que estiver, neste momento, na reserva, não poderá entrar em jogo com o intuito de executar a cobrança."
          }
        ]
      },
      {
        "id": "art-13-7",
        "numero": "13.7",
        "pagina": 19,
        "blocos": [
          {
            "tipo": "p",
            "texto": "O goleiro não pode ultrapassar a linha que divide o campo estando em posse da bola e/ou encostar na bola e/ou interferir na jogada. Penalidade: marcação de infração na contagem de faltas do período e cobrança de tiro livre indireto da linha que divide o campo contra a equipe infratora, com os atletas adversários respeitando a distância mínima de oito metros."
          }
        ]
      },
      {
        "id": "art-13-8",
        "numero": "13.8",
        "pagina": 19,
        "blocos": [
          {
            "tipo": "p",
            "texto": "LEI DA VANTAGEM: A falta cometida durante a partida, mesmo com vantagem dada pelo juiz, será computada contra a equipe infratora."
          }
        ]
      },
      {
        "id": "art-13-9",
        "numero": "13.9",
        "pagina": 19,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Os atletas reservas durante o jogo em andamento deverão ficar necessariamente atrás da \"grade do campo\". Sendo somente autorizados jogadores devidamente uniformizados e que tenham assinado a súmula. Os atletas que não respeitarem tal posicionamento, serão passíveis de punição (cartão)."
          }
        ]
      },
      {
        "id": "art-13-9-1",
        "numero": "13.9.1",
        "pagina": 19,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Nas categorias A e B, a presença de elementos além dos jogadores, figuras como “técnico”, “auxiliar técnico” ou afins, será permitida, limitada a um integrante, e este deverá, necessariamente, ficar atrás da “grade do campo” além de assinar a súmula antes de iniciada a partida. Este elemento não poderá estar participando do campeonato como jogador, deverá portar-se com o decoro e zêlo necessários e estará sujeito às penalizações pela arbitragem e diretoria iguais aos jogadores, nos exatos termos da clausula 6.4 e incisos e paragrafos acima ."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-14",
    "numero": "14",
    "titulo": "DAS PENALIZAÇÕES POR INFRAÇÕES",
    "pagina": 19,
    "itens": [
      {
        "id": "art-14-1",
        "numero": "14.1",
        "pagina": 19,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Os cartões serão zerados para a segunda fase."
          }
        ]
      },
      {
        "id": "art-14-2",
        "numero": "14.2",
        "pagina": 19,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Caso o jogador seja punido com cartão no último jogo da primeira fase e seja suspenso, este cumprirá sua suspensão normalmente na segunda fase."
          }
        ]
      },
      {
        "id": "art-14-3",
        "numero": "14.3",
        "pagina": 19,
        "blocos": [
          {
            "tipo": "p",
            "texto": "As penalizações seguirão os seguintes critérios:"
          }
        ]
      },
      {
        "id": "art-14-3-1",
        "numero": "14.3.1",
        "pagina": 19,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Cartão Amarelo: o atleta que acumular três cartões amarelos é suspenso automaticamente por 01 (um) jogo, não cumulativo."
          }
        ]
      },
      {
        "id": "art-14-3-2",
        "numero": "14.3.2",
        "pagina": 19,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Cartão Vermelho : o atleta é expulso e suspenso automaticamente por 01 (um) jogo, sendo levado a Direção, via súmula, os motivos da expulsão, o que poderá ampliar ou não a punição. Nestes casos as decisões da diretoria serão notificadas ao representante"
          },
          {
            "tipo": "p",
            "texto": "A SUSPENSÃO DOS ATLETAS POR CARTÕES AMARELO E VERMELHOS, NA FORMA DOS ITENS 14.3.1 E 14.3.2 SERÁ CUMPRIDA NO JOGO IMEDIATAMENTE POSTERIOR À PUNIÇÃO RESPECTIVA, INDEPENDENTEMENTE DE SER A RODADA ATUAL OU JOGO REMARCADO DE OUTRA RODADA ADIADA POR QUALQUER MOTIVO.",
            "rotulo": "PARAGRAFO ÚNICO"
          }
        ]
      },
      {
        "id": "art-14-3-3",
        "numero": "14.3.3",
        "pagina": 20,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Caso um mesmo atleta receba no mesmo jogo 01 (um) cartão amarelo e 01 (um) vermelho, valerão os dois para efeito de contagem de cartões."
          }
        ]
      },
      {
        "id": "art-14-3-4",
        "numero": "14.3.4",
        "pagina": 20,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Caso um mesmo atleta receba no mesmo jogo 01 (um) cartão amarelo e em seguida o segundo amarelo e consequentemente o vermelho, somente valerá para efeito de contagem o cartão vermelho."
          }
        ]
      },
      {
        "id": "art-14-3-5",
        "numero": "14.3.5",
        "pagina": 20,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Qualquer outro ato de indisciplina fora dos padrões de razoabilidade será analisado e julgado pela Diretoria de Esporte, que aplicará pena conforme a gravidade do fato."
          }
        ]
      },
      {
        "id": "art-14-3-6",
        "numero": "14.3.6",
        "pagina": 20,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Na hipótese de omissão do árbitro de algum ato ocorrido no jogo, o Mesário será convocado, prioritariamente, para esclarecer o ocorrido, podendo ainda a Diretoria convocar qualquer atleta de outra equipe para também prestar esclarecimentos."
          }
        ]
      },
      {
        "id": "art-14-3-7",
        "numero": "14.3.7",
        "pagina": 20,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Não será permitida a participação de qualquer atleta sob efeito de álcool. Também é terminantemente proibido o consumo de álcool nas dependências da escola."
          }
        ]
      },
      {
        "id": "art-14-3-8",
        "numero": "14.3.8",
        "pagina": 20,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Toda atitude antidesportiva de qualquer familiar ou relacionado aos atletas e aos times, poderá ser passível de punição pela diretoria."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-15",
    "numero": "15",
    "titulo": "DA APLICAÇÃO DOS CARTÕES",
    "pagina": 20,
    "itens": [
      {
        "id": "art-15-1",
        "numero": "15.1",
        "pagina": 20,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Descrevem-se abaixo, os principais motivos pelos quais um atleta pode ser advertido com cartões:"
          }
        ]
      },
      {
        "id": "art-15-1-1",
        "numero": "15.1.1",
        "pagina": 20,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Cartão Amarelo: cometer faltas leves repetidas; pôr a mão na bola com o intuito de finalizar uma jogada ou interrompê-la; reclamar de forma desrespeitosa ou ostensiva ao árbitro, a qualquer outro atleta ou ao mesário; retardar intencionalmente o andamento da partida; O árbitro terá autonomia nestas decisões."
          }
        ]
      },
      {
        "id": "art-15-1-1-1",
        "numero": "15.1.1.1",
        "pagina": 20,
        "blocos": [
          {
            "tipo": "p",
            "texto": "No caso da ocorrência de aplicação de cartão amarelo por reclamação no decorrer do jogo, motivando sua interrupção, será marcada falta a ser batida no local da reclamação e contabilizada falta para o limites de faltas de cada tempo."
          }
        ]
      },
      {
        "id": "art-15-1-1-2",
        "numero": "15.1.1.2",
        "pagina": 20,
        "blocos": [
          {
            "tipo": "p",
            "texto": "No caso da ocorrência de aplicação de cartão amarelo por reclamação enquanto o jogo estiver interrompido não será contabilizada falta."
          }
        ]
      },
      {
        "id": "art-15-1-2",
        "numero": "15.1.2",
        "pagina": 21,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Cartão Vermelho: ofensas morais ao árbitro, a qualquer atleta ou mesário; cometer faltas consideradas violentas; participar como protagonista de ameaça de brigas; agressões ou quaisquer outros atos de indisciplina identificados pelo árbitro; o árbitro terá autonomia nestas decisões."
          }
        ]
      },
      {
        "id": "art-15-1-3",
        "numero": "15.1.3",
        "pagina": 21,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Quaisquer outras situações não previstas nos itens 14 e seus incisos serão analisadas e julgadas pela Diretoria EM CONFORMIDADE COM O ITEM 6.4 SUPRA E INCISOS E PARÁGRAFOS, PODENDO OU NÃO, ESTA, RECORRER AOS REPRESENTANTES DE EQUIPES, PARA A DEFINIÇÃO DE POSSÍVEIS PUNIÇÕES AOS ATLETAS ENVOLVIDOS."
          }
        ]
      },
      {
        "id": "art-15-1-4",
        "numero": "15.1.4",
        "pagina": 21,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Ao se completar a terceira série de 3 cartões (amarelo ou vermelho) e assim sucessivamente, o atleta SERÁ PUNIDO COM 1 JOGO A MAIS ALÉM DA PUNIÇÃO REGULAMENTAR PREVISTA."
          },
          {
            "tipo": "p",
            "texto": "O ÁRBITRO É AUTORIDADE MÁXIMA CONDUTORA DA PARTIDA, CABENDO AO MESMO AS DECISÕES QUANTO A CONTINUIDADE OU INTERRUPÇÃO DA PARTIDA.",
            "rotulo": "PARAGRAFO ÚNICO"
          }
        ]
      }
    ]
  },
  {
    "id": "cap-16",
    "numero": "16",
    "titulo": "DAS SITUAÇÕES NÃO PREVISTAS NO REGULAMENTO",
    "pagina": 21,
    "itens": [
      {
        "id": "art-16-1",
        "numero": "16.1",
        "pagina": 21,
        "blocos": [
          {
            "tipo": "p",
            "texto": "QUALQUER SITUAÇÃO OU PUNIÇÃO QUE NÃO ESTEJA PREVISTA EM REGULAMENTO, A DIRETORIA É SOBERANA PARA DELIBERAR E DECIDIR SOBRE TAL SITUAÇÃO, DEVENDO O RESULTADO SER FEITO POR VOTAÇÃO E MAIORIA SIMPLES."
          }
        ]
      }
    ]
  },
  {
    "id": "cap-17",
    "numero": "17",
    "titulo": "DAS INSCRIÇÕES PARA O CAMPEONATO - Prioridades/Critérios",
    "pagina": 21,
    "itens": [
      {
        "id": "art-17-1",
        "numero": "17.1",
        "pagina": 21,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A inscrição para o campeonato seguirá os seguintes critérios para categoria A e B:"
          }
        ]
      },
      {
        "id": "art-17-1-1",
        "numero": "17.1.1",
        "pagina": 21,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A preferência para a escolha dos atletas para o início do campeonato de 2026 seguiu a ordem abaixo:"
          },
          {
            "tipo": "li",
            "texto": "a) Pai de aluno, Pai de ex-aluno, Ex aluno e convidado que terminaram o campeonato de 2025"
          },
          {
            "tipo": "li",
            "texto": "b) Pai de aluno novo"
          },
          {
            "tipo": "li",
            "texto": "c) Pai de ex-aluno que jogou campeonatos anteriores e que estavam na Lista de Espera"
          },
          {
            "tipo": "li",
            "texto": "d) Ex aluno e Convidado"
          }
        ]
      },
      {
        "id": "art-17-1-2",
        "numero": "17.1.2",
        "pagina": 22,
        "blocos": [
          {
            "tipo": "p",
            "texto": "OS ATLETAS EX-ALUNOS E CONVIDADOS, MESMO QUE TERMINEM O CAMPEONATO EM CURSO, NÃO TERÃO QUALQUER GARANTIA DE VAGA PARA O CAMPEONATO DO ANO SUBSEQUENTE, PODENDO OS MESMOS SEREM MANTIDOS EM CASO DE NÃO EXISTIR QUÓRUM SUFICIENTE DE PAIS DE ALUNOS, REPRESENTANTES FINANCEIROS E PAIS DE EX-ALUNOS"
          }
        ]
      },
      {
        "id": "art-17-1-3",
        "numero": "17.1.3",
        "pagina": 22,
        "blocos": [
          {
            "tipo": "p",
            "texto": "OS PAIS DE ALUNOS E REPRESENTANTES FINANCEIROS QUE NÃO TERMINARAM O CAMPEONATO EM CURSO TEM PRIORIDADE PARA RETORNAR NO CAMPEONATO DO ANO SEGUINTE"
          },
          {
            "tipo": "p",
            "texto": "RF = Representante financeiro",
            "rotulo": "OBS."
          }
        ]
      },
      {
        "id": "sub-17-2",
        "numero": "17.2",
        "pagina": 22,
        "subtitulo": "Considerações importantes",
        "blocos": []
      },
      {
        "id": "art-17-2-1",
        "numero": "17.2.1",
        "pagina": 22,
        "blocos": [
          {
            "tipo": "p",
            "texto": "PAI E RF – PAI é o pai de aluno atual e regularmente matriculado no momento da inscrição ou RESPONSÁVEL FINANCEIRO (RF) de aluno atual regularmente matriculado no momento da inscrição"
          }
        ]
      },
      {
        "id": "art-17-2-1-1",
        "numero": "17.2.1.1",
        "pagina": 22,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A entrada de pais novos para o campeonato seguinte será limitada ao número de até 10(dez) atletas, caso haja vagas ociosas este número poderá ser estendido até o preenchimento destas vagas."
          }
        ]
      },
      {
        "id": "art-17-2-1-2",
        "numero": "17.2.1.2",
        "pagina": 22,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Pais de Ex Alunos, Ex Alunos e Convidados deverão ter idade mínima de 35 anos completos no ano vigente do campeonato para ingresso na categoria A e 47 completos no ano vigente do campeonato para ingresso na categoria B."
          }
        ]
      },
      {
        "id": "art-17-2-2",
        "numero": "17.2.2",
        "pagina": 22,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Todos os atletas de linha ou goleiros, inclusive Pais/RF/Ex-Alunos, que desejarem participar do campeonato devem realizar a inscrição em data a ser confirmada pela Diretoria no site do campeonato. A PRÉ-INSCRIÇÃO É CONDIÇÃO IMPRESCINDÍVEL PARA A VIABILIZAÇÃO DE PARTICIPAÇÃO NAS PENEIRAS E CONSEQUENTEMENTE ALCANÇAR UMA POSSÍVEL VAGA NA LISTA DE ESPERA E/OU SUA INCLUSÃO NO CAMPEONATO."
          }
        ]
      },
      {
        "id": "art-17-2-3",
        "numero": "17.2.3",
        "pagina": 22,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A participação nas peneiras seja do início ou do meio do ano não garante a vaga para o campeonato. O novo atleta deve realizar a inscrição para habilitar-se."
          }
        ]
      },
      {
        "id": "art-17-2-4",
        "numero": "17.2.4",
        "pagina": 22,
        "blocos": [
          {
            "tipo": "p",
            "texto": "É obrigatório a participação do atleta novo OU DO ATLETA QUE MUDE DE CATEGORIA, seja de linha ou goleiro, em uma das peneiras marcadas, em datas que serão divulgadas pela Diretoria via site do campeonato. Caso o atleta novo se inscreva e não participe em nenhuma peneira, ele não será incluído na lista de espera."
          }
        ]
      },
      {
        "id": "art-17-2-5",
        "numero": "17.2.5",
        "pagina": 22,
        "blocos": [
          {
            "tipo": "p",
            "texto": "AS PENEIRAS ANTERIORES NÃO SERÃO UTILIZADAS PARA AVALIAR O ATLETA QUANDO O MESMO FOR ATLETA NOVO OU ATLETA QUE MUDAR DE CATEGORIA, DEVENDO PARTICIPAR DA PENEIRA QUE FOR MARCADA PARA O ANO DE SEU APROVEITAMENTO."
          }
        ]
      },
      {
        "id": "art-17-2-6",
        "numero": "17.2.6",
        "pagina": 23,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A Diretoria se reserva o direito de separar até 15 vagas para Ex- alunos e Convidados que já atuaram em campeonatos anteriores, tendo no máximo essa lista a quantidade de 7 convidados."
          }
        ]
      },
      {
        "id": "art-17-2-7",
        "numero": "17.2.7",
        "pagina": 23,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A permissão de entrada de novos convidados se dará mediante análise da Diretoria, caso precise."
          }
        ]
      },
      {
        "id": "art-17-2-8",
        "numero": "17.2.8",
        "pagina": 23,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Os atletas que ficarem de fora da lista inicial do campeonato devido à ordem de preferência da composição da listagem, serão colocados na lista de espera para serem aproveitados durante o ano nas trocas que possam ocorrer."
          }
        ]
      },
      {
        "id": "art-17-2-9",
        "numero": "17.2.9",
        "pagina": 23,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A princípio não terão novas inclusões na lista de espera durante o decorrer do campeonato de atletas que não se inscreveram em dezembro ou não participaram das peneiras. Tal inclusão poderá ser realizada caso a diretoria ache necessário E A SEU CRITÉRIO EXCLUSIVO."
          }
        ]
      },
      {
        "id": "art-17-3",
        "numero": "17.3",
        "pagina": 23,
        "blocos": [
          {
            "tipo": "p",
            "texto": "SOBRE AS FALTAS E INSCRIÇÃO PARA O CAMPEONATO SEGUINTE: AS FALTAS AS JOGOS NA SEGUNDA FASE SERÃO COMPUTADAS EM DOBRO PARA FINS DE INSCRIÇÃO NO CAMPEONATO;"
          },
          {
            "tipo": "p",
            "texto": "Os itens acima poderão ser acompanhados através do site https://campeonatoapamaia.com, onde constam todas as informações relativas à faltas, cartões e punições. Estas informações são atualizadas e serão levadas em consideração para as inscrições do ano subsequente.",
            "rotulo": "PARAGRAFO ÚNICO"
          }
        ]
      },
      {
        "id": "art-17-4",
        "numero": "17.4",
        "pagina": 23,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Para inscrição na categoria B além dos critérios acima deverão ser obedecidos os seguintes critérios:"
          }
        ]
      },
      {
        "id": "art-17-5",
        "numero": "17.5",
        "pagina": 23,
        "blocos": [
          {
            "tipo": "p",
            "texto": "- FAZER 47 (QUARENTA E SETE) anos NO ANO do campeonato, MANTENDO-SE AS IDADES ANTERIORES DE INSCRITOS DOS CAMPEONATOS PASSADOS, salvo casos deliberados pela direção."
          }
        ]
      },
      {
        "id": "art-17-5-1",
        "numero": "17.5.1",
        "pagina": 23,
        "blocos": [
          {
            "tipo": "p",
            "texto": "As prioridades para inscrições seguirão aos critérios abaixo:"
          }
        ]
      },
      {
        "id": "art-17-5-2",
        "numero": "17.5.2",
        "pagina": 23,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Ser Pai de aluno atual regularmente matriculado;"
          }
        ]
      },
      {
        "id": "art-17-5-3",
        "numero": "17.5.3",
        "pagina": 23,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Ter menos de 66 anos completos no início do campeonato. A utilização de atletas acima desta idade ficará a critério da Diretoria e da disponibilidade de vagas;"
          }
        ]
      },
      {
        "id": "art-17-5-4",
        "numero": "17.5.4",
        "pagina": 23,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A cada suspensão por cartão vermelho será acrescido o mesmo número de faltas por jogos suspensos, ou seja, 1 jogo suspenso (automática) - 1 falta, 2 jogos suspenso - 2 faltas e assim por diante para fins de critério de desempate;"
          }
        ]
      },
      {
        "id": "art-17-5-5",
        "numero": "17.5.5",
        "pagina": 24,
        "blocos": [
          {
            "tipo": "p",
            "texto": "Para os casos de Pais de Ex-alunos valerão nesta ordem os critérios de 1º e 2º acima descritos e maior tempo de permanência dos filhos no LA SALLE-ABEL;"
          }
        ]
      },
      {
        "id": "art-17-5-6",
        "numero": "17.5.6",
        "pagina": 24,
        "blocos": [
          {
            "tipo": "p",
            "texto": "A entrada de pais novos será limitada ao número de 10 atletas para categoria B, sendo até 03 pais novos e os demais transferidos da Categoria A, neste caso o critério de desempate será pelo com mais idade. Caso não haja pais novos interessados no momento da inscrição, este número poderá ser utilizado para transferência de dos atletas da categoria A"
          }
        ]
      }
    ]
  }
];
