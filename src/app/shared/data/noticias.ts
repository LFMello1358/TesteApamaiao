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
    "id": "a-panorama",
    "categoria": "A",
    "tipo": "panorama",
    "rodada": "Quartas de final · ida",
    "data": "2026-11-13",
    "titulo": "Rumo às voltas: artilharia em chamas e quatro confrontos em aberto",
    "linhaFina": "Caça-Rato e Luizinho Costela dividem o topo com 30 gols, Allan corre atrás com 27 e as quartas da Categoria A seguem sem nenhum classificado garantido",
    "chapeu": "Quartas · panorama",
    "jogo": null,
    "corpo": [
      "A semana de ida das quartas de final da Categoria A terminou do jeito que o torcedor gosta: nenhuma vaga decidida e uma artilharia mais apertada do que nunca. Luiz Fellipe, o Caça-Rato, e Luizinho Costela chegaram aos 30 gols e dividem a liderança. Logo atrás aparece Allan, com 27, a três gols de alcançar a dupla.",
      "O caso do Caça-Rato já virou roteiro de filme: chegou com cara de azarão e, gol a gol, se candidatou a Rei do campeonato. Do outro lado, Luizinho Costela segue provando que um meio-campista pode, sim, disputar artilharia de igual para igual com os atacantes. E o Allan, fiel ao seu “ano de servir”, tem a chance perfeita de colocar em prática o outro bordão: se “a pressão é um privilégio”, precisar de três gols e de uma vitória na mesma noite é praticamente um presente.",
      "Na Espanha, a pergunta que não quer calar continua no ar. Mauricio Batata, o Batata Airlines, soma 13 gols no ano, deu passe, deu giro de Zidane e deu trabalho, mas ainda não balançou a rede no mata-mata. Será que vai ter gol do Batata semana que vem?",
      "Nos confrontos, o cenário é este: na q1 (16/11), a Alemanha precisa vencer a Argentina por qualquer placar, já que o empate no agregado favorece os alemães, enquanto a Argentina avança com empate. Na q2 (17/11), a Espanha leva vantagem de dois gols e pode perder por até dois; o México precisa vencer por três de diferença. Na q3 (18/11), a França joga pelo empate e o Brasil precisa vencer.",
      "Fechando a rodada, na q4 (19/11), Uruguai e Inglaterra voltam a campo depois do 1 a 1 da ida. O empate no agregado classifica o Uruguai, melhor colocado da primeira fase, e a Inglaterra precisa da vitória. Todos os jogos da Categoria A são às 21h."
    ],
    "destaques": [
      "🥇 Luiz Fellipe (FRA) e Luizinho Costela (ESP) — 30 gols",
      "🥉 Allan (ALE) — 27 gols",
      "📅 Voltas: 16/11 ALE×ARG · 17/11 ESP×MEX · 18/11 FRA×BRA · 19/11 URU×ING, às 21h"
    ]
  },
  {
    "id": "a-q1-ida",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Quartas de final · ida",
    "data": "2026-11-09",
    "titulo": "Argentina vence a Alemanha e leva vantagem para a volta",
    "linhaFina": "Thiago Pinheiro marca o gol da vitória por 3 a 2 e deixa os argentinos jogando pelo empate; Lucas Siri e Allan marcaram para os alemães",
    "chapeu": "Quartas · ida",
    "jogo": {
      "mandante": "Alemanha",
      "visitante": "Argentina",
      "placarMandante": 2,
      "placarVisitante": 3
    },
    "corpo": [
      "A Argentina abriu as quartas de final da Categoria A com vitória por 3 a 2 sobre a Alemanha, na noite de 9 de novembro. Rafael Almeida, Thiago Pinheiro e Douglas marcaram para os argentinos. Lucas Siri e Allan fizeram os gols alemães.",
      "O gol da vitória foi de Thiago Pinheiro, no fim do jogo. Rafael Almeida, que também deixou o seu, recebeu cartão amarelo.",
      "Depois da partida, Thiago Pinheiro manteve os pés no chão. Disse que “a pressão segue na gente”, lembrou que o time “tava lá embaixo e cresceu” e garantiu que “o favoritismo segue deles”. Um discurso que deve soar como música para o Allan, que vive repetindo que a pressão é um privilégio. Pelo jeito, o privilégio agora é dos dois lados.",
      "Para o artilheiro alemão, o gol na ida o deixou com 27 no ano, a três dos líderes. Ou seja: o ano de servir pede, na volta, gols em série e uma vitória.",
      "A conta é simples. A Alemanha terminou a primeira fase em 4º lugar, com 50 pontos, contra 44 da Argentina, 5ª colocada, e por isso o empate no agregado é alemão. No dia 16/11, às 21h, a Alemanha precisa vencer por qualquer placar; a Argentina avança com o empate."
    ],
    "destaques": [
      "⚽ Lucas Siri, Allan (ALE)",
      "⚽ Rafael Almeida, Thiago Pinheiro, Douglas (ARG)",
      "🟨 Rafael Almeida"
    ]
  },
  {
    "id": "a-q2-ida",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Quartas de final · ida",
    "data": "2026-11-10",
    "titulo": "Fred brilha, Costela faz golaço e Espanha abre dois gols sobre o México",
    "linhaFina": "Espanha vence por 3 a 1 com dois gols de Fred; Luizinho Costela ainda teve outro golaço anulado e chega aos 30 na artilharia",
    "chapeu": "Quartas · ida",
    "jogo": {
      "mandante": "Espanha",
      "visitante": "México",
      "placarMandante": 3,
      "placarVisitante": 1
    },
    "corpo": [
      "A Espanha venceu o México por 3 a 1 no jogo de ida das quartas, na noite de 10 de novembro, e leva boa vantagem para a volta. Fred marcou duas vezes e Luizinho Costela fez o outro. Vinicius Reis descontou para os mexicanos.",
      "O começo foi truncado, com o 0 a 0 segurando e Vinicius colado no Luizinho a noite toda. O placar só se abriu numa trama coletiva: Mauricio Batata deu o passe para Léo, que serviu Fred para bater. Logo depois, o México assustou com uma bola que explodiu na trave. E aí apareceu o Costela, com um golaço, para fazer 2 a 0. Vini, que correu o jogo inteiro, diminuiu.",
      "No segundo tempo, Luizinho ainda marcou outro golaço, mas o lance foi anulado porque um companheiro havia colocado a mão na bola. Depois, ele recebeu cartão amarelo. No fim, Fred limpou o goleiro com tranquilidade e fechou em 3 a 1. Com o gol, o meio-campista chega a 30 e segue dividindo a artilharia com os atacantes, como quem não quer nada.",
      "E o Batata Airlines? Deu giro de Zidane, deu trabalho, serviu os companheiros, mas o gol no mata-mata ainda não decolou. O narrador não perdoou: “a batata ficou frita”. Será que vai ter gol do Batata semana que vem?",
      "Vinicius explicou a missão da noite: “Luizinho joga muito, tem que tirar ele do jogo”. O Costela, por sua vez, valorizou a vantagem sem salto alto: “não desmerecendo o México, tem mais um jogo”. Na volta, dia 17/11, às 21h, a Espanha, 3ª colocada da primeira fase, pode perder por até dois gols; o México, 6º, precisa vencer por três de diferença."
    ],
    "destaques": [
      "⚽⚽ Fred, ⚽ Luizinho Costela (ESP)",
      "⚽ Vinicius Reis (MEX)",
      "🟨 Luizinho Costela"
    ]
  },
  {
    "id": "a-q3-ida",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Quartas de final · ida",
    "data": "2026-11-11",
    "titulo": "Caça-Rato empata de cabeça no fim e iguala a artilharia",
    "linhaFina": "França busca o 1 a 1 contra o Brasil quase no apito final; Luiz Fellipe chega a 30 gols e divide a liderança com Luizinho Costela",
    "chapeu": "Quartas · ida",
    "jogo": {
      "mandante": "França",
      "visitante": "Brasil",
      "placarMandante": 1,
      "placarVisitante": 1
    },
    "corpo": [
      "França e Brasil empataram por 1 a 1 no jogo de ida das quartas, na noite de 11 de novembro. Chalu abriu o placar para o Brasil no segundo tempo, e Luiz Fellipe, o Caça-Rato, empatou de cabeça quase no fim. O confronto reeditou um duelo marcante do ano, que teve Brasil 6 a 1 no primeiro turno e França 3 a 1 no terceiro.",
      "O primeiro tempo terminou sem gols, com boas defesas de Gilmar, pela França, e de Enzo, pelo Brasil. O Caça-Rato foi muito acionado, mas encontrou o Fabiano firme na marcação, e o Enzo ainda fez ótima defesa numa finalização dele. Na volta do intervalo, Telles preparou e Chalu colocou o Brasil na frente. Rico, da França, e o goleiro Enzo Merecci, do Brasil, receberam cartão amarelo.",
      "Quando o relógio já apertava, o artilheiro apareceu como manda o figurino: de cabeça. “Caça-Rato empata, deixa tudo igual”, resumiu a narração. Com o gol, Luiz Fellipe chega a 30 e alcança Luizinho Costela no topo da artilharia. O azarão de outros tempos agora tem pinta de Rei do campeonato.",
      "Na saída, ele foi autocrítico: “o resultado não foi ruim, mas não foi o nosso bom jogo”. E já desenhou o plano para a volta: “decidir no começo, fazer 2 a 0 no primeiro tempo”.",
      "A França, 2ª colocada da primeira fase, joga pelo empate no dia 18/11, às 21h. O Brasil, 7º, precisa vencer para seguir adiante."
    ],
    "destaques": [
      "⚽ Luiz Fellipe (FRA)",
      "⚽ Chalu (BRA)",
      "🟨 Enzo Merecci, Rico"
    ]
  },
  {
    "id": "a-q4-ida",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Quartas de final · ida",
    "data": "2026-11-12",
    "titulo": "Uruguai e Inglaterra empatam e deixam tudo aberto para a volta",
    "linhaFina": "Pedro Valente e Bruno Pão marcam no primeiro tempo; Inglaterra precisa vencer no dia 19 para avançar",
    "chapeu": "Quartas · ida",
    "jogo": {
      "mandante": "Uruguai",
      "visitante": "Inglaterra",
      "placarMandante": 1,
      "placarVisitante": 1
    },
    "corpo": [
      "Uruguai e Inglaterra empataram por 1 a 1 na noite de 12 de novembro, no jogo de ida que fechou a primeira semana das quartas da Categoria A. Pedro Valente marcou para o Uruguai e Bruno Pão empatou para a Inglaterra.",
      "O Uruguai saiu na frente cedo, aos 4 minutos: Eduardo Garcia cruzou e Pedro Valente, o camisa 9, completou. A resposta veio aos 13, com Bruno Pão de cabeça, após cruzamento de Ginho. Com 25 anos de Apamaião, o veterano contou que “o 10 estava sozinho” e que conseguiu achar o passe.",
      "O segundo tempo foi de nervos à flor da pele. Teve bola explodindo no travessão, e Guilherme, que defendeu o gol uruguaio, garantiu o empate com uma grande defesa. Pedro Valente e Hélio receberam cartão amarelo no mesmo lance.",
      "Depois do jogo, Bruno Pão resumiu o espírito inglês: “a gente tá no game, 1 a 1. Vamos ter que agredir um pouco mais na volta”. Do lado uruguaio, a leitura foi de autocrítica, com um jogador lembrando que o mata-mata muda tudo.",
      "Primeiro colocado da fase de classificação, com 71 pontos, o Uruguai joga pelo empate na volta, dia 19/11, às 21h. A Inglaterra, 8ª colocada, precisa da vitória para avançar."
    ],
    "destaques": [
      "⚽ Pedro Valente (URU)",
      "⚽ Bruno Pão (ING)",
      "🟨 Hélio, Pedro Valente"
    ]
  },
  {
    "id": "b-panorama",
    "categoria": "B",
    "tipo": "panorama",
    "rodada": "Quartas de final · ida",
    "data": "2026-11-13",
    "titulo": "Rumo às voltas: Categoria B tem quatro confrontos em aberto",
    "linhaFina": "México, Holanda e Espanha levam vantagem; Itália e Uruguai recomeçam do zero. Decisões de 16 a 19/11, sempre às 20h",
    "chapeu": "Quartas · panorama",
    "jogo": null,
    "corpo": [
      "Os jogos de ida das quartas de final da Categoria B terminaram com três vitórias e um empate sem gols. Nenhum confronto está decidido: no formato de ida e volta, o empate no agregado classifica o time mais bem colocado na 1ª fase, detalhe que muda a conta de cada um para a semana que vem.",
      "Na segunda (16/11), a Inglaterra precisa vencer o México por dois gols ou mais para reverter o 1 a 0; o México avança até perdendo por um. Na terça (17/11), Itália e Uruguai voltam a campo depois do 0 a 0: qualquer empate classifica a Itália, e o Uruguai precisa vencer.",
      "Na quarta (18/11), Portugal, 2º colocado da 1ª fase, precisa de uma vitória por qualquer placar contra a Holanda para virar o agregado; aos holandeses, que venceram por 1 a 0, o empate basta. Na quinta (19/11), a Espanha, líder da 1ª fase com 81 pontos, defende o 2 a 0 diante do Brasil, que busca uma vitória por três gols de diferença para seguir vivo.",
      "Na artilharia, Bodinho, da Inglaterra, segue isolado na ponta com 27 gols, oito à frente de Latini, da Espanha (19). Logo atrás aparecem Igor Brasil (Espanha) e José Marcio (Holanda), com 18 cada. Com quatro jogos decisivos pela frente, a corrida pela artilharia também passa pelas voltas."
    ],
    "destaques": [
      "🗓️ 16/11 · México × Inglaterra (ida: 1 a 0)",
      "🗓️ 17/11 · Itália × Uruguai (ida: 0 a 0)",
      "🗓️ 18/11 · Portugal × Holanda (ida: 0 a 1)",
      "🗓️ 19/11 · Espanha × Brasil (ida: 2 a 0)",
      "⚽ Artilheiro: Bodinho (ING), 27 gols"
    ]
  },
  {
    "id": "b-q1-ida",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Quartas de final · ida",
    "data": "2026-11-09",
    "titulo": "Maguila decide e México sai na frente contra a Inglaterra",
    "linhaFina": "Gol único garante o 1 a 0 na ida; com a vantagem do empate no agregado, mexicanos avançam até perdendo por um na volta",
    "chapeu": "Quartas · ida",
    "jogo": {
      "mandante": "México",
      "visitante": "Inglaterra",
      "placarMandante": 1,
      "placarVisitante": 0
    },
    "corpo": [
      "O México venceu a Inglaterra por 1 a 0 na noite de 9 de novembro, no jogo de ida das quartas de final da Categoria B. Maguila marcou o único gol da partida e deu aos mexicanos a vantagem para o duelo decisivo.",
      "O confronto reuniu dois times que terminaram a 1ª fase lado a lado na tabela: o México em 4º, com 48 pontos, e a Inglaterra em 5º, com 44. O equilíbrio da campanha se refletiu no placar curto. Marcio Lima, do México, e Melão e Neném, da Inglaterra, receberam cartão amarelo.",
      "A vitória pesa ainda mais porque o empate no agregado favorece o México, mais bem colocado na fase de classificação. A Inglaterra, que tem o artilheiro da categoria, Bodinho, com 27 gols, precisa vencer por dois gols ou mais na volta, marcada para 16/11, às 20h. Ao México, até uma derrota por um gol basta."
    ],
    "destaques": [
      "⚽ Maguila (MEX)",
      "🟨 Marcio Lima (MEX)",
      "🟨 Melão, Neném (ING)"
    ]
  },
  {
    "id": "b-q2-ida",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Quartas de final · ida",
    "data": "2026-11-10",
    "titulo": "Itália e Uruguai empatam sem gols e deixam tudo para a volta",
    "linhaFina": "Leandro Manhães e Braga passam a noite sem ser vazados; empate mantém a vantagem italiana para a volta",
    "chapeu": "Quartas · ida",
    "jogo": {
      "mandante": "Itália",
      "visitante": "Uruguai",
      "placarMandante": 0,
      "placarVisitante": 0
    },
    "corpo": [
      "Itália e Uruguai empataram por 0 a 0 em 10 de novembro, no jogo de ida das quartas de final da Categoria B. Os goleiros foram protagonistas: Leandro Manhães, da Itália, e Braga, do Uruguai, terminaram a partida sem sofrer gols.",
      "A Itália chegou às quartas como 3ª colocada da 1ª fase, com 48 pontos, e o Uruguai como 6º, com 42. Do lado uruguaio, Valente e Eloir receberam cartão amarelo. Eloir, um dos principais goleadores da categoria com 15 gols, passou em branco desta vez.",
      "O placar zerado deixa tudo aberto, mas com um detalhe importante: o empate no agregado classifica a Itália, mais bem colocada na fase de classificação. Na volta, em 17/11, às 20h, o Uruguai precisa vencer para seguir adiante; qualquer empate leva os italianos à semifinal."
    ],
    "destaques": [
      "🧤 Leandro Manhães (ITA) e Braga (URU) sem sofrer gols",
      "🟨 Valente, Eloir (URU)"
    ]
  },
  {
    "id": "b-q3-ida",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Quartas de final · ida",
    "data": "2026-11-11",
    "titulo": "Lattanzi marca o primeiro e Holanda vence Portugal",
    "linhaFina": "Gol inédito do holandês no campeonato e goleiro Zuqui sem ser vazado garantem o 1 a 0 sobre o vice-líder da 1ª fase",
    "chapeu": "Quartas · ida",
    "jogo": {
      "mandante": "Portugal",
      "visitante": "Holanda",
      "placarMandante": 0,
      "placarVisitante": 1
    },
    "corpo": [
      "A Holanda venceu Portugal por 1 a 0 em 11 de novembro, no jogo de ida das quartas de final da Categoria B. O gol foi de Lattanzi, o primeiro dele no campeonato, e veio justamente no mata-mata.",
      "O resultado ganha peso pelo retrospecto da 1ª fase: Portugal terminou em 2º lugar, com 54 pontos, enquanto a Holanda se classificou em 7º. Na defesa holandesa, o goleiro Zuqui não sofreu gol. Juneco e Tigrinho, de Portugal, e Marco André, da Holanda, receberam cartão amarelo.",
      "Na volta, em 18/11, às 20h, Portugal conta com a vantagem do empate no agregado, garantida pela melhor campanha: uma vitória por qualquer placar classifica os portugueses. À Holanda, que tem em José Marcio um dos artilheiros da categoria, com 18 gols, o empate basta."
    ],
    "destaques": [
      "⚽ Lattanzi (HOL)",
      "🧤 Zuqui (HOL) sem sofrer gol",
      "🟨 Juneco, Tigrinho (POR)",
      "🟨 Marco André (HOL)"
    ]
  },
  {
    "id": "b-q4-ida",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Quartas de final · ida",
    "data": "2026-11-12",
    "titulo": "Espanha vence o Brasil e leva vantagem para a volta",
    "linhaFina": "Cristiano Motta e Ezequiel marcam no 2 a 0; goleiro Xingu não é vazado e Brasil segue vivo na disputa",
    "chapeu": "Quartas · ida",
    "jogo": {
      "mandante": "Espanha",
      "visitante": "Brasil",
      "placarMandante": 2,
      "placarVisitante": 0
    },
    "corpo": [
      "A Espanha venceu o Brasil por 2 a 0 em 12 de novembro, no jogo de ida das quartas de final da Categoria B. Cristiano Motta e Ezequiel marcaram os gols, e o goleiro Xingu terminou a noite sem ser vazado.",
      "Líder da 1ª fase com 81 pontos, a melhor campanha da categoria, a Espanha confirmou a força do elenco. Latini e Bazhuni receberam cartão amarelo. Do outro lado, o Brasil, que conquistou sua vaga nas quartas, encarou o time de maior pontuação do campeonato e manteve o confronto em aberto.",
      "A volta está marcada para 19/11, às 20h. Como o empate no agregado favorece a Espanha, o Brasil precisa vencer por três gols de diferença para avançar. É o desafio que fica para os brasileiros, que seguem vivos na briga pela vaga na semifinal."
    ],
    "destaques": [
      "⚽ Cristiano Motta (ESP)",
      "⚽ Ezequiel (ESP)",
      "🧤 Xingu (ESP) sem sofrer gol",
      "🟨 Latini, Bazhuni (ESP)"
    ]
  },
  {
    "id": "a-q1-volta",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Quartas de final · volta",
    "data": "2026-11-16",
    "titulo": "Argentina vence de novo, despacha a Alemanha e é a primeira semifinalista",
    "linhaFina": "Douglas e Ricardo Rego marcam no 2 a 0, o agregado termina 5 a 2 e a 5ª colocada derruba a 4ª numa noite de muito trabalho para o árbitro",
    "chapeu": "Quartas · volta",
    "jogo": {
      "mandante": "Alemanha",
      "visitante": "Argentina",
      "placarMandante": 0,
      "placarVisitante": 2
    },
    "corpo": [
      "A Argentina fez o dever de casa duas vezes. Depois de vencer a ida por 3 a 2, voltou a campo na noite de 16 de novembro, bateu a Alemanha por 2 a 0 e fechou o agregado em 5 a 2. É a primeira vaga carimbada na semifinal da Categoria A, e com um detalhe que todo torcedor adora: a 5ª colocada da primeira fase eliminou a 4ª.",
      "Douglas e Ricardo Rego marcaram os gols argentinos. Do outro lado, Somália passou a noite sem ser vazado e garantiu que a vantagem construída na ida nunca corresse risco. A Alemanha, que precisava vencer por qualquer placar, não conseguiu furar o bloqueio.",
      "Foi também uma noite em que o apito trabalhou mais que o placar. Ricardo Rego, autor de um dos gols, recebeu o segundo amarelo e foi expulso. Lucas Siri e Bernardo Filé, da Alemanha, levaram vermelho direto. Com três expulsões, ninguém pode dizer que o jogo foi morno. Ricardo cumpre suspensão na ida da semifinal.",
      "Na ida, Thiago Pinheiro tinha avisado que \"a pressão segue na gente\". Desta vez ele sentiu uma lesão e não conseguiu completar o tempo mínimo, mas viu o time transformar a pressão em classificação. Fica a torcida pela recuperação dele a tempo da semifinal.",
      "Para a Alemanha, fim de uma campanha digna, que teve Allan como um dos grandes nomes do ano, com 27 gols. O ano de servir terminou mais cedo do que ele gostaria, mas a pressão, como ele mesmo ensina, sempre foi um privilégio. A Argentina agora espera o fim das quartas para conhecer o adversário da semifinal."
    ],
    "destaques": [
      "⚽ Douglas, Ricardo Rego (ARG)",
      "🟥 Ricardo Rego (ARG) — 2º amarelo",
      "🟥 Lucas Siri, Bernardo Filé (ALE)",
      "🟨 Ítalo, Rodrigo Lima (ALE) · Alexandre (ARG)",
      "Agregado: Alemanha 2 × 5 Argentina"
    ]
  },
  {
    "id": "b-q1-volta",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Quartas de final · volta",
    "data": "2026-11-16",
    "titulo": "Inglaterra vence, Bodinho brilha, mas o México segue vivo pela vantagem do empate",
    "linhaFina": "Bodinho faz dois e chega a 29 gols; Cupulille marca o gol que vale a vaga, e o agregado de 2 a 2 classifica os mexicanos para a semifinal",
    "chapeu": "Quartas · volta",
    "jogo": {
      "mandante": "México",
      "visitante": "Inglaterra",
      "placarMandante": 1,
      "placarVisitante": 2
    },
    "corpo": [
      "Teve emoção até o último minuto na volta entre México e Inglaterra, na noite de 16 de novembro. A Inglaterra venceu por 2 a 1, mas o agregado terminou empatado em 2 a 2, e aí o regulamento fala mais alto: o empate classifica quem fez a melhor campanha na primeira fase. Melhor para o México, 4º colocado, que está na semifinal da Categoria B.",
      "O nome da noite foi Bodinho. O artilheiro da categoria marcou os dois gols ingleses, chegou a 29 no ano e segue isolado na ponta da artilharia. Precisava de mais um para mudar a história e ficou a um gol de levar a decisão para o lado inglês.",
      "Do lado mexicano, o gol que valeu a vaga foi de Cupulille, que chegou a 13 no ano. Somado ao 1 a 0 da ida, com gol de Maguila, foi o suficiente para segurar a classificação. Marcio Lima e Blois receberam cartão amarelo. Com dois amarelos no mata-mata, Marcio Lima está pendurado para a semifinal.",
      "A Inglaterra se despede com a cabeça erguida e com o artilheiro da categoria. O México segue em frente e aguarda o fim das quartas para conhecer o adversário da semifinal."
    ],
    "destaques": [
      "⚽ Cupulille (MEX)",
      "⚽⚽ Bodinho (ING)",
      "🟨 Marcio Lima (MEX) · Blois (ING)",
      "Agregado: México 2 × 2 Inglaterra (México avança pela melhor campanha)"
    ]
  },
  {
    "id": "a-q2-volta",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Quartas de final · volta",
    "data": "2026-11-17",
    "titulo": "Empate com gosto de vitória: Espanha segura o México e Costela vira artilheiro isolado",
    "linhaFina": "Leleco e Luizinho Costela marcam no 2 a 2, o agregado fecha em 5 a 3 e o meio-campista mais artilheiro do campeonato chega a 31 gols",
    "chapeu": "Quartas · volta",
    "jogo": {
      "mandante": "Espanha",
      "visitante": "México",
      "placarMandante": 2,
      "placarVisitante": 2
    },
    "corpo": [
      "A Espanha foi para a volta com dois gols de vantagem no bolso e voltou para casa com a vaga na semifinal. O 2 a 2 com o México, na noite de 17 de novembro, fechou o agregado em 5 a 3 e confirmou os espanhóis entre os quatro melhores da Categoria A.",
      "O México, que precisava vencer por três gols de diferença, foi valente do começo ao fim. Artur e Coutinho marcaram e fizeram a torcida mexicana sonhar por alguns minutos. Do lado espanhol, Leleco deixou o dele, e Luizinho Costela fez o que já virou rotina: balançou a rede.",
      "E que gol importante. Com ele, Costela chegou a 31 e passou a ser o artilheiro isolado do campeonato, um à frente do Caça-Rato. Detalhe que nunca cansa de ser repetido: ele é meio-campista. Os atacantes da Categoria A já devem estar pedindo à organização para conferir a posição dele na ficha de inscrição.",
      "E o Batata Airlines? Seguiu decolando pelo meio-campo, distribuiu passes, mas o voo do gol no mata-mata ainda não saiu do portão de embarque. A boa notícia para os passageiros é que a Espanha está na semifinal. Tem mais voos marcados, e a tripulação garante que o gol do Batata está só aguardando autorização da torre.",
      "Francisco recebeu cartão amarelo. Agora a Espanha espera o fim das quartas para conhecer o adversário da semifinal. Ao México, que caiu de pé, fica o mérito de ter feito dois gols na volta e de ter vendido caro a eliminação."
    ],
    "destaques": [
      "⚽ Leleco, Luizinho Costela (ESP)",
      "⚽ Artur, Coutinho (MEX)",
      "🟨 Francisco N. (ESP)",
      "Agregado: Espanha 5 × 3 México",
      "🥇 Luizinho Costela: 31 gols, artilheiro isolado"
    ]
  },
  {
    "id": "b-q2-volta",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Quartas de final · volta",
    "data": "2026-11-17",
    "titulo": "Ricardinho faz dois, Uruguai vence a Itália e a zebra passeia pela Categoria B",
    "linhaFina": "Depois do 0 a 0 na ida, os uruguaios ganham por 3 a 1 e o 6º colocado da primeira fase despacha o 3º",
    "chapeu": "Quartas · volta",
    "jogo": {
      "mandante": "Itália",
      "visitante": "Uruguai",
      "placarMandante": 1,
      "placarVisitante": 3
    },
    "corpo": [
      "O 0 a 0 da ida deixou tudo em aberto, e o Uruguai resolveu a conversa na volta. Na noite de 17 de novembro, venceu a Itália por 3 a 1 e garantiu a vaga na semifinal da Categoria B. Como a Itália tinha a vantagem do empate, os uruguaios sabiam que só a vitória servia, e entregaram exatamente isso.",
      "O homem da noite foi Ricardinho, autor de dois gols. Daniel completou a festa uruguaia. Pela Itália, Naval marcou o gol de honra e chegou a 14 no ano.",
      "Foi uma volta de respeito para quem terminou a primeira fase em 6º lugar: eliminou a 3ª colocada e mostrou que o mata-mata tem regras próprias. Toninho Imóveis, da Itália, e Daniel e França, do Uruguai, receberam cartão amarelo.",
      "A Itália se despede depois de uma campanha sólida, e o Uruguai segue sonhando. A organização agora espera o fim das quartas para montar as semifinais."
    ],
    "destaques": [
      "⚽ Naval (ITA)",
      "⚽⚽ Ricardinho, ⚽ Daniel (URU)",
      "🟨 Toninho Imóveis (ITA) · Daniel, França (URU)",
      "Agregado: Itália 1 × 3 Uruguai"
    ]
  },
  {
    "id": "a-q3-volta",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Quartas de final · volta",
    "data": "2026-11-18",
    "titulo": "Todos saúdam o Rei: Caça-Rato faz três, França atropela e a coroa da artilharia volta para casa",
    "linhaFina": "Hat-trick de Luiz Fellipe no 5 a 1 sobre o Brasil, agregado de 6 a 2 e o autoproclamado Rei do campeonato de volta ao trono com 33 gols",
    "chapeu": "Quartas · volta",
    "jogo": {
      "mandante": "França",
      "visitante": "Brasil",
      "placarMandante": 5,
      "placarVisitante": 1
    },
    "corpo": [
      "Tem jogador que pede a bola. E tem jogador que pede a coroa. Na noite de 18 de novembro, Luiz Fellipe, o Caça-Rato, fez as duas coisas: marcou três vezes no 5 a 1 da França sobre o Brasil, fechou o agregado em 6 a 2 e carimbou a vaga francesa na semifinal da Categoria A. O autoproclamado Rei do campeonato entrou em campo, olhou para o trono e disse \"com licença, isso aqui é meu\".",
      "Os súditos que se cuidem, porque o Rei não perde a majestade. Na ida, ele já tinha empatado de cabeça no fim. Na volta, resolveu não deixar dúvida: gol, gol e gol, cada um recebido com a reverência que a realeza exige. Edson e Nando completaram o placar, como bons ministros da corte.",
      "O efeito na artilharia foi imediato. O Caça-Rato chegou a 33 gols e retomou a liderança, agora dois à frente de Luizinho Costela, que tinha passado a dormir no topo depois da volta de terça. Costela, meio-campista que insiste em brigar com atacantes, já mandou avisar que a disputa pelo trono não acabou. A semifinal promete corte nova toda semana.",
      "Na terra que um dia teve Luís XIV, o Rei Sol, o futebol do APAMAIÃO ganhou o seu Rei Gol. Vive le Roi!",
      "Ao Brasil, todo o respeito: foi o time que aplicou 6 a 1 na França no primeiro turno e que, nesta volta, ainda teve gol de Telles para deixar a sua marca. Fica a torcida pela recuperação de Minha Joia, que se machucou durante a partida. Pedro Tostes, da França, recebeu cartão amarelo. A França agora espera o adversário da semifinal."
    ],
    "destaques": [
      "⚽⚽⚽ Luiz Fellipe, ⚽ Edson Ferreira, ⚽ Nando (FRA)",
      "⚽ Telles (BRA)",
      "🟨 Pedro Tostes (FRA)",
      "Agregado: França 6 × 2 Brasil",
      "👑 Luiz Fellipe: 33 gols, artilheiro isolado"
    ]
  },
  {
    "id": "b-q3-volta",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Quartas de final · volta",
    "data": "2026-11-18",
    "titulo": "Silvio Cavalo decide, Portugal empata o agregado e avança pela vantagem da campanha",
    "linhaFina": "Vitória por 1 a 0 sobre a Holanda deixa o confronto em 1 a 1 e garante os portugueses na semifinal; Jofre passa a noite sem ser vazado",
    "chapeu": "Quartas · volta",
    "jogo": {
      "mandante": "Portugal",
      "visitante": "Holanda",
      "placarMandante": 1,
      "placarVisitante": 0
    },
    "corpo": [
      "Portugal precisava vencer por qualquer placar, e foi exatamente o que fez. Na noite de 18 de novembro, bateu a Holanda por 1 a 0, empatou o agregado em 1 a 1 e avançou à semifinal da Categoria B graças à melhor campanha na primeira fase.",
      "O gol que valeu a vaga foi de Silvio Cavalo, que chegou a 12 no ano. Lá atrás, o goleiro Jofre fez a parte dele e passou a noite sem ser vazado, garantindo que a vantagem do empate não escapasse.",
      "Foi um jogo de muita disputa e cartões dos dois lados: Juca, Juneco e Nicolau, de Portugal, e Marco André e Valdetaro, da Holanda, receberam amarelo, e Marcellus foi expulso. Com dois amarelos no mata-mata, Juneco está pendurado para a semifinal.",
      "A Holanda, que tinha vencido a ida com o primeiro gol de Lattanzi no campeonato, se despede depois de dar trabalho ao vice-líder da primeira fase. Portugal segue em frente e aguarda o fim das quartas para conhecer o adversário."
    ],
    "destaques": [
      "⚽ Silvio Cavalo (POR)",
      "🧤 Jofre (POR) sem sofrer gol",
      "🟨 Juca, Juneco, Nicolau (POR) · Marco André, Valdetaro (HOL)",
      "🟥 Marcellus (HOL)",
      "Agregado: Portugal 1 × 1 Holanda (Portugal avança pela melhor campanha)"
    ]
  },
  {
    "id": "a-q4-volta",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Quartas de final · volta",
    "data": "2026-11-19",
    "titulo": "A zebra do Super Pão: com três do craque Ginho, Inglaterra derruba o líder Uruguai",
    "linhaFina": "Oitava colocada da primeira fase, a Inglaterra vence por 3 a 1, fecha o agregado em 4 a 2 e tira da disputa a melhor campanha do campeonato",
    "chapeu": "Quartas · volta",
    "jogo": {
      "mandante": "Uruguai",
      "visitante": "Inglaterra",
      "placarMandante": 1,
      "placarVisitante": 3
    },
    "corpo": [
      "Se alguém ainda duvidava de que mata-mata é outro campeonato, a noite de 19 de novembro tratou de encerrar a discussão. A Inglaterra, que entrou nas quartas como oitava colocada, venceu o Uruguai por 3 a 1, fechou o agregado em 4 a 2 e eliminou simplesmente o dono da melhor campanha da primeira fase da Categoria A: 71 pontos e 20 vitórias.",
      "Toda zebra que se preze tem um cérebro e um craque. O cérebro é o Super Pão. Bruno Pão, o estrategista da Inglaterra, é a cabeça por trás do plano que derrubou a melhor campanha do campeonato: quem olhava a tabela via um oitavo colocado, quem olhava para ele via um time com ideia de jogo. Foi dele, aliás, o gol de cabeça do empate na ida, que manteve o confronto vivo.",
      "O craque é o Ginho. Chamado pela narração de “o nosso craque do APAMAIÃO há 25 anos”, ele joga com mais quilometragem que a maioria da turma da Categoria A e, mesmo assim, continua sobrando em campo. Tem qualidade de sobra, visão de jogo e a calma de quem já viu de tudo. Na noite mais importante do ano, marcou os três gols ingleses e quadruplicou de uma vez a conta da temporada. Prova de que bola bem tratada não tem idade.",
      "O Uruguai descontou com Eduardo Garcia, que chegou a 18 gols no ano, mas não encontrou o caminho para a virada. Paura sentiu uma lesão e deixou o jogo cedo: fica aqui o desejo de pronta recuperação.",
      "O líder sai de cabeça erguida, com a campanha mais regular do ano. A Inglaterra, que chegou pela porta dos fundos, agora entra pela da frente: encara a França do Rei Caça-Rato na semifinal, com ida em 25 de novembro e volta em 2 de dezembro."
    ],
    "destaques": [
      "⚽ Ginho (ING) — 3 gols",
      "🧠 Super Pão (ING), o estrategista da zebra",
      "⚽ Eduardo Garcia (URU)",
      "Agregado: Uruguai 2 × 4 Inglaterra (Inglaterra avança)",
      "Semifinal: Inglaterra × França — 25/11 e 02/12, 21h"
    ]
  },
  {
    "id": "b-q4-volta",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Quartas de final · volta",
    "data": "2026-11-19",
    "titulo": "Nove gols, três do Latini: Espanha atropela o Brasil e segue rumo ao título",
    "linhaFina": "A líder da Categoria B vence por 6 a 3, fecha o agregado em 8 a 3 e enfrenta o Uruguai na semifinal",
    "chapeu": "Quartas · volta",
    "jogo": {
      "mandante": "Espanha",
      "visitante": "Brasil",
      "placarMandante": 6,
      "placarVisitante": 3
    },
    "corpo": [
      "Quem foi ao Abel na noite de 19 de novembro saiu com a conta de gols do mês resolvida. A Espanha, dona da melhor campanha da Categoria B, venceu o Brasil por 6 a 3, somou 8 a 3 no agregado e confirmou a vaga na semifinal sem sustos.",
      "O nome da noite foi Latini. Ele marcou três vezes, chegou a 22 gols na temporada e se firmou como vice-artilheiro da categoria. Cristiano Motta, Ezequiel e Igor Brasil completaram a conta, cada um com o seu, e a Espanha mostrou por que terminou a primeira fase com folga na liderança.",
      "O Brasil não se entregou em momento nenhum. Alex Rangel marcou duas vezes, os primeiros gols dele no ano, e Kiko chegou a 11. A equipe se despede depois de três gols numa noite contra o líder, o que diz muito sobre o espírito do time.",
      "A Espanha agora encara o Uruguai, que passou pela Itália. A ida é em 25 de novembro e a volta em 2 de dezembro, sempre às 20h."
    ],
    "destaques": [
      "⚽ Latini (ESP) — 3 gols",
      "⚽ Cristiano Motta, Ezequiel, Igor Brasil (ESP)",
      "⚽ Alex Rangel (BRA) — 2 gols · Kiko (BRA)",
      "Agregado: Espanha 8 × 3 Brasil (Espanha avança)",
      "Semifinal: Uruguai × Espanha — 25/11 e 02/12, 20h"
    ]
  },
  {
    "id": "a-panorama-volta",
    "categoria": "A",
    "tipo": "panorama",
    "rodada": "Quartas de final · volta",
    "data": "2026-11-19",
    "titulo": "Semifinais definidas: o Rei contra a zebra e o artilheiro contra a Argentina",
    "linhaFina": "Inglaterra × França e Argentina × Espanha decidem as vagas na final; na artilharia, Caça-Rato tem 33 e Luizinho Costela, 31",
    "chapeu": "Quartas · panorama",
    "jogo": null,
    "corpo": [
      "As quartas de final da Categoria A terminaram com três favoritos confirmados e uma zebra das grandes. A Argentina despachou a Alemanha, a Espanha segurou o México, a França atropelou o Brasil e a Inglaterra, oitava colocada, tirou da disputa o líder Uruguai.",
      "As semifinais ficaram assim: Argentina × Espanha, com ida em 24 de novembro na casa argentina e volta em 1º de dezembro com mando espanhol, e Inglaterra × França, com ida em 25 de novembro na casa inglesa e volta em 2 de dezembro com mando francês. Quem tem a vantagem do empate decide em casa. Todos os jogos às 21h.",
      "Na artilharia, Luiz Fellipe, o Caça-Rato, recuperou a coroa com os três gols da volta e tem 33. Luizinho Costela, o meio-campista que insiste em jogar como centroavante, vem logo atrás, com 31. Os dois seguem vivos e podem decidir o título de artilheiro em campo. Allan, com 27, encerra a temporada como terceiro colocado: no ano de servir, serviu, e serviu bem.",
      "E a pergunta da semana continua de pé: com a Espanha na semifinal, será que agora sai o primeiro gol do Batata Airlines no mata-mata? O voo segue com a decolagem autorizada."
    ],
    "destaques": [
      "Semifinal 1: Argentina × Espanha — 24/11 e 01/12, 21h",
      "Semifinal 2: Inglaterra × França — 25/11 e 02/12, 21h",
      "🥇 Luiz Fellipe (FRA) — 33 gols",
      "🥈 Luizinho Costela (ESP) — 31 gols",
      "🥉 Allan (ALE) — 27 gols"
    ]
  },
  {
    "id": "b-panorama-volta",
    "categoria": "B",
    "tipo": "panorama",
    "rodada": "Quartas de final · volta",
    "data": "2026-11-19",
    "titulo": "Semifinais definidas: Espanha encara o Uruguai, Portugal pega o México",
    "linhaFina": "A líder Espanha segue invicta no mata-mata; Bodinho termina a temporada como artilheiro da categoria, com 29 gols",
    "chapeu": "Quartas · panorama",
    "jogo": null,
    "corpo": [
      "As quartas de final da Categoria B tiveram de tudo: classificação no detalhe da campanha, virada no agregado e goleada para fechar a rodada. México e Portugal avançaram pela vantagem do empate, o Uruguai passou pela Itália e a Espanha confirmou a força da melhor campanha diante do Brasil.",
      "As semifinais ficaram assim: México × Portugal, com ida em 24 de novembro na casa mexicana e volta em 1º de dezembro com mando português, e Uruguai × Espanha, com ida em 25 de novembro na casa uruguaia e volta em 2 de dezembro com mando espanhol. Quem tem a vantagem do empate decide em casa. Todos os jogos às 20h.",
      "Na artilharia, Bodinho, da Inglaterra, encerra a temporada no topo, com 29 gols. Latini, com 22, é quem ainda pode encurtar a distância nos jogos que restam. Logo atrás aparecem Igor Brasil, com 19, e José Marcio, com 18."
    ],
    "destaques": [
      "Semifinal 1: México × Portugal — 24/11 e 01/12, 20h",
      "Semifinal 2: Uruguai × Espanha — 25/11 e 02/12, 20h",
      "🥇 Bodinho (ING) — 29 gols",
      "🥈 Latini (ESP) — 22 gols"
    ]
  },
  {
    "id": "a-s1-ida",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Semifinal · ida",
    "data": "2026-11-24",
    "titulo": "Dois gols em quatro minutos: Argentina vence a Espanha e leva vantagem para a volta",
    "linhaFina": "Rafael Almeida e Alexandre decidem no começo do jogo; a Espanha, que tem a vantagem do empate, precisa vencer por dois gols em 1º de dezembro",
    "chapeu": "Semifinal · ida",
    "jogo": {
      "mandante": "Argentina",
      "visitante": "Espanha",
      "placarMandante": 2,
      "placarVisitante": 0
    },
    "corpo": [
      "Tem jogo que se resolve no detalhe e tem jogo que se resolve antes de a torcida terminar de se acomodar na arquibancada. Na ida da semifinal da Categoria A, em 24 de novembro, a Argentina venceu a Espanha por 2 a 0 com os dois gols marcados nos primeiros oito minutos.",
      "Rafael Almeida abriu o placar por volta dos 4 minutos e chegou a 9 gols na temporada. Pouco depois, Alexandre ampliou e foi a 7. Foram duas pancadas seguidas que deixaram a Espanha correndo atrás desde o início.",
      "Depois do começo elétrico, o placar não mexeu mais: a Espanha passou o resto do jogo tentando diminuir, e a defesa argentina, com Somália no gol, segurou o zero até o apito final. Belladonna levou o único amarelo da partida.",
      "A conta da volta é simples de explicar e difícil de executar: a Espanha, melhor colocada na primeira fase, joga em casa em 1º de dezembro, às 21h, e precisa vencer por dois gols de diferença para avançar pela vantagem do empate no agregado. Uma vitória por três ou mais também serve. Para a Argentina, qualquer empate ou derrota por um gol basta. E fica a pergunta que não quer calar: com a Espanha precisando de gols, será que é a vez do Batata Airlines decolar no mata-mata?"
    ],
    "destaques": [
      "⚽ Rafael Almeida (ARG)",
      "⚽ Alexandre (ARG)",
      "🟨 Belladonna (ARG)",
      "Volta: Espanha × Argentina — 01/12, 21h (Espanha tem a vantagem do empate)"
    ]
  },
  {
    "id": "b-s1-ida",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Semifinal · ida",
    "data": "2026-11-24",
    "titulo": "Goleada mexicana: México faz 4 a 0 em Portugal e encaminha a vaga na final",
    "linhaFina": "Cupulille marca duas vezes, Léo Barbosa e Serginho completam; Portugal precisa vencer por quatro gols na volta",
    "chapeu": "Semifinal · ida",
    "jogo": {
      "mandante": "México",
      "visitante": "Portugal",
      "placarMandante": 4,
      "placarVisitante": 0
    },
    "corpo": [
      "O México jogou a ida da semifinal da Categoria B como quem tinha pressa. Em 24 de novembro, venceu Portugal por 4 a 0, com dois gols em cada tempo, e deixou o confronto bem encaminhado para a volta.",
      "Cupulille foi o nome da noite. Marcou duas vezes e chegou a 15 gols na temporada. Léo Barbosa, que foi a 5, e Serginho, o capitão, que chegou a 8, também deixaram o seu. O quarto gol saiu na metade final do segundo tempo, para não deixar dúvida.",
      "Portugal, que tinha segurado a Holanda nas quartas com uma defesa firme, não conseguiu repetir a dose desta vez. O zagueiro Cacau foi expulso e desfalca a equipe na volta.",
      "O jogo de volta é em 1º de dezembro, às 20h, com mando português. Como Portugal tem a vantagem do empate, uma vitória por quatro gols de diferença leva a equipe à final; por cinco ou mais, também. Ao México basta não perder por quatro."
    ],
    "destaques": [
      "⚽ Cupulille (MEX) — 2 gols",
      "⚽ Léo Barbosa (MEX)",
      "⚽ Serginho (MEX)",
      "🟥 Cacau (POR)",
      "Volta: Portugal × México — 01/12, 20h (Portugal tem a vantagem do empate)"
    ]
  },
  {
    "id": "a-s2-ida",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Semifinal · ida",
    "data": "2026-11-25",
    "titulo": "Mais um hat-trick do Rei: Luiz Fellipe faz três de novo, França vence a Inglaterra por 5 a 2 e põe um pé na final",
    "linhaFina": "Segundo hat-trick seguido do Caça-Rato no mata-mata: são 7 gols em três jogos, 36 na temporada e cinco de vantagem na artilharia. A Inglaterra precisa vencer por quatro de diferença na volta",
    "chapeu": "Semifinal · ida",
    "jogo": {
      "mandante": "Inglaterra",
      "visitante": "França",
      "placarMandante": 2,
      "placarVisitante": 5
    },
    "corpo": [
      "Tem jogador que faz gol. E tem jogador que faz história. Na ida da semifinal da Categoria A, em 25 de novembro, Luiz Fellipe, o Caça-Rato, marcou três vezes na vitória da França por 5 a 2 sobre a Inglaterra e confirmou o que o Abel inteiro já desconfiava: o campeonato tem um Rei, e ele não tem a menor intenção de devolver a coroa. Os súditos já sabem o protocolo: quando a bola chega nele dentro da área, é hora de se curvar.",
      "É o segundo hat-trick seguido do artilheiro no mata-mata. Na volta das quartas, contra o Brasil, ele já tinha feito três. Agora repetiu a dose fora de casa, numa semifinal. Desde o começo da fase final são 7 gols em três jogos: o de cabeça que salvou a França na ida contra o Brasil, os três da classificação e os três desta quarta-feira. Não é fase boa. É temporada de gala.",
      "Com os três gols, o Caça-Rato chegou a 36 na temporada e abriu cinco de vantagem sobre Luizinho Costela, que tem 31 e não marcou na derrota da Espanha para a Argentina. Para quem acompanha a corrida desde o começo, vale lembrar: no início de outubro ele tinha 25 gols. De lá para cá foram 11, num ritmo que faz qualquer zagueiro da categoria dormir de luz acesa.",
      "E o mais curioso é que o personagem combina com a história. O Caça-Rato chegou ao campeonato com cara de azarão, foi crescendo jogo a jogo, dividiu a artilharia, perdeu a ponta por um dia e voltou para buscá-la com dois hat-tricks. Levou também um amarelo, mas nada que tirasse o brilho da noite.",
      "Mas não foi só ele. Reseck deixou o dele e chegou a 7 na temporada. Topiquinho também marcou e alcançou a marca redonda de 20 gols. O ataque francês fez 5 gols na volta das quartas e mais 5 nesta semifinal.",
      "A Inglaterra, que tinha protagonizado a grande zebra das quartas ao eliminar o líder Uruguai, não se entregou em casa. Thiago Rangel e Bruno Pão marcaram os gols do time comandado pelo estrategista Super Pão. Thiago Rangel recebeu amarelo e agora tem dois no mata-mata.",
      "E aqui mora o tempero da noite. Quem acompanha os grupos de WhatsApp do campeonato sabe que Luiz Fellipe e Thiago Rangel passaram a semana trocando provocações, daquelas que fazem o celular vibrar até de madrugada. Em campo, os dois cumpriram o que prometeram: ambos marcaram e ambos levaram amarelo. Só que o Rei fez três e o Thiago fez um. No placar das provocações, Sua Majestade saiu na frente, mas a volta ainda vai ser disputada, e o Thiago já tem uma semana inteira para preparar a resposta, no grupo e no campo.",
      "Para a volta, em 2 de dezembro, às 21h, a França joga em casa e ainda tem a vantagem do empate no agregado. A conta para a Inglaterra é dura: vencer por quatro gols de diferença. Ninguém no Abel aposta contra o Rei hoje, mas quem viu o que os ingleses fizeram com o Uruguai sabe que, em mata-mata, só acaba quando o árbitro apita."
    ],
    "destaques": [
      "⚽ Luiz Fellipe (FRA) — 3 gols (36 na temporada, 7 no mata-mata)",
      "⚽ Reseck (FRA) · Topiquinho (FRA) — chega a 20",
      "⚽ Thiago Rangel, Bruno Pão (ING)",
      "👑 Rei 3 × 1 Thiago Rangel no duelo particular (o do WhatsApp segue em aberto)",
      "🟨 Thiago Rangel (ING) · Luiz Fellipe (FRA)",
      "🥇 Artilharia: Luiz Fellipe 36 × 31 Luizinho Costela",
      "Volta: França × Inglaterra — 02/12, 21h (França tem a vantagem do empate)"
    ]
  },
  {
    "id": "b-s2-ida",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Semifinal · ida",
    "data": "2026-11-25",
    "titulo": "Shaolin, o lateral artilheiro de uma noite só: Uruguai vence a líder Espanha por 1 a 0",
    "linhaFina": "Primeiro gol do lateral na temporada decide a ida; a Espanha joga em casa na volta e precisa vencer por qualquer placar",
    "chapeu": "Semifinal · ida",
    "jogo": {
      "mandante": "Uruguai",
      "visitante": "Espanha",
      "placarMandante": 1,
      "placarVisitante": 0
    },
    "corpo": [
      "A Espanha chegou à semifinal da Categoria B com a melhor campanha do ano e uma linha de frente que vinha fazendo gol em quase todo jogo. Na ida, em 25 de novembro, encontrou um Uruguai organizado e saiu derrotada por 1 a 0.",
      "O gol veio de onde ninguém esperava: Shaolin, lateral, marcou o primeiro gol dele na temporada e escolheu a hora certa para estrear. Do outro lado, a defesa uruguaia, com Braga no gol, segurou Latini, Igor Brasil e companhia sem sofrer gol.",
      "Nos cartões, Konte e Ricardinho levaram amarelo pelo Uruguai, e Cristiano Motta pela Espanha.",
      "A vantagem é uruguaia, mas a conta da volta favorece a Espanha: ela joga em casa em 2 de dezembro, às 20h, e tem a vantagem do empate no agregado. Qualquer vitória espanhola, por qualquer placar, leva a líder à final. Ao Uruguai, basta não perder."
    ],
    "destaques": [
      "⚽ Shaolin (URU) — 1º gol na temporada",
      "🟨 Konte, Ricardinho (URU) · Cristiano Motta (ESP)",
      "Volta: Espanha × Uruguai — 02/12, 20h (Espanha tem a vantagem do empate)"
    ]
  },
  {
    "id": "a-s1-volta",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Semifinal · volta",
    "data": "2026-12-01",
    "titulo": "Argentina na final: Espanha vence por 1 a 0, mas a vantagem da ida leva os argentinos à decisão",
    "linhaFina": "Fred marca para a Espanha, que não consegue o segundo gol; a Argentina segura o agregado de 2 a 1 e espera França ou Inglaterra",
    "chapeu": "Semifinal · volta",
    "jogo": {
      "mandante": "Espanha",
      "visitante": "Argentina",
      "placarMandante": 1,
      "placarVisitante": 0
    },
    "corpo": [
      "A Argentina está na final da Categoria A. Na volta da semifinal, em 1º de dezembro, perdeu para a Espanha por 1 a 0, mas os dois gols da ida fizeram a diferença: 2 a 1 no agregado e vaga garantida na decisão.",
      "A Espanha jogou em casa e precisava de dois gols de diferença para avançar pela vantagem do empate. Fred abriu o placar e chegou a 8 gols na temporada, mas o segundo não veio. A defesa argentina, com Somália no gol, não deixou o placar mudar mais.",
      "Foi um jogo de muito contato e de arbitragem atenta: onze amarelos, sete para a Espanha e quatro para a Argentina. O técnico argentino, Victor, também foi expulso pela arbitragem durante a partida.",
      "A Espanha se despede de cabeça erguida, depois de uma campanha de terceira colocada e de uma semifinal disputada até o fim. Luizinho Costela termina o mata-mata com 31 gols na temporada, a cinco do líder Luiz Fellipe. E o voo do Batata Airlines no mata-mata fica remarcado para 2027: a tripulação garante que o avião está abastecido.",
      "A Argentina espera agora o vencedor de França × Inglaterra, que decidem a outra vaga em 2 de dezembro. A final terá o primeiro jogo em 10 de dezembro e o segundo em 17 de dezembro, às 21h."
    ],
    "destaques": [
      "⚽ Fred (ESP)",
      "🟨 Lucas Milward, Muniz, Guilherme Amaral, Luizinho Costela, Fred, Villander, Francisco (ESP)",
      "🟨 Victor Careca, Flavinho, Belladonna, Rafael Almeida (ARG)",
      "Agregado: Argentina 2 × 1 Espanha (Argentina na final)",
      "Final: 10/12 e 17/12, 21h"
    ]
  },
  {
    "id": "b-s1-volta",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Semifinal · volta",
    "data": "2026-12-01",
    "titulo": "México na final: empate por 1 a 1 com Portugal confirma a goleada da ida",
    "linhaFina": "Serginho marca de novo e o México fecha o agregado em 5 a 1; Juneco faz o gol português",
    "chapeu": "Semifinal · volta",
    "jogo": {
      "mandante": "Portugal",
      "visitante": "México",
      "placarMandante": 1,
      "placarVisitante": 1
    },
    "corpo": [
      "O México é finalista da Categoria B. Depois dos 4 a 0 da ida, o time empatou com Portugal por 1 a 1 na volta, em 1º de dezembro, e fechou o agregado em 5 a 1.",
      "Portugal, que jogou em casa e precisava de uma vitória por quatro gols, marcou com Juneco, o segundo gol dele na temporada. O México respondeu com o capitão Serginho, que balançou a rede pela segunda semifinal seguida e chegou a 9 gols no ano.",
      "Portugal se despede depois de uma campanha sólida, com a segunda melhor pontuação da primeira fase e uma classificação suada nas quartas contra a Holanda. Uma temporada para guardar com orgulho.",
      "Para a final, o México não terá o volante Marcio Lima no primeiro jogo: ele recebeu o terceiro amarelo no mata-mata e cumpre suspensão. O adversário sai de Espanha × Uruguai, em 2 de dezembro. A decisão começa em 10 de dezembro, às 20h, e o segundo jogo é em 16 de dezembro."
    ],
    "destaques": [
      "⚽ Juneco (POR)",
      "⚽ Serginho (MEX)",
      "🟨 Marcio Lima (MEX) — suspenso no 1º jogo da final",
      "Agregado: México 5 × 1 Portugal (México na final)",
      "Final: 10/12 e 16/12"
    ]
  },
  {
    "id": "a-s2-volta",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Semifinal · volta",
    "data": "2026-12-02",
    "titulo": "França na final: Topiquinho faz dois, vitória por 3 a 1 e agregado de 8 a 3 sobre a Inglaterra",
    "linhaFina": "Xingu também marca; Thiago Rangel desconta e vence o duelo particular com o Rei desta vez",
    "chapeu": "Semifinal · volta",
    "jogo": {
      "mandante": "França",
      "visitante": "Inglaterra",
      "placarMandante": 3,
      "placarVisitante": 1
    },
    "corpo": [
      "A França confirmou em casa o que tinha construído na ida. Em 2 de dezembro, venceu a Inglaterra por 3 a 1, fechou o agregado em 8 a 3 e vai disputar a final da Categoria A contra a Argentina.",
      "Desta vez o protagonista não foi o Rei. Topiquinho marcou duas vezes, chegou a 22 gols na temporada e se firmou como o segundo nome do ataque francês. Xingu completou a conta com o quinto gol dele no ano.",
      "E o duelo particular da semana, aquele que movimentou os grupos de WhatsApp? Na ida, deu Rei 3 × 1 Thiago Rangel. Na volta, Thiago Rangel marcou, chegou a 10 gols, e o Luiz Fellipe passou em branco. No agregado das provocações, Sua Majestade ainda leva vantagem, mas Thiago saiu de campo com o direito de responder no grupo.",
      "A Inglaterra se despede com a cabeça erguida. Oitava colocada na primeira fase, derrubou o líder Uruguai nas quartas e chegou à semifinal sob o comando do estrategista Super Pão. Igor Natário levou amarelo.",
      "A final da Categoria A começa em 10 de dezembro, às 21h, na casa da Argentina. O segundo jogo é em 17 de dezembro, com mando francês e a vantagem do empate para a França, melhor colocada na primeira fase."
    ],
    "destaques": [
      "⚽ Topiquinho (FRA) — 2 gols",
      "⚽ Xingu (FRA)",
      "⚽ Thiago Rangel (ING)",
      "🟨 Igor Natário (ING)",
      "Agregado: França 8 × 3 Inglaterra (França na final)",
      "Final: Argentina × França — 10/12 e 17/12, 21h"
    ]
  },
  {
    "id": "b-s2-volta",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Semifinal · volta",
    "data": "2026-12-02",
    "titulo": "Igor Brasil decide: Espanha vence o Uruguai por 2 a 1 e vai à final pela vantagem do empate",
    "linhaFina": "A líder da Categoria B devolve a derrota da ida, empata o agregado em 2 a 2 e enfrenta o México na decisão",
    "chapeu": "Semifinal · volta",
    "jogo": {
      "mandante": "Espanha",
      "visitante": "Uruguai",
      "placarMandante": 2,
      "placarVisitante": 1
    },
    "corpo": [
      "A Espanha precisava vencer por qualquer placar e venceu. Em 2 de dezembro, bateu o Uruguai por 2 a 1, igualou o agregado em 2 a 2 e garantiu a vaga na final da Categoria B pela vantagem do empate, prêmio da melhor campanha da primeira fase.",
      "O nome da noite foi Igor Brasil. Ele marcou os dois gols espanhóis e chegou a 21 na temporada, logo atrás de Latini, que tem 22. Latini e Bazhuni deixaram o jogo machucados, e a torcida espanhola agora torce pela recuperação dos dois para a decisão.",
      "O Uruguai vendeu caro a eliminação. Venceu a ida por 1 a 0, marcou de novo na volta com França, que chegou a 13 gols no ano, e ficou a um gol de levar a disputa para o lado uruguaio. Uma semifinal para guardar com orgulho.",
      "A final da Categoria B começa em 10 de dezembro, às 20h, na casa do México. O segundo jogo é em 16 de dezembro, com mando espanhol e a vantagem do empate para a Espanha. O México não terá Marcio Lima no primeiro jogo, por suspensão."
    ],
    "destaques": [
      "⚽ Igor Brasil (ESP) — 2 gols",
      "⚽ França (URU)",
      "Agregado: Espanha 2 × 2 Uruguai (Espanha na final pela vantagem do empate)",
      "Final: México × Espanha — 10/12 (20h) e 16/12"
    ]
  },
  {
    "id": "a-final-previa",
    "categoria": "A",
    "tipo": "panorama",
    "rodada": "Final",
    "data": "2026-12-03",
    "titulo": "A final dos meias contra o Rei: Alexandre e Rafael Almeida desafiam Topiquinho e Luiz Fellipe",
    "linhaFina": "A Argentina chega com a dupla que decidiu a semifinal; a França, com 58 gols somados entre o Caça-Rato e Topiquinho. Primeiro jogo em 10 de dezembro",
    "chapeu": "Final · Categoria A",
    "jogo": null,
    "corpo": [
      "Está definida a decisão da Categoria A: Argentina × França. E, como toda final que se preze, ela tem duelos escritos antes mesmo do apito. De um lado, Alexandre e Rafael Almeida, os meias que colocaram a Argentina na final. Do outro, Topiquinho e Luiz Fellipe, a dupla que fez da França o ataque mais temido do mata-mata.",
      "Os números do lado francês impressionam. O Rei, Luiz Fellipe, o Caça-Rato, tem 36 gols na temporada, sete deles no mata-mata, com dois hat-tricks seguidos. Topiquinho vem logo atrás no time, com 22, e acabou de marcar dois na volta da semifinal. Juntos, somam 58 gols em 2026.",
      "A Argentina responde com outro tipo de argumento: decisão. Rafael Almeida (9 gols no ano) e Alexandre (7) marcaram os dois gols da ida da semifinal contra a Espanha, em menos de dez minutos, e foram esses dois gols que levaram o time à final. Rafael também marcou nas quartas, contra a Alemanha.",
      "E tem um detalhe que o torcedor argentino gosta de lembrar: no último encontro entre os dois na primeira fase, em 31 de agosto, a Argentina venceu por 4 a 0, com gols de Alexandre e de Rafael Almeida. A França, por sua vez, tem o 7 a 2 de março, com dois do Caça-Rato, e o 1 a 1 de maio, com gol de Topiquinho. No ano, é uma vitória para cada lado e um empate.",
      "O primeiro jogo é em 10 de dezembro, às 21h, com mando argentino. O segundo, em 17 de dezembro, é na casa da França, que tem a vantagem do empate no agregado por ter terminado a primeira fase em segundo lugar. A Argentina, quinta colocada, precisa vencer no placar somado.",
      "Para a Argentina, uma atenção extra: Rafael Almeida e Belladonna têm dois amarelos no mata-mata e, com o terceiro, ficam fora do jogo seguinte. Para a França, a pergunta é outra: quantos gols cabem no Rei em uma final?"
    ],
    "destaques": [
      "👑 Luiz Fellipe (FRA) — 36 gols no ano, 7 no mata-mata",
      "⚽ Topiquinho (FRA) — 22 gols",
      "⚽ Rafael Almeida (ARG) — 9 gols · Alexandre (ARG) — 7 gols",
      "Confrontos em 2026: França 7 × 2 · 1 × 1 · Argentina 4 × 0",
      "1º jogo: Argentina × França — 10/12, 21h",
      "2º jogo: França × Argentina — 17/12, 21h (França tem a vantagem do empate)"
    ]
  },
  {
    "id": "b-final-previa",
    "categoria": "B",
    "tipo": "panorama",
    "rodada": "Final",
    "data": "2026-12-03",
    "titulo": "Quatro contra quatro: Igor Brasil, Latini, Cristiano Motta e Xingu desafiam Léo Barbosa, Maguila, Serginho e Felipe",
    "linhaFina": "A final da Categoria B tem duelo em todos os setores: o trio de ataque espanhol e o goleiro menos vazado do ano contra o miolo do México e o seu paredão. Primeiro jogo em 10 de dezembro",
    "chapeu": "Final · Categoria B",
    "jogo": null,
    "corpo": [
      "A final da Categoria B, México × Espanha, vai ser decidida por oito nomes. De um lado, Igor Brasil, Latini, Cristiano Motta e o goleiro Xingu. Do outro, Léo Barbosa, Maguila, Serginho e o goleiro Felipe. Quem vencer esses duelos leva a taça.",
      "O ataque espanhol assusta só de ler os números. Latini, vice-artilheiro da categoria, tem 22 gols. Igor Brasil soma 21 e decidiu a semifinal com dois. Cristiano Motta tem 14. São 57 gols de um trio só, um ritmo que explica por que a Espanha terminou a primeira fase na liderança, com 81 pontos.",
      "Lá atrás está o outro trunfo: Xingu. O goleiro espanhol sofreu só 30 gols em todo o ano e é o menos vazado da Categoria B. Para chegar à taça, o México vai precisar encontrar espaço onde quase ninguém encontrou.",
      "O México chega com um quarteto que cresceu no mata-mata. Maguila tem 12 gols no ano. Serginho, o capitão, marcou nos dois jogos contra Portugal e chegou a 9. Léo Barbosa, com 5, deixou o dele na goleada da ida da semifinal. E no gol está Felipe, que fechou a ida contra Portugal sem sofrer gol e terminou a semifinal com apenas um gol tomado em dois jogos.",
      "O México também tem a memória a seu favor: em 27 de março, venceu a Espanha por 2 a 0. No ano, os dois ainda empataram em 2 a 2 em junho, e a Espanha venceu por 2 a 0 em setembro.",
      "O primeiro jogo é em 10 de dezembro, às 20h, com mando mexicano e sem Marcio Lima, suspenso. O segundo, em 16 de dezembro, é na casa da Espanha, que tem a vantagem do empate no agregado. O México precisa vencer no placar somado."
    ],
    "destaques": [
      "⚽ Latini (ESP) — 22 gols · Igor Brasil — 21 · Cristiano Motta — 14",
      "🧤 Xingu (ESP) — 30 gols sofridos, o menos vazado da categoria",
      "⚽ Maguila (MEX) — 12 gols · Serginho — 9 · Léo Barbosa — 5",
      "🧤 Felipe (MEX) — 1 gol sofrido na semifinal",
      "Confrontos em 2026: México 2 × 0 · 2 × 2 · Espanha 2 × 0",
      "1º jogo: México × Espanha — 10/12, 20h · 2º jogo: 16/12 (Espanha tem a vantagem do empate)"
    ]
  },
  {
    "id": "a-final-ida",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Final · ida",
    "data": "2026-12-10",
    "titulo": "Argentina faz 3 a 0 na ida da final, e agora a pergunta é: será que o Rei vai dar a volta por cima?",
    "linhaFina": "Rafael Almeida faz dois, Alexandre marca o outro e a França precisa vencer por três gols na volta, em 17 de dezembro",
    "chapeu": "Final · ida",
    "jogo": {
      "mandante": "Argentina",
      "visitante": "França",
      "placarMandante": 3,
      "placarVisitante": 0
    },
    "corpo": [
      "A Argentina fez a lição de casa na primeira partida da final da Categoria A. Em 10 de dezembro, diante da sua torcida, venceu a França por 3 a 0 e foi para a volta com uma vantagem pesada no agregado.",
      "Os meias que já tinham levado o time à decisão voltaram a decidir. Rafael Almeida marcou duas vezes e chegou a 11 gols na temporada. Alexandre completou o placar e foi a 8. Os dois primeiros gols saíram ainda no primeiro tempo, e a França passou o resto da noite correndo atrás.",
      "Do lado francês, o destaque da noite foi o silêncio de Luiz Fellipe. O Rei, o Caça-Rato, dono de 36 gols no ano e de dois hat-tricks seguidos no mata-mata, passou em branco justamente na final. Daí a pergunta que já corre nos grupos de WhatsApp: será que o Rei vai dar a volta por cima?",
      "A conta ficou assim: a França terminou a primeira fase melhor colocada e tem a vantagem do empate no agregado. Como perdeu por três, precisa vencer a volta por três gols ou mais para seguir viva. Uma vitória por quatro de diferença garante o título dentro de campo.",
      "O jogo teve ainda quatro cartões amarelos, dois para cada lado. Belladonna e Douglas foram advertidos na Argentina, e Reseck e Pedro Tostes, na França. Belladonna chegou ao terceiro amarelo no mata-mata e está fora da volta. Rafael Almeida e Pedro Tostes seguem pendurados, com dois.",
      "O segundo jogo é em 17 de dezembro, às 21h, na casa da França."
    ],
    "destaques": [
      "⚽ Rafael Almeida (ARG) — 2 gols",
      "⚽ Alexandre (ARG)",
      "🟨 Belladonna (ARG) · Douglas (ARG) · Reseck (FRA) · Pedro Tostes (FRA)",
      "👑 Luiz Fellipe (FRA) — em branco na ida",
      "Belladonna (ARG) suspenso para a volta · pendurados: Rafael Almeida (ARG) e Pedro Tostes (FRA)",
      "2º jogo: França × Argentina — 17/12, 21h (a França precisa vencer por 3 gols ou mais)"
    ]
  },
  {
    "id": "b-final-ida",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Final · ida",
    "data": "2026-12-10",
    "titulo": "Final da B começa empatada: México 1 a 1 Espanha, e a taça fica para a volta",
    "linhaFina": "Maguila abre o placar para o México, Cristiano Motta empata para a Espanha, que ainda tem a vantagem do empate em 16 de dezembro",
    "chapeu": "Final · ida",
    "jogo": {
      "mandante": "México",
      "visitante": "Espanha",
      "placarMandante": 1,
      "placarVisitante": 1
    },
    "corpo": [
      "A decisão da Categoria B ficou toda aberta. Em 10 de dezembro, México e Espanha empataram por 1 a 1 no primeiro jogo da final, e o campeão só sai na volta.",
      "O México saiu na frente ainda no primeiro tempo, com gol de Maguila, que chegou a 13 na temporada e confirmou o papel de homem de decisão. A Espanha respondeu no segundo tempo com Cristiano Motta, que foi a 15 gols e manteve a equipe viva com o resultado de que precisava.",
      "O empate favorece quem joga em casa na volta: a Espanha, melhor colocada na primeira fase, tem a vantagem do empate no agregado. O México, portanto, precisa vencer para levantar a taça.",
      "Faltou frieza para o mandante nas chances finais, e faltou ousadia para o visitante tirar o jogo do equilíbrio. A noite teve ainda três amarelos: Mitidieri e Ratinho, do México, e André Freixo, da Espanha.",
      "O segundo jogo é em 16 de dezembro, às 20h, na casa da Espanha."
    ],
    "destaques": [
      "⚽ Maguila (MEX)",
      "⚽ Cristiano Motta (ESP)",
      "🟨 Mitidieri (MEX) · Ratinho (MEX) · André Freixo (ESP)",
      "2º jogo: Espanha × México — 16/12, 20h (a Espanha tem a vantagem do empate)"
    ]
  },
  {
    "id": "b-final-volta",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Final · volta",
    "data": "2026-12-16",
    "titulo": "Espanha é campeã da Categoria B: 2 a 0 no México e 3 a 1 no agregado",
    "linhaFina": "Tevez e Cristiano Motta marcam no primeiro tempo, Xingu não é vazado e a taça fica com a líder da primeira fase",
    "chapeu": "Final · volta",
    "jogo": {
      "mandante": "Espanha",
      "visitante": "México",
      "placarMandante": 2,
      "placarVisitante": 0
    },
    "corpo": [
      "A Espanha é a campeã da Categoria B do APAMAIÃO 2026. Em 16 de dezembro, em casa, venceu o México por 2 a 0 na volta da final, depois do 1 a 1 da ida, e fechou o agregado em 3 a 1.",
      "O jogo foi decidido ainda no primeiro tempo. Tevez e Cristiano Motta marcaram, e a Espanha passou a etapa final administrando a vantagem diante de um México que não encontrou espaço. Cristiano Motta chegou a 16 gols na temporada, e Tevez foi a 4.",
      "Atrás, o time de Xingu manteve a coerência da campanha: o goleiro espanhol não foi vazado na decisão e fechou o torneio como o menos vazado da categoria. Com o título, a Espanha coroa uma temporada em que liderou a primeira fase com 81 pontos.",
      "O México termina o ano com a cabeça erguida. Chegou à final goleando Portugal na semifinal, segurou o empate na ida e só caiu na volta. Mitidieri recebeu amarelo, assim como Igor Brasil, pelo lado espanhol.",
      "A Categoria A fecha a temporada na noite de 17 de dezembro, às 21h, com França × Argentina."
    ],
    "destaques": [
      "🏆 Espanha, campeã da Categoria B 2026",
      "⚽ Tevez (ESP)",
      "⚽ Cristiano Motta (ESP) — 16 gols no ano",
      "🟨 Igor Brasil (ESP) · Mitidieri (MEX)",
      "Agregado: Espanha 3 × 1 México",
      "Ida 1 × 1 · Volta 2 × 0"
    ]
  },
  {
    "id": "b-terceiro",
    "categoria": "B",
    "tipo": "jogo",
    "rodada": "Final · volta",
    "data": "2026-12-16",
    "titulo": "Uruguai vira, faz 4 a 1 em Portugal e fica com o terceiro lugar da Categoria B",
    "linhaFina": "Portugal sai na frente, mas Eloir faz dois e Ricardinho e Waltinho completam a virada no segundo tempo",
    "chapeu": "Terceiro lugar · Categoria B",
    "jogo": {
      "mandante": "Portugal",
      "visitante": "Uruguai",
      "placarMandante": 1,
      "placarVisitante": 4
    },
    "corpo": [
      "O Uruguai fechou o campeonato no pódio. Em 16 de dezembro, na disputa do terceiro lugar da Categoria B, virou o jogo contra Portugal e venceu por 4 a 1.",
      "Portugal começou melhor e abriu o placar ainda no primeiro tempo. Mas o segundo tempo foi todo uruguaio. Eloir marcou duas vezes e chegou a 17 gols no ano, entrando no grupo dos maiores artilheiros da categoria. Ricardinho e Waltinho completaram a virada, e o 1 a 4 já estava no placar perto do fim.",
      "Para Portugal, fica o orgulho de uma campanha que passou pelas quartas e chegou à semifinal. O Uruguai leva o bronze, com a camisa que sempre foi respeitada pelas outras seleções.",
      "Daniel recebeu amarelo pelo lado uruguaio."
    ],
    "destaques": [
      "⚽ Eloir (URU) — 2 gols · 17 no ano",
      "⚽ Ricardinho (URU)",
      "⚽ Waltinho (URU)",
      "⚽ Machado (POR)",
      "🟨 Daniel (URU)",
      "Terceiro lugar: Uruguai"
    ]
  },
  {
    "id": "a-final-volta",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Final · volta",
    "data": "2026-12-17",
    "titulo": "O Rei foi coroado! França vira a final com 5 a 1 na Argentina e é campeã da Categoria A",
    "linhaFina": "Depois de perder por 3 a 0 na ida, a França faz cinco, Topiquinho marca duas vezes, Luiz Fellipe fecha com 37 gols no ano e o título vem por 5 a 4 no agregado",
    "chapeu": "Final · volta",
    "jogo": {
      "mandante": "França",
      "visitante": "Argentina",
      "placarMandante": 5,
      "placarVisitante": 1
    },
    "corpo": [
      "A pergunta da semana ganhou resposta em campo: o Rei deu a volta por cima. Em 17 de dezembro, a França goleou a Argentina por 5 a 1 e transformou o 3 a 0 sofrido na ida em um título por 5 a 4 no agregado. É a campeã da Categoria A do APAMAIÃO 2026.",
      "A França precisava vencer por três gols de diferença e fez quatro. Abriu o placar ainda no primeiro tempo, voltou do intervalo com a vantagem e, no segundo tempo, passou a máquina: a Argentina descontou, mas viu a França chegar ao 3 a 1 antes da metade da etapa e ao 4 a 1 pouco depois. O quinto foi um presente de Flavinho, que mandou contra o próprio gol.",
      "Entre os gols de verdade, Topiquinho foi o grande nome da noite, com dois, e chegou a 24 na temporada. Reseck também marcou e foi a 8. E Luiz Fellipe, o Caça-Rato, o Rei, fez o dele na hora certa: foi a 37 gols em 2026 e fecha o ano como o maior artilheiro da Categoria A, quatro à frente de Luizinho Costela.",
      "A Argentina, que tinha construído a vantagem da ida com dois gols de Rafael Almeida e um de Alexandre, ainda descontou com Rafael, que chegou a 12 gols no ano. Perde a taça, mas termina a temporada de cabeça erguida: chegou à final passando por Alemanha e Espanha.",
      "A noite teve ainda oito amarelos: Gilmar, Xingu, Rico, Topiquinho e Luiz Fellipe, pela França, e Somália, Victor Careca e Caroço, pela Argentina."
    ],
    "destaques": [
      "🏆 França, campeã da Categoria A 2026",
      "⚽ Topiquinho (FRA) — 2 gols · 24 no ano",
      "⚽ Reseck (FRA) · Luiz Fellipe (FRA) — 37 gols no ano, artilheiro da categoria",
      "⚽ Flavinho (ARG) — gol contra",
      "⚽ Rafael Almeida (ARG) — 12 gols no ano",
      "🟨 Gilmar · Xingu · Rico · Topiquinho · Luiz Fellipe (FRA) · Somália · Victor Careca · Caroço (ARG)",
      "Agregado: França 5 × 4 Argentina · Ida 0 × 3 · Volta 5 × 1"
    ]
  },
  {
    "id": "a-terceiro",
    "categoria": "A",
    "tipo": "jogo",
    "rodada": "Final · volta",
    "data": "2026-12-17",
    "titulo": "Espanha e Inglaterra empatam em 2 a 2, e a Espanha fica com o terceiro lugar da Categoria A",
    "linhaFina": "Luizinho Costela e Bruno Pão marcam dois cada; o critério de desempate dá o bronze aos espanhóis, que terminaram a primeira fase na frente",
    "chapeu": "Terceiro lugar · Categoria A",
    "jogo": {
      "mandante": "Espanha",
      "visitante": "Inglaterra",
      "placarMandante": 2,
      "placarVisitante": 2
    },
    "corpo": [
      "O terceiro lugar da Categoria A foi decidido no critério de desempate. Em 17 de dezembro, Espanha e Inglaterra empataram por 2 a 2 em um jogo movimentado, e o bronze ficou com os espanhóis, melhor colocados na primeira fase.",
      "A Espanha saiu na frente ainda no primeiro tempo, mas a Inglaterra reagiu e o jogo ficou franco: no segundo tempo já estava 2 a 2, e nenhum dos dois conseguiu desempatar nos minutos finais.",
      "O duelo dos artilheiros foi o prato principal da noite. Luizinho Costela fez os dois da Espanha e chegou a 33 gols na temporada, o vice-artilheiro da categoria. Do outro lado, Bruno Pão também marcou duas vezes e foi a 10.",
      "Mauricio Batata, da Espanha, e Allan Titonelli, da Inglaterra, receberam amarelo.",
      "A Inglaterra termina com a cabeça erguida: oitava colocada na primeira fase, derrubou o líder Uruguai nas quartas e chegou à semifinal."
    ],
    "destaques": [
      "⚽ Luizinho Costela (ESP) — 2 gols · 33 no ano, vice-artilheiro",
      "⚽ Bruno Pão (ING) — 2 gols",
      "🟨 Mauricio Batata (ESP) · Allan Titonelli (ING)",
      "Terceiro lugar: Espanha (vantagem do empate)"
    ]
  },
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
