// Motor do "Pergunte ao Professor": 100% no navegador, sem API.
// 1) regulamento do APAMAIÃO (fonte oficial, sempre citada); 2) base interna de regras gerais (Fut7/futebol de campo), só quando o
// regulamento não responde. Pipeline: normalizar → tokenizar → stopwords → stemmer PT (RSLP simplificado) → correção de digitação
// → sinônimos/paráfrases → BM25 (item, frase e seção) + bônus (números, termos raros, bigramas, intenção da pergunta) → citações.
import { REGULAMENTO } from './regulamento.data';
import { BaseGeral, FICHAS_GERAIS } from './regras-gerais.data';
import { RESPOSTAS_CHAVE } from './respostas-chave.data';

/* ============================== tipos de saída ============================== */

/** Pedaço de texto para o template: m = termo casado (<mark>), n = número em destaque. */
export interface Seg { t: string; m?: boolean; n?: boolean }

export interface BlocoCitado { tipo: 'p' | 'li'; rotulo?: string; segs: Seg[] }

export interface Citacao {
  id: string;
  numero: string;
  /** "5. Do não comparecimento de atletas" */
  secao: string;
  subtitulo?: string;
  pagina: number;
  blocos: BlocoCitado[];
}

/** Ficha da base interna de regras gerais (NÃO é o regulamento do APAMAIÃO). */
export interface FichaCitada {
  id: string;
  tema: string;
  base: BaseGeral;
  /** "Fut7" | "futebol de campo" */
  baseRotulo: string;
  fonte: string;
  segs: Seg[];
}

export type ModoResposta = 'chave' | 'regulamento' | 'misto' | 'geral' | 'nada';

export interface RespostaMotor {
  modo: ModoResposta;
  /** 'alta' quando o REGULAMENTO do APAMAIÃO responde com confiança */
  confianca: 'alta' | 'baixa';
  /** resposta objetiva sintetizada (resposta-chave): número ou fato primeiro; números em destaque */
  objetiva: Seg[] | null;
  /** frase de maior pontuação do regulamento (null quando ele não responde) */
  curta: Seg[] | null;
  /** quando a frase campeã termina em ":", os subitens que vêm a seguir */
  curtaLista: Seg[][];
  /** item (id) onde está a frase curta */
  curtaItem: string | null;
  citacoes: Citacao[];
  /** base geral: "Fut7", "futebol de campo" ou "Fut7 e futebol de campo" ('' se não usada) */
  geralRotulo: string;
  geralCurta: Seg[] | null;
  geral: FichaCitada[];
}

/* ============================== normalização ============================== */

export const normalizar = (s: string): string =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Palavras de ligação e verbos comuns de pergunta: não carregam assunto. */
const STOP = new Set(normalizar(`
a o as os um uma uns umas de do da dos das em no na nos nas num numa por para pra pro com sem sobre ao aos à às e ou mas
que se qual quais quanto quantos quantas quanta como quando onde quem eu me meu minha seu sua ele ela eles elas lhe
é ser são sao foi era tem têm ter tenho pode podem posso poder podemos vai vao fica ficam acontece acontecer existe existem existir há ha mais menos
muito já ja não nao tambem também ainda cada todo toda todos todas qualquer algum alguma esse essa isso este esta isto
seguinte meio dela dele deles delas suas seus pelo pela pelos pelas até ate entre deve devem deverá deveria
faz fazem fazer ocorre ocorrer rola sera serao sendo estao estar esta tinha tenha tiver tiverem haver havera
regra regras regulamento regulamentos explica explique diga dizer fale gostaria saber quero queria preciso precisa significa
pergunta duvida professor apamaiao apamaia aqui la so soh vez vezes entao pois porque funciona funcionam funcionamento serve
`).split(/\s+/).filter(Boolean));

/** Marcadores de "qual base": ficam fora do placar, só orientam a escolha entre Fut7 e futebol de campo. */
const META = new Set(['fut7', 'futcampo']);

/** "w.o", "w.o." e "w o" viram "wo"; Fut7/society e futebol de campo viram marcadores. */
function prepararTexto(s: string): string {
  return normalizar(s)
    .replace(/\bw\.?\s?o\b\.?/g, 'wo')
    .replace(/(\d)\s*x\s*(\d)/g, '$1 x $2')
    .replace(/\bfut(?:ebol)?\s?-?\s?7\b/g, 'fut7')
    .replace(/\b(?:futebol society|society|sosaite|futsociety)\b/g, 'fut7')
    .replace(/\b(?:futebol de campo|futebol profissional|futebol oficial|ifab|fifa|regras do jogo|campo de 11|futebol de 11|11 jogadores)\b/g, 'futcampo');
}

/* ============================== stemmer PT (RSLP simplificado) ============================== */

/** [sufixo, tamanho mínimo do radical que sobra, substituição]. Aplica-se só o primeiro que casar. */
const SUFIXOS: [string, number, string][] = [
  ['mente', 4, ''],
  ['encia', 3, 'ent'], ['ancia', 3, 'ant'], ['anca', 3, ''], ['enca', 3, ''],
  ['issimo', 3, ''], ['zinho', 3, ''], ['inho', 3, ''], ['inha', 3, ''],
  ['icao', 2, ''], ['acao', 2, ''], ['ucao', 2, ''], ['cao', 3, ''], ['sao', 3, 's'],
  ['amento', 3, ''], ['imento', 3, ''], ['mento', 3, ''],
  ['idade', 3, ''], ['ismo', 3, ''], ['ista', 3, ''], ['avel', 3, ''], ['ivel', 3, ''],
  ['ao', 4, ''],
  // verbos
  ['aremos', 3, ''], ['eremos', 3, ''], ['iremos', 3, ''], ['assemos', 3, ''], ['essemos', 3, ''], ['issemos', 3, ''],
  ['aramos', 3, ''], ['eramos', 3, ''], ['iramos', 3, ''], ['avamos', 3, ''],
  ['ariam', 3, ''], ['eriam', 3, ''], ['iriam', 3, ''], ['assem', 3, ''], ['essem', 3, ''], ['issem', 3, ''],
  ['arao', 3, ''], ['erao', 3, ''], ['irao', 3, ''], ['avam', 3, ''],
  ['ando', 3, ''], ['endo', 3, ''], ['indo', 3, ''], ['amos', 3, ''], ['emos', 3, ''], ['imos', 3, ''],
  ['aram', 3, ''], ['eram', 3, ''], ['iram', 3, ''], ['arem', 3, ''], ['erem', 3, ''], ['irem', 3, ''],
  ['asse', 3, ''], ['esse', 3, ''], ['isse', 3, ''], ['aste', 3, ''], ['este', 3, ''], ['iste', 3, ''],
  ['ava', 3, ''], ['ado', 3, ''], ['ido', 3, ''], ['ada', 3, ''], ['ida', 3, ''],
  ['ou', 3, ''], ['eu', 3, ''], ['iu', 3, ''], ['ei', 3, ''], ['ar', 3, ''], ['er', 3, ''], ['ir', 3, ''], ['am', 3, ''], ['em', 3, ''],
  ['ia', 3, ''], ['io', 3, ''],
];

/**
 * Stemmer leve para português: plural → um sufixo (nominal/verbal) → vogal final → regularização.
 * faltar/faltou/faltas/falta/faltando → "falt"; suspenso/suspensão/suspender → "suspend"; expulso/expulsão/expulsar → "expuls".
 */
export function radical(p: string): string {
  if (/^\d/.test(p) || p.length <= 3) return p;
  let w = p;
  // plural
  if (/(a|o)es$/.test(w) && w.length > 4) w = w.replace(/(a|o)es$/, 'ao');
  else if (/ais$/.test(w) && w.length > 4) w = w.slice(0, -3) + 'al';
  else if (/eis$/.test(w) && w.length > 4) w = w.slice(0, -3) + 'el';
  else if (/ois$/.test(w) && w.length > 4) w = w.slice(0, -3) + 'ol';
  else if (/ns$/.test(w)) w = w.slice(0, -2) + 'm';
  else if (/(or|ar|er)es$/.test(w) && w.length > 5) w = w.slice(0, -2);
  else if (w.endsWith('s') && !w.endsWith('ss') && w.length > 3) w = w.slice(0, -1);
  // um sufixo
  let tirou = false;
  for (const [suf, min, sub] of SUFIXOS) {
    if (w.endsWith(suf) && w.length - suf.length >= min) { w = w.slice(0, -suf.length) + sub; tirou = true; break; }
  }
  // vogal final
  if (!tirou && w.length > 3 && /[aeo]$/.test(w)) w = w.slice(0, -1);
  // suspenso/suspender, defesa/defender
  if (w.length >= 6 && w.endsWith('ens')) w = w.slice(0, -1) + 'd';
  return w;
}

/** Todas as palavras (com stopwords) em radical. */
function tokensBrutos(texto: string): string[] {
  return (prepararTexto(texto).match(/[a-z0-9]+/g) ?? []).map(radical);
}

/** Radicais sem stopwords nem marcadores, na ordem. */
function tokensUteis(texto: string): string[] {
  return (prepararTexto(texto).match(/[a-z0-9]+/g) ?? []).filter(w => !STOP.has(w) && !META.has(w)).map(radical);
}

/* ============================== sinônimos e paráfrases ============================== */

interface GrupoSin { quando: string[]; expande: string[]; peso?: number }

/** `quando`: frases que, aparecendo na pergunta, acrescentam os termos de `expande` (peso menor que o das palavras da pergunta). */
const SINONIMOS: GrupoSin[] = [
  { quando: ['wo', 'nao comparecimento', 'ausencia do time', 'ausencia da equipe', 'time nao aparece', 'time nao comparece', 'equipe nao comparece', 'nao aparece', 'nao compareceu', 'time faltou', 'equipe faltou'],
    expande: ['wo', 'nao comparecimento', 'partida nao realizada', 'derrotada', 'minimo atletas', '6 x 0'] },
  { quando: ['cartao vermelho', 'vermelho', 'expulsao', 'expulso', 'expulsar', 'expulsa'],
    expande: ['cartao vermelho', 'expulso', 'suspenso automaticamente', 'jogo'] },
  { quando: ['amarelo', 'cartao amarelo', 'advertencia', 'advertido'],
    expande: ['cartao amarelo', 'advertido', 'acumular tres cartoes'] },
  { quando: ['bonus', 'bonificacao', 'pontos extras', 'ponto extra', 'pontos a mais'],
    expande: ['bonificacao', 'pontos', 'adicionados', 'tpg'] },
  { quando: ['campeao do turno', 'campea do turno', 'campeao de cada turno', 'vencedor do turno', 'ganhar o turno', 'ganha o turno', 'vencer o turno', 'vence o turno', 'quem ganha o turno'],
    expande: ['campea turno', 'bonificacao', 'tres pontos', 'tpg', 'medalhas'] },
  { quando: ['vice campeao', 'vice do turno', 'vice campea', 'vice'],
    expande: ['vice campea', 'turno', 'bonificacao', 'um ponto'] },
  { quando: ['tpg', 'pontos ganhos', 'total de pontos', 'total de pontos ganhos'],
    expande: ['tpg', 'total pontos ganhos', 'pontos', 'primeira fase'] },
  { quando: ['desempate', 'desempatar', 'empate no tpg', 'empatar na classificacao', 'empatados', 'criterio de desempate', 'criterios de desempate'],
    expande: ['criterios desempate', 'empate tpg', 'maior numero vitorias', 'saldo gols', 'sorteio'] },
  { quando: ['suspensao', 'suspenso', 'suspende', 'suspender', 'suspendido', 'gancho', 'fica de fora', 'cumprir suspensao'],
    expande: ['suspenso', 'suspensao', 'jogo', 'punicao'] },
  { quando: ['faltas do atleta', 'faltas de um atleta', 'faltas um atleta', 'faltas o atleta', 'faltas do jogador', 'faltas de um jogador', 'faltas um jogador', 'faltas o jogador', 'limite de faltas do atleta', 'faltas de atleta', 'faltas pode ter', 'falta do atleta', 'nao jogou', 'nao jogar', 'nao compareceu o atleta', 'atleta faltou', 'jogador faltou', 'ausencia do atleta', 'ausencia de atleta', 'ausencia de jogador'],
    expande: ['atleta', 'completar nona falta', 'faltas maximo', 'proporcionalidade', 'substituicao', 'sumula', 'primeira fase'] },
  { quando: ['goleiro', 'goleiros', 'arqueiro', 'arqueiros', 'goleirao', 'goleira'],
    expande: ['goleiro'] },
  { quando: ['goleiro by', 'goleiro reserva', 'goleiro de reserva', 'by', 'goleiro substituto', 'goleiro suplente'],
    expande: ['goleiro by', 'lista de espera', 'goleiro reserva', 'acionado', 'diretor de goleiros'] },
  { quando: ['mata mata', 'mata-mata', 'segunda fase', 'fase final', 'playoff', 'playoffs', 'eliminatoria', 'eliminatorias', 'fase eliminatoria'],
    expande: ['segunda fase', 'semifinal', 'final', 'vantagem', 'dois jogos', 'classificar'] },
  { quando: ['semifinal', 'semi final', 'semi'], expande: ['semifinal', 'quatro equipes', 'dois jogos'] },
  { quando: ['final', 'grande final', 'decisao'], expande: ['final', 'vantagem', 'terceiro lugar'] },
  { quando: ['inscricao', 'inscrever', 'inscrever-se', 'inscrito', 'inscricoes', 'pre inscricao', 'entrar no campeonato', 'participar do campeonato', 'novo atleta', 'atleta novo'],
    expande: ['inscricao', 'lista de espera', 'peneira', 'prioridade', 'criterios'] },
  { quando: ['lista de espera', 'fila de espera', 'espera'], expande: ['lista de espera', 'atletas espera', 'trocas', 'completar'] },
  { quando: ['tempo de jogo', 'tempo minimo', 'minutos em campo', 'tempo em campo', 'quanto tempo o atleta joga', 'tempo que o atleta joga', 'tempo regulamentar', 'tempo de campo'],
    expande: ['tempo minimo', '15 minutos', '25 minutos', 'direito de jogar', 'sumula', 'obrigatoriedade'] },
  { quando: ['duracao', 'quanto tempo dura', 'dura o jogo', 'dura a partida', 'duracao do jogo', 'duracao da partida', 'tempos de jogo', 'minutos tem o jogo', 'minutos tem a partida', 'intervalo'],
    expande: ['dois tempos', '25 minutos', 'intervalo', 'partidas divididas'] },
  { quando: ['substituicao', 'substituir', 'substituido', 'substituicoes', 'troca', 'trocar', 'trocas', 'trocado', 'trocar de atleta', 'trocar jogador'],
    expande: ['substituicao', 'troca', 'substituido', 'regras para troca', 'nota igual ou inferior'] },
  { quando: ['saida de jogador', 'substituir durante o jogo', 'substituicao durante o jogo', 'entrada e saida', 'sair do campo'],
    expande: ['grade', 'mesario', 'saida entrada', 'substituto', 'decorrer da partida'] },
  { quando: ['uniforme', 'camisa', 'calcao', 'meiao', 'meia', 'chuteira', 'chuteiras', 'trava', 'travas', 'sem uniforme', 'faixa'],
    expande: ['uniforme', 'camisa', 'chuteira', 'padrao', 'mesario'] },
  { quando: ['idade', 'idade minima', 'anos', 'velho', 'velhos', 'nova idade', 'quantos anos'],
    expande: ['idade minima', 'anos completos', 'categoria a', 'categoria b', 'ingresso'] },
  { quando: ['pagamento', 'pagar', 'mensalidade', 'inadimplente', 'inadimplencia', 'devendo', 'atrasado', 'taxa', 'taxas', 'valor', 'mensalidades'],
    expande: ['inadimplente', 'obrigacoes financeiras', 'dia 10', 'taxa', 'pagamento', 'suspenso'] },
  { quando: ['protesto', 'recurso', 'recorrer', 'contestar', 'reclamar', 'apelar', 'apelacao'],
    expande: ['protesto', 'recurso', 'prazo', '48 horas', 'pdf', 'instancia unica', 'diretoria'] },
  { quando: ['prazo', 'prazos'], expande: ['prazo', 'horas', 'ate'] },
  { quando: ['faltas por tempo', 'faltas coletivas', 'falta coletiva', 'limite de faltas por tempo', 'faltas da equipe', 'faltas do time', 'faltas de cada tempo', 'faltas em cada tempo', 'sexta falta', 'setima falta', 'tiro livre direto', 'faltas por equipe', 'quantas faltas a equipe', 'quantas faltas o time', 'quantas faltas por tempo'],
    expande: ['limite de faltas', 'limite 6 faltas cada tempo', 'tiro livre direto', 'ultrapasse equipe adversaria', 'infratora'] },
  { quando: ['lesao', 'lesionado', 'contusao', 'machucado', 'machucou', 'machuca', 'sangue', 'sangrando', 'ferimento'],
    expande: ['lesao', 'lesionado', 'contusao', 'sangrando', 'deixar o campo', 'mesario', 'sumula', 'tempo minimo'] },
  { quando: ['vitoria', 'vitorias', 'vence', 'vencer', 'ganhar o jogo', 'ganha o jogo', 'pontos por vitoria', 'pontos por jogo', 'valor da vitoria', 'vale a vitoria'],
    expande: ['vitoria vale', 'tres pontos', 'empate um ponto', 'qualquer fase'] },
  { quando: ['empate', 'empatar', 'empatou'], expande: ['empate', 'um ponto', 'vale'] },
  { quando: ['arbitro', 'arbitragem', 'juiz', 'apito', 'apitador'], expande: ['arbitro', 'arbitragem'] },
  { quando: ['mesario', 'sumula', 'mesa', 'apontador'], expande: ['mesario', 'sumula', 'anotacao', 'relatorio'] },
  { quando: ['quantos times', 'quantas equipes', 'quantos times jogam', 'numero de equipes', 'numero de times', 'quantas equipes jogam', 'quantos times tem', 'quantas equipes tem'],
    expande: ['onze equipes', 'categoria a', 'categoria b', 'certame', 'disputado'] },
  { quando: ['quantos jogadores', 'quantos atletas', 'numero de jogadores', 'numero de atletas', 'tamanho do time', 'elenco', 'plantel', 'quantos jogam'],
    expande: ['goleiro', 'atletas de linha', 'reservas', 'dez atletas', 'onze equipes'] },
  { quando: ['tolerancia', 'atraso', 'atrasar', 'atrasado', 'atrasou', 'demora', 'horario'],
    expande: ['tolerancia', 'cinco minutos', 'horario', 'inicio', 'numero minimo', 'apito'] },
  { quando: ['chuva', 'interrompido', 'interrupcao', 'interrompida', 'suspenso por chuva', 'falta de energia', 'forca maior', 'temporal'],
    expande: ['interrupcao', 'forca maior', 'chuvas', 'placar do momento', 'minuto', 'novo jogo'] },
  { quando: ['faltou jogador no meio do jogo', 'sem jogadores', 'sem jogador', 'falta de jogadores', 'falta de atletas', 'jogadores suficientes', 'sem atletas', 'insuficiencia', 'insuficiencia de atletas', 'menos de cinco', 'abandonar', 'abandono', 'time vai embora', 'perde por falta de jogadores'],
    expande: ['insuficiencia de atletas', 'numero minimo', 'perdedora', '5 x 0', 'perdera 1 ponto'] },
  { quando: ['zerados', 'zerar', 'zera', 'zerado', 'cartoes zerados', 'zeram os cartoes', 'zeram'],
    expande: ['cartoes serao zerados', 'segunda fase'] },
  { quando: ['capitao', 'braçadeira', 'bracadeira'], expande: ['capitao', 'braçadeira', 'arbitro', 'dirigir'] },
  { quando: ['alcool', 'cerveja', 'bebida', 'bebado', 'embriagado'], expande: ['alcool', 'consumo', 'dependencias', 'escola'] },
  { quando: ['carrinho', 'carrinhos'], expande: ['carrinho', 'falta', 'cartao'] },
  { quando: ['agressao', 'briga', 'brigar', 'bater', 'soco', 'xingar', 'ofensa', 'ofender', 'palavrao', 'desrespeito', 'agredir', 'brigou'],
    expande: ['agressao fisica', 'injurioso', 'grosseira', 'pena', 'punicao', 'jogos', 'diretoria', 'antidesportivo'] },
  { quando: ['tecnico', 'auxiliar tecnico', 'treinador'], expande: ['tecnico', 'auxiliar', 'grade', 'sumula', 'um integrante'] },
  { quando: ['dobra', 'dobrar', 'jogar nas duas categorias', 'jogar em duas categorias', 'categoria b na a', 'completar a categoria a'],
    expande: ['dobra', 'categoria b', 'completar', 'categoria a', 'nao poderao'] },
  { quando: ['vantagem', 'vantagem do empate', 'vantagem de dois empates', 'melhor campanha', 'melhor colocado'],
    expande: ['vantagem', 'dois empates', 'maior tpg', 'primeira fase'] },
  { quando: ['classificar', 'classificacao', 'classifica', 'classificados', 'rebaixado', 'eliminado', 'avanca', 'avancar', 'quem passa'],
    expande: ['classificar', 'oito equipes', 'maior tpg'] },
  { quando: ['peneira', 'peneiras', 'teste', 'avaliacao'], expande: ['peneira', 'inscricao', 'lista de espera', 'atleta novo'] },
  { quando: ['convidado', 'ex aluno', 'ex alunos', 'pai de aluno', 'pais', 'responsavel financeiro'],
    expande: ['pai de aluno', 'ex aluno', 'convidado', 'prioridade', 'preferencia', 'vaga'] },
  { quando: ['pontos perdidos', 'perde ponto', 'perde pontos', 'perda de pontos', 'perder pontos', 'perde um ponto', 'penalidade'],
    expande: ['perda', 'pontos', 'perdera', 'turno', 'utilizacao indevida'] },
  { quando: ['meta', 'tiro de meta', 'escanteio', 'lateral', 'arremesso lateral', 'seis segundos', '6 segundos'],
    expande: ['seis segundos', 'tiro de meta', 'lateral', 'escanteio', 'reposicao', 'reversao'] },
  { quando: ['goleiro segura a bola', 'goleiro pode segurar', 'segurar a bola', 'posse do goleiro', 'goleiro com as maos', 'recuo', 'recuada', 'bola recuada'],
    expande: ['goleiro', 'seis segundos', 'maos', 'recuadas', 'tiro livre indireto'] },
  { quando: ['penalti', 'penalidade maxima', 'pênalti'], expande: ['penalidade maxima', 'falta', 'pontos', 'tiro livre'] },
  { quando: ['diretoria', 'direcao', 'diretor', 'diretores'], expande: ['diretoria', 'direcao', 'diretores'] },
  { quando: ['omisso', 'omissos', 'nao previsto', 'caso omisso', 'nao esta no regulamento', 'situacao nao prevista'],
    expande: ['omissos', 'nao prevista', 'diretoria soberana', 'votacao', 'maioria simples'] },
];

/** Novas paráfrases tiradas do vocabulário real do regulamento (peso padrão 0,5). */
const SINONIMOS_NOVOS: GrupoSin[] = [
  { quando: ['pode', 'posso', 'podem', 'permitido', 'permitida', 'e permitido', 'liberado', 'autorizado', 'tem direito'],
    expande: ['permitido', 'maximo', 'limite'] },
  { quando: ['punicao', 'punido', 'punir', 'castigo', 'consequencia', 'o que acontece', 'o que rola', 'o que ocorre', 'sancao', 'sancionado'],
    expande: ['pena', 'penalidade', 'suspensao', 'perda de pontos', 'punicao', 'perdera', 'consequencia'] },
  { quando: ['faltar', 'faltou', 'faltam', 'faltando', 'faltaram', 'falta', 'faltas', 'ausencia', 'ausentar', 'ausente', 'ausentou', 'nao comparecer', 'nao comparecimento', 'nao aparecer', 'nao jogar'],
    expande: ['falta', 'faltas', 'ausencia', 'nao comparecimento', 'nona falta', 'limite de faltas'], peso: 0.5 },
  { quando: ['quantos jogos', 'quantas partidas', 'quantas rodadas', 'quantos jogos pode', 'quantas vezes'],
    expande: ['jogos', 'partidas', 'rodadas', 'maximo', 'limite', 'faltas'] },
  { quando: ['goleiro reserva', 'goleiro substituto', 'goleiro de reserva', 'segundo goleiro', 'goleiro suplente'],
    expande: ['goleiro by', 'goleiro reserva', 'lista formal'] },
  { quando: ['ficar de fora', 'ficar fora', 'deixar de jogar', 'perder jogo', 'nao poder jogar'],
    expande: ['suspenso', 'suspensao', 'jogo', 'punicao', 'faltas'] },
  { quando: ['saldo', 'saldo de gols', 'diferenca de gols', 'gol average'], expande: ['saldo gols', 'criterios desempate', 'vitorias'] },
  { quando: ['artilheiro', 'artilharia', 'goleador', 'quem faz mais gols', 'maior goleador'], expande: ['artilharia', 'gols', 'computados', 'goleiros'] },
  { quando: ['premiacao', 'premio', 'premios', 'medalha', 'trofeu', 'taca'], expande: ['medalhas', 'premiadas', 'campea', 'vice campea'] },
  { quando: ['pontos', 'ponto', 'pontuacao', 'pontuar'], expande: ['pontos', 'tpg', 'vitoria', 'empate'] },
  { quando: ['jogar com menos', 'sem goleiro', 'sem o goleiro', 'goleiro nao veio', 'goleiro nao apareceu', 'faltou goleiro'],
    expande: ['goleiro by', 'jogadores de linha', 'nao comparecimento de goleiros', 'lista formal'] },
  { quando: ['cartao azul', 'expulsao temporaria'], expande: ['expulsao temporaria', 'cartao azul', 'varia liga'] },
  { quando: ['mao na bola', 'mao', 'handebol', 'bola na mao', 'tocou com a mao'], expande: ['mao', 'bola', 'deliberadamente', 'braco'] },
  { quando: ['fora de jogo', 'impedido', 'impedimento', 'posicao de impedimento'], expande: ['impedimento', 'fora de jogo', 'penultimo adversario'] },
  { quando: ['tiro de canto', 'canto'], expande: ['escanteio', 'arco de canto'] },
  { quando: ['arremesso lateral', 'lateral', 'cobranca de lateral'], expande: ['lateral', 'arremesso lateral', 'linha lateral'] },
  { quando: ['penalidade maxima', 'penalti', 'cobranca de penalti'], expande: ['penalti', 'marca', 'pe na linha'] },
  { quando: ['prorrogacao', 'tempo extra', 'tempo suplementar', 'prorrogar'], expande: ['prorrogacao', 'penaltis', 'dois tempos de 15 minutos'] },
  { quando: ['gol olimpico', 'gol de escanteio', 'gol direto de escanteio'], expande: ['gol olimpico', 'escanteio', 'diretamente'] },
  { quando: ['barreira', 'distancia da barreira', 'distancia na falta'], expande: ['barreira', 'distancia', 'tiro livre', '9 15'] },
  { quando: ['lei da vantagem', 'dar vantagem', 'seguir o jogo', 'deixar seguir'], expande: ['vantagem', 'falta', 'jogo seguir'] },
  { quando: ['acrescimo', 'acrescimos', 'desconto', 'descontos', 'tempo perdido'], expande: ['acrescimos', 'tempo perdido', 'arbitro'] },
  { quando: ['jogador sai', 'jogador saiu', 'sair de campo', 'sair do jogo'], expande: ['substituicao', 'saida', 'campo'] },
  { quando: ['chamado', 'chamar', 'chamada', 'convocar', 'convocado', 'convocacao', 'acionar', 'acionado', 'acionamento'],
    expande: ['acionado', 'acionamento', 'convocar', 'designado', 'utilizacao'], peso: 0.6 },
  { quando: ['passa do limite', 'passar do limite', 'passou do limite', 'passa de', 'passar de', 'estoura', 'estourar', 'estourou', 'ultrapassa', 'ultrapassar', 'ultrapassou', 'excede', 'exceder', 'excedeu'],
    expande: ['estourar', 'ultrapasse', 'excederem', 'limite de faltas'], peso: 0.6 },
  { quando: ['pode perder', 'podem perder', 'posso perder', 'perder jogos', 'perder quantos jogos'], expande: ['faltas', 'limite de faltas', 'nona falta', 'ausencia'] },
  { quando: ['pode faltar', 'podem faltar', 'posso faltar', 'pode ausentar', 'pode perder jogos', 'pode deixar de jogar', 'quantas faltas pode ter', 'quantas faltas pode'],
    expande: ['nona falta', 'limite de faltas', 'maximo de faltas', 'proporcionalidade', 'substituido', 'goleiros excederem'] },
  { quando: ['falar com o arbitro', 'falar com arbitro', 'conversar com o arbitro', 'reclamar com o arbitro', 'discutir com o arbitro', 'dirigir ao arbitro'],
    expande: ['dirigir ao arbitro', 'capitao', 'somente esse atleta'] },
  { quando: ['entra no meio do campeonato', 'entrar no meio do campeonato', 'entrar durante o campeonato', 'ingressar', 'ingressa', 'ingresso no campeonato', 'quanto paga', 'quanto custa', 'quanto custa entrar'],
    expande: ['taxa de inscricao', 'ingressarem ao longo do campeonato', 'proporcional', 'valor devido', 'numero de jogos'] },
  { quando: ['pais novos', 'pai novo', 'quantos pais', 'entrada de pais', 'novos pais'],
    expande: ['entrada de pais novos', 'limitada ao numero', 'ate 10 atletas', 'vagas'] },
  { quando: ['bola no arbitro', 'bola bate no arbitro', 'bola bateu no arbitro', 'bola atinge o arbitro'],
    expande: ['atingir o arbitro', 'jogada paralisada', 'reiniciada', 'posse de bola', 'ultimo time que tocou'] },
  { quando: ['substituicao durante a partida', 'substituicao durante o jogo', 'troca durante a partida', 'trocar durante o jogo', 'substituir durante a partida', 'durante a partida', 'durante o jogo'],
    expande: ['grade', 'saida e entrada', 'substituto', 'decorrer da partida', 'mesario'] },
  { quando: ['barreira', 'distancia da barreira', 'distancia na falta', 'distancia minima', 'distancia da bola'],
    expande: ['distancia minima', 'oito metros', 'respeitando', 'tiro livre'] },
];

/** Equivalências em duas vias: qualquer membro presente na pergunta puxa os demais (peso 0,6). */
const EQUIV: string[][] = [
  ['jogo', 'partida', 'rodada'],
  ['time', 'equipe', 'clube'],
  ['jogador', 'atleta', 'jogadores'],
  ['goleiro', 'arqueiro', 'goleirao'],
  ['punicao', 'pena', 'penalidade', 'castigo', 'sancao'],
  ['limite', 'maximo', 'teto'],
  ['cartao', 'advertencia'],
  ['expulsao', 'expulso', 'vermelho'],
  ['suspensao', 'suspenso', 'gancho'],
  ['pagar', 'pagamento', 'mensalidade'],
  ['multa', 'taxa'],
  ['reserva', 'suplente'],
  ['cobrar', 'cobranca'],
  ['placar', 'resultado'],
  ['gol', 'tento'],
  ['uniforme', 'camisa', 'camiseta'],
  ['chuteira', 'calcado'],
  ['arbitro', 'juiz', 'arbitragem'],
];

const GRUPOS: GrupoSin[] = [
  ...SINONIMOS,
  ...SINONIMOS_NOVOS,
  ...EQUIV.flatMap(g => g.map(m => ({ quando: [m], expande: g.filter(x => x !== m), peso: 0.6 }))),
];

/* ============================== índice (memoizado) ============================== */

interface Flags { num: boolean; palNum: boolean; pun: boolean; perm: boolean; prazo: boolean }
interface Frase { item: number; bloco: number; texto: string; tf: Map<string, number>; len: number; bigramas: Set<string>; fl: Flags }
interface ItemIdx {
  id: string; numero: string; pagina: number; secao: string; subtitulo?: string; cap: number;
  blocos: { tipo: 'p' | 'li'; rotulo?: string; texto: string }[];
  tf: Map<string, number>; len: number; presentes: Set<string>; fl: Flags;
  /** radicais do título/tema do item (só na base geral) */
  titulo: Set<string>;
  /** perguntas de exemplo normalizadas (base geral) e bigramas do item inteiro */
  perguntas: string[];
  bigs: Set<string>;
}
interface Indice {
  itens: ItemIdx[]; frases: Frase[]; idf: Map<string, number>; idfRaro: number; avgItem: number; avgFrase: number;
  secoes: { tf: Map<string, number>; len: number }[]; avgSecao: number;
}
interface Fonte {
  id: string; numero: string; pagina: number; secao: string; subtitulo?: string; cap: number;
  blocos: { tipo: 'p' | 'li'; rotulo?: string; texto: string }[];
  titulo?: string;
  perguntas?: string[];
  /** texto extra que entra no índice do item, com peso (contexto da seção, tema e pergunta de exemplo) */
  extras: { texto: string; peso: number }[];
}

const NUM_PAL = new Set(['um', 'uma', 'dois', 'duas', 'tres', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'quinze', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'hum']);

const RE_PUN = /\b(perd\w*|suspens\w*|suspend\w*|punid\w*|punic\w*|penaliz\w*|penalid\w*|sanc\w*|expuls\w*|elimin\w*|derrotad\w*|cartao|cartoes|multa\w*|advert\w*|exclu\w*|desclassific\w*|wo)\b/;
const RE_PERM = /\b(permit\w*|proib\w*|ved\w*|pod(?:e|em|era|erao|eria|eriam)|poder|obrigat\w*|nao sera|nao devera|somente|apenas)\b/;
const RE_PRAZO = /\b(prazo|data|horas?|dias?|minutos?|segundos?|antes|apos|ate|durante|inicio|momento|rodada|turno|final|tolerancia)\b|\d/;

function flagsDe(texto: string): Flags {
  const t = prepararTexto(texto);
  const toks = t.match(/[a-z0-9]+/g) ?? [];
  return {
    num: /\d/.test(t), palNum: toks.some(x => NUM_PAL.has(x)),
    pun: RE_PUN.test(t), perm: RE_PERM.test(t), prazo: RE_PRAZO.test(t),
  };
}

/** Divide em frases sem quebrar números (6.4.3), "Ex." nem "Obs.". */
function dividirFrases(texto: string): string[] {
  const protegido = texto.replace(/\b(Ex|Obs|Art|nº|n°|sr|dr)\./gi, m => m.replace('.', '\u0001'));
  const partes = protegido.split(/(?<=[.;!?])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ"“(])/);
  return partes.map(p => p.replace(/\u0001/g, '.').trim()).filter(p => p.length > 0);
}

function contar(tokens: string[], peso = 1, alvo = new Map<string, number>()): Map<string, number> {
  for (const t of tokens) alvo.set(t, (alvo.get(t) ?? 0) + peso);
  return alvo;
}

function bigramas(toks: string[]): Set<string> {
  const s = new Set<string>();
  for (let i = 0; i + 1 < toks.length; i++) s.add(toks[i] + ' ' + toks[i + 1]);
  return s;
}

function construir(fontes: Fonte[], nSecoes: number): Indice {
  const itens: ItemIdx[] = [];
  const frases: Frase[] = [];
  const secTf: Map<string, number>[] = Array.from({ length: nSecoes }, () => new Map());
  const secLen: number[] = Array(nSecoes).fill(0);
  for (const fo of fontes) {
    const idx = itens.length;
    const corpo = fo.blocos.map(b => `${b.rotulo ?? ''} ${b.texto}`).join(' ');
    const toks = tokensUteis(corpo);
    const tf = contar(toks);
    const presentes = new Set(toks);
    for (const ex of fo.extras) {
      const et = tokensUteis(ex.texto);
      contar(et, ex.peso, tf);
      for (const t of et) presentes.add(t);
    }
    contar(toks, 1, secTf[fo.cap]);
    secLen[fo.cap] += toks.length;
    itens.push({
      id: fo.id, numero: fo.numero, pagina: fo.pagina, secao: fo.secao, subtitulo: fo.subtitulo, cap: fo.cap,
      blocos: fo.blocos, tf, len: toks.length || 1, presentes, fl: flagsDe(corpo), titulo: new Set(tokensUteis(fo.titulo ?? '')),
      perguntas: (fo.perguntas ?? []).map(p => prepararTexto(p).match(/[a-z0-9]+/g)?.join(' ') ?? ''),
      bigs: fo.titulo ? bigramas([...toks, ...fo.extras.flatMap(e => tokensUteis(e.texto))]) : new Set<string>(),
    });
    fo.blocos.forEach((b, bi) => {
      for (const f of dividirFrases(b.texto)) {
        const ft = tokensUteis(f);
        if (!ft.length) continue;
        frases.push({ item: idx, bloco: bi, texto: f, tf: contar(ft), len: ft.length, bigramas: bigramas(ft), fl: flagsDe(f) });
      }
    });
  }
  const df = new Map<string, number>();
  for (const it of itens) for (const t of it.presentes) df.set(t, (df.get(t) ?? 0) + 1);
  const N = itens.length;
  const idf = new Map<string, number>();
  for (const [t, d] of df) idf.set(t, Math.log(1 + (N - d + 0.5) / (d + 0.5)));
  return {
    itens, frases, idf, idfRaro: Math.log(1 + (N - 7 + 0.5) / 7.5),
    avgItem: itens.reduce((n, i) => n + i.len, 0) / N,
    avgFrase: frases.reduce((n, f) => n + f.len, 0) / frases.length,
    secoes: secTf.map((tf, i) => ({ tf, len: secLen[i] || 1 })),
    avgSecao: secLen.reduce((a, b) => a + b, 0) / Math.max(1, nSecoes),
  };
}

interface Motor {
  reg: Indice; ger: Indice; chv: Indice;
  gatilhos: { toks: string[]; expande: string[][]; peso: number }[];
  /** vocabulário (palavra inteira → frequência) para corrigir digitação */
  palavras: Map<string, number>;
  radicais: Set<string>;
}

let _motor: Motor | null = null;

function motor(): Motor {
  if (_motor) return _motor;
  const fontesReg: Fonte[] = [];
  REGULAMENTO.forEach((cap, ci) => {
    const secao = cap.numero ? `${cap.numero}. ${cap.titulo}` : cap.titulo;
    let sub = '';
    for (const it of cap.itens) {
      if (it.subtitulo) { sub = it.subtitulo; continue; }
      fontesReg.push({
        id: it.id, numero: it.numero, pagina: it.pagina, secao, subtitulo: sub || undefined, cap: ci,
        blocos: it.blocos.map(b => ({ tipo: b.tipo, rotulo: b.rotulo, texto: b.texto })),
        extras: [{ texto: `${cap.titulo} ${sub}`, peso: 0.5 }],
      });
    }
  });
  const fontesGer: Fonte[] = FICHAS_GERAIS.map(f => ({
    id: f.id, numero: '', pagina: 0, secao: f.base === 'fut7' ? 'Fut7' : 'Futebol de campo', cap: f.base === 'fut7' ? 0 : 1,
    blocos: [{ tipo: 'p' as const, texto: f.texto }], titulo: f.tema, perguntas: f.perguntaExemplo.split(' / '),
    extras: [{ texto: f.tema, peso: 2 }, { texto: f.perguntaExemplo, peso: 1.5 }],
  }));
  const fontesChv: Fonte[] = RESPOSTAS_CHAVE.map(k => ({
    id: k.id, numero: '', pagina: 0, secao: k.tema, cap: 0,
    blocos: k.perguntas.map(p => ({ tipo: 'p' as const, texto: p })), titulo: k.tema, perguntas: k.perguntas,
    extras: [{ texto: k.tema, peso: 2 }],
  }));
  const chv = construir(fontesChv, 1);
  const reg = construir(fontesReg, REGULAMENTO.length);
  const ger = construir(fontesGer, 2);

  const palavras = new Map<string, number>();
  const radicais = new Set<string>();
  const textos: string[] = [
    ...fontesReg.flatMap(f => f.blocos.map(b => b.texto)),
    ...FICHAS_GERAIS.flatMap(f => [f.texto, f.tema, f.perguntaExemplo]),
    ...RESPOSTAS_CHAVE.flatMap(k => [k.tema, ...k.perguntas]),
    ...GRUPOS.flatMap(g => [...g.quando, ...g.expande]),
  ];
  for (const t of textos) {
    for (const w of prepararTexto(t).match(/[a-z]+/g) ?? []) {
      if (STOP.has(w) || META.has(w) || w.length < 2) continue;
      palavras.set(w, (palavras.get(w) ?? 0) + 1);
      radicais.add(radical(w));
    }
  }
  const gatilhos = GRUPOS.flatMap(g => g.quando.map(q => ({ toks: tokensBrutos(q), expande: g.expande.map(e => tokensUteis(e)), peso: g.peso ?? 0.5 })));
  _motor = { reg, ger, chv, gatilhos, palavras, radicais };
  return _motor;
}

/* ============================== correção de digitação ============================== */

/** Distância de edição (inserção, remoção, troca e transposição), com corte em `max`. */
function distancia(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const m = a.length, n = b.length;
  let prev2: number[] = [];
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    let menor = i;
    for (let j = 1; j <= n; j++) {
      const custo = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + custo);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      cur[j] = v;
      if (v < menor) menor = v;
    }
    if (menor > max) return max + 1;
    prev2 = prev; prev = cur;
  }
  return prev[n];
}

/** Palavras comuns do dia a dia que parecem erro de digitação de termos do regulamento (falar≠faltar) e não são corrigidas. */
const PROTEGIDAS = new Set(['falar', 'falam', 'fala', 'falou', 'falei', 'fazer', 'pagar', 'ganhar', 'perder', 'sair', 'saida', 'valor', 'valer', 'jogar', 'joga', 'jogam', 'bola', 'bolo', 'campo', 'canto', 'tipo']);

/** Palavra não existente no índice → a palavra mais próxima (≤1 edição de 4 a 6 letras, ≤2 acima disso). */
function corrigir(w: string, m: Motor): string {
  if (w.length < 4 || PROTEGIDAS.has(w) || m.palavras.has(w) || m.radicais.has(radical(w))) return w;
  const max = w.length <= 6 ? 1 : 2;
  let melhor = w, md = max + 1, mf = 0;
  for (const [v, freq] of m.palavras) {
    if (Math.abs(v.length - w.length) > max) continue;
    const d = distancia(w, v, max);
    if (d < md || (d === md && freq > mf)) { melhor = v; md = d; mf = freq; }
  }
  return md <= max ? melhor : w;
}

/* ============================== consulta ============================== */

interface Consulta {
  originais: string[];            // radicais úteis da pergunta (já corrigidos)
  pesos: Map<string, number>;     // originais = 1, expansões = peso do grupo
  numeros: Set<string>;
  bigramasQ: Set<string>;
  /** intenção da pergunta */
  qtd: boolean; pun: boolean; perm: boolean; quando: boolean;
  /** radicais cobertos por alguma expansão: token → expansões */
  alias: Map<string, string[]>;
  /** base citada na pergunta (Fut7 ou futebol de campo) e se a pessoa pediu a regra geral */
  base: BaseGeral | null; pedeGeral: boolean;
  corrigidas: [string, string][];
  /** pergunta normalizada (só palavras), para comparar com as perguntas de exemplo */
  textoNorm: string;
  /** termos (radicais) vindos de correção de digitação: valem menos */
  incertos: Set<string>;
  /** a pergunta parece fora do assunto: muitas palavras desconhecidas ou "corrigidas" para outra coisa */
  fora: boolean;
  /** bigramas das palavras da pergunta (sem as expansões) */
  bigramasOrig: Set<string>;
}

/** Palavras que mudam o sentido da pergunta e não podem ser diluídas (vice-campeão ≠ campeão). */
const DISTINTIVOS = new Set([radical('vice')]);

function montarConsulta(pergunta: string): Consulta {
  const m = motor();
  const prep = prepararTexto(pergunta);
  const palavras = prep.match(/[a-z0-9]+/g) ?? [];
  const corrigidas: [string, string][] = [];
  const incertos = new Set<string>();
  let desconhecidas = 0, conteudo = 0;
  const brutos: string[] = [];
  const originais: string[] = [];
  for (let w of palavras) {
    if (!STOP.has(w) && !META.has(w) && !/\d/.test(w)) {
      conteudo++;
      const c = corrigir(w, m);
      if (c !== w) { corrigidas.push([w, c]); incertos.add(radical(c)); w = c; }
      else if (w.length >= 3 && !m.palavras.has(w) && (w.length <= 4 || !m.radicais.has(radical(w)))) { desconhecidas++; incertos.add(radical(w)); }
    }
    const r = radical(w);
    brutos.push(r);
    if (!STOP.has(w) && !META.has(w)) originais.push(r);
  }
  const pesos = new Map<string, number>();
  for (const t of originais) pesos.set(t, DISTINTIVOS.has(t) ? 3 : incertos.has(t) ? 0.6 : 1);
  const alias = new Map<string, string[]>();
  const bigsExp = new Set<string>();
  for (const g of m.gatilhos) {
    const n = g.toks.length;
    if (!n) continue;
    for (let i = 0; i + n <= brutos.length; i++) {
      if (g.toks.every((t, k) => brutos[i + k] === t)) {
        const ex = g.expande.flat();
        for (const e of g.expande) for (const bg of bigramas(e)) bigsExp.add(bg);
        for (const t of ex) if (!pesos.has(t) || (pesos.get(t)! < g.peso && !originais.includes(t))) pesos.set(t, g.peso);
        for (const t of g.toks) if (!STOP.has(t)) alias.set(t, [...(alias.get(t) ?? []), ...ex]);
      }
    }
  }
  const q = prep;
  const numeros = new Set(originais.filter(t => /^\d+$/.test(t)));
  const fut7 = /\bfut7\b/.test(q), campo = /\bfutcampo\b/.test(q);
  return {
    originais, pesos, numeros, bigramasQ: new Set([...bigramas(originais), ...bigsExp]), bigramasOrig: bigramas(originais), alias, corrigidas, incertos, textoNorm: palavras.join(' '),
    fora: conteudo > 0 && desconhecidas + 0.5 * corrigidas.length > 0.5 * conteudo && desconhecidas > 0,
    qtd: /\b(quant[oa]s?|quantidade|qual (?:e )?o (?:numero|valor|maximo|minimo|limite)|maximo|minimo|limite|ate quantos|quantas vezes|valor)\b/.test(q),
    pun: /\b(o que (?:acontece|rola|ocorre)|qual (?:e )?a (?:punicao|pena|penalidade|sancao|consequencia)|punid\w*|punicao|penaliz\w*|castigo|consequencia|sancao)\b/.test(q),
    perm: /\b(pode|podem|posso|podemos|e permitido|permitid\w*|proibid\w*|autorizad\w*|liberad\w*|tem direito|da pra|vale|valido|valida)\b/.test(q),
    quando: /\b(quando|ate quando|em que momento|a partir de quando|prazo|data|horario|que dia|a que horas|quanto tempo)\b/.test(q),
    base: fut7 && !campo ? 'fut7' : campo && !fut7 ? 'campo' : null,
    pedeGeral: fut7 || campo || /\b(regra geral|regras gerais|no futebol|do futebol|futebol)\b/.test(q),
  };
}

const K1 = 1.2, B = 0.75;

function bm25(tf: Map<string, number>, len: number, avg: number, c: Consulta, ix: Indice): number {
  let s = 0;
  for (const [t, w] of c.pesos) {
    const f = tf.get(t);
    if (!f) continue;
    const idf = ix.idf.get(t) ?? 0;
    s += w * idf * (f * (K1 + 1)) / (f + K1 * (1 - B + B * len / avg));
  }
  return s;
}

function bonus(tf: Map<string, number>, bigs: Set<string>, fl: Flags, c: Consulta, ix: Indice): number {
  let b = 0;
  for (const n of c.numeros) if (tf.has(n)) b += 1.2;
  // termos raros da pergunta casados
  for (const t of c.originais) {
    const idf = ix.idf.get(t);
    if (idf && tf.has(t) && idf > ix.idfRaro) b += 0.6;
  }
  for (const g of c.bigramasQ) if (bigs.has(g)) b += c.bigramasOrig.has(g) ? 2.2 : 1.4;
  // intenção da pergunta
  if (c.qtd) b += fl.num ? 1.6 : fl.palNum ? 0.6 : 0;
  if (c.pun && fl.pun) b += 1;
  if (c.perm && fl.perm) b += 0.7;
  if (c.quando && fl.prazo) b += 0.7;
  return b;
}

/* ============================== ranking ============================== */

interface Ranqueado { idx: number; s: number; f?: Frase; cob: number }

function cobertura(it: ItemIdx, c: Consulta, ix: Indice): number {
  let tot = 0, ok = 0;
  for (const t of c.originais) {
    const idf = (ix.idf.get(t) ?? 3) * (c.incertos.has(t) ? 0.5 : 1); // palavra que não existe em lugar nenhum pesa e conta como não coberta
    tot += idf;
    if (it.presentes.has(t) || (c.alias.get(t) ?? []).some(e => it.presentes.has(e))) ok += idf;
  }
  return tot ? ok / tot : 0;
}

/** Pontua cada item por frase, por item inteiro e por seção. */
function ranquear(ix: Indice, c: Consulta, mult?: (it: ItemIdx) => number): Ranqueado[] {
  const melhorFrase = new Map<number, { f: Frase; s: number }>();
  for (const f of ix.frases) {
    const base = bm25(f.tf, f.len, ix.avgFrase, c, ix);
    if (base <= 0) continue;
    const s = base + bonus(f.tf, f.bigramas, f.fl, c, ix);
    const atual = melhorFrase.get(f.item);
    if (!atual || s > atual.s) melhorFrase.set(f.item, { f, s });
  }
  const secScore = ix.secoes.map(sc => bm25(sc.tf, sc.len, ix.avgSecao, c, ix));
  const out: Ranqueado[] = [];
  ix.itens.forEach((it, idx) => {
    const sItem = bm25(it.tf, it.len, ix.avgItem, c, ix);
    const mf = melhorFrase.get(idx);
    if (sItem <= 0 && !mf) return;
    const bonusItem = bonus(it.tf, it.bigs, it.fl, c, ix);
    let s = sItem * 0.7 + bonusItem * 0.5 + (mf ? mf.s * 0.8 : 0) + secScore[it.cap] * 0.08;
    if (it.titulo.size) s += 2 * Math.min(3, c.originais.filter(t => it.titulo.has(t)).length);
    if (c.textoNorm && it.perguntas.some(p => p === c.textoNorm)) s += 4;
    for (const d of DISTINTIVOS) if (c.originais.includes(d) && !it.presentes.has(d)) s *= 0.6;
    if (mult) s *= mult(it);
    if (s > 0) out.push({ idx, s, f: mf?.f, cob: cobertura(it, c, ix) });
  });
  return out.sort((a, b) => b.s - a.s);
}

/* ============================== calibração ============================== */

const LIM_REG = 9.5;        // pontuação mínima do melhor item do regulamento
const COB_REG = 0.45;       // fração do peso (idf) da pergunta presente no melhor item
const LIM_GER = 6;          // idem, base geral (itens menores, índice menor)
const COB_GER = 0.5;
const LIM_CHV = 12;        // resposta-chave: pontuação mínima
const COB_CHV = 0.55;      // e cobertura mínima dos termos da pergunta
const LIM_MISTO = 9;        // base geral só complementa o regulamento quando for forte

/* ============================== resposta ============================== */

/** Quebra o texto em pedaços: números em destaque (n) e termos da pergunta (m). */
export function segmentar(texto: string, termos: Set<string>, numeros: Set<string>, destacarNumeros: boolean): Seg[] {
  const out: Seg[] = [];
  let ult = 0;
  const empurrar = (t: string, m = false, n = false) => {
    if (!t) return;
    const prev = out[out.length - 1];
    if (prev && !prev.n && !n && !!prev.m === m) prev.t += t;
    else out.push({ t, ...(m ? { m: true } : {}), ...(n ? { n: true } : {}) });
  };
  for (const mt of texto.matchAll(/\d+(?:[.,]\d+)*[°ºª]?|\p{L}+/gu)) {
    const palavra = mt[0];
    const i = mt.index ?? 0;
    const gap = texto.slice(ult, i);
    const ehNum = /^\d/.test(palavra);
    const base = normalizar(palavra).replace(/[°ºª]/g, '');
    const marcado = ehNum ? numeros.has(base) : (!STOP.has(base) && termos.has(radical(base)));
    // une marcas vizinhas separadas só por espaço
    const prev = out[out.length - 1];
    if (marcado && !(ehNum && destacarNumeros) && prev?.m && !prev.n && /^\s*$/.test(gap)) {
      prev.t += gap + palavra;
    } else {
      empurrar(gap);
      if (ehNum && destacarNumeros) out.push({ t: palavra, n: true, ...(marcado ? { m: true } : {}) });
      else empurrar(palavra, marcado);
    }
    ult = i + palavra.length;
  }
  empurrar(texto.slice(ult));
  return out;
}

function citar(it: ItemIdx, termos: Set<string>, numeros: Set<string>): Citacao {
  return {
    id: it.id, numero: it.numero, secao: it.secao, subtitulo: it.subtitulo, pagina: it.pagina,
    blocos: it.blocos.map(b => ({ tipo: b.tipo, rotulo: b.rotulo, segs: segmentar(b.texto, termos, numeros, false) })),
  };
}

/** Quando a frase campeã termina em ":" (início de lista): os blocos seguintes do item ou os subitens numerados que vêm depois. */
function subitens(ix: Indice, r: Ranqueado, termos: Set<string>, numeros: Set<string>): Seg[][] {
  if (!r.f || !/:\s*$/.test(r.f.texto)) return [];
  const it = ix.itens[r.idx];
  const linhas: string[] = [];
  for (let b = r.f.bloco + 1; b < it.blocos.length && linhas.length < 6; b++) linhas.push(it.blocos[b].texto);
  if (!linhas.length && it.numero) {
    for (let i = r.idx + 1; i < ix.itens.length && linhas.length < 4; i++) {
      const nx = ix.itens[i];
      if (nx.cap !== it.cap || !nx.numero.startsWith(it.numero + '.')) break;
      linhas.push(nx.blocos.map(b => b.texto).join(' '));
    }
  }
  return linhas.map(l => segmentar(l, termos, numeros, true));
}

/** Resposta-chave em pedaços: números em destaque, referências "(item X.Y)" sem destaque. */
function segsResposta(texto: string): Seg[] {
  const out: Seg[] = [];
  for (const parte of texto.split(/(\(itens? [^)]*\))/)) {
    if (!parte) continue;
    if (/^\(itens? /.test(parte)) out.push({ t: parte });
    else out.push(...segmentar(parte, new Set(), new Set(), true));
  }
  return out;
}

const ROTULO_BASE: Record<BaseGeral, string> = { fut7: 'Fut7', campo: 'futebol de campo' };

export function responder(pergunta: string): RespostaMotor {
  const vazio: RespostaMotor = {
    modo: 'nada', confianca: 'baixa', objetiva: null, curta: null, curtaLista: [], curtaItem: null, citacoes: [],
    geralRotulo: '', geralCurta: null, geral: [],
  };
  const m = motor();
  const c = montarConsulta(pergunta);
  if (!c.originais.length) return vazio;
  const termos = new Set(c.pesos.keys());

  // 0) respostas-chave (resposta objetiva já sintetizada)
  if (!c.fora && !c.pedeGeral) {
    const rk = ranquear(m.chv, c);
    const k = rk[0];
    ultimoChave = rk.slice(0, 3).map(r => ({ id: m.chv.itens[r.idx].id, s: +r.s.toFixed(2), cob: +r.cob.toFixed(2) }));
    // a pergunta precisa parecer MESMO com uma das variações da resposta-chave (nos dois sentidos)
    const fq = k?.f;
    const parecida = !!fq && c.originais.filter(t => fq.tf.has(t) || (c.alias.get(t) ?? []).some(e => fq.tf.has(e))).length >= 0.5 * c.originais.length
      && [...fq.tf.keys()].filter(t => c.originais.includes(t)).length >= 0.5 * fq.tf.size;
    // e conter o termo mais raro da variação (a palavra que a identifica: "bola" em "bola bate no árbitro")
    const chaveRara = fq ? [...fq.tf.keys()].sort((a, b) => (m.chv.idf.get(b) ?? 0) - (m.chv.idf.get(a) ?? 0))[0] : '';
    const temRara = !!chaveRara && (c.originais.includes(chaveRara) || [...c.alias.values()].some(l => l.includes(chaveRara)));
    if (k && parecida && temRara && k.s >= LIM_CHV && k.cob >= COB_CHV) {
      const rc = RESPOSTAS_CHAVE[k.idx];
      const ids = rc.itens.map(id => m.reg.itens.find(i => i.id === id)).filter((i): i is ItemIdx => !!i);
      const tm = new Set(c.pesos.keys());
      return { ...vazio, modo: 'chave', confianca: 'alta', objetiva: segsResposta(rc.resposta), curtaItem: ids[0]?.id ?? null, citacoes: ids.map(i => citar(i, tm, c.numeros)) };
    }
  }

  // 1) regulamento do APAMAIÃO
  const rr = ranquear(m.reg, c);
  const topoR = rr[0];
  const exigeR = c.base === 'campo' ? 2 : 1; // citou futebol de campo: o regulamento do APAMAIÃO só responde se for muito claro
  const regOk = !!topoR && topoR.s >= LIM_REG * exigeR && topoR.cob >= COB_REG;

  // 2) base interna de regras gerais
  const rg = ranquear(m.ger, c, it => {
    if (!c.base) return 1;
    const base = FICHAS_GERAIS[m.ger.itens.indexOf(it)].base;
    return base === c.base ? 1.5 : 0.6;
  });
  const topoG = rg[0];
  const gerOk = !!topoG && topoG.s >= LIM_GER && topoG.cob >= COB_GER;
  ultimoDebug = {
    reg: rr.slice(0, 5).map(r => ({ id: m.reg.itens[r.idx].id, s: +r.s.toFixed(2), cob: +r.cob.toFixed(2) })),
    ger: rg.slice(0, 12).map(r => ({ id: m.ger.itens[r.idx].id, s: +r.s.toFixed(2), cob: +r.cob.toFixed(2) })),
    corrigidas: c.corrigidas, pesos: [...c.pesos],
  };

  const montarGeral = () => {
    const escolhidos = [topoG];
    const baseTopo = FICHAS_GERAIS[topoG.idx].base;
    for (const r of rg.slice(1)) {
      if (escolhidos.length >= 2) break;
      const outraBase = FICHAS_GERAIS[r.idx].base !== baseTopo;
      if (r.cob >= COB_GER && r.s >= topoG.s * (outraBase ? 0.7 : 0.85)) escolhidos.push(r);
    }
    const geral: FichaCitada[] = escolhidos.map(r => {
      const f = FICHAS_GERAIS[r.idx];
      return { id: f.id, tema: f.tema, base: f.base, baseRotulo: ROTULO_BASE[f.base], fonte: f.fonte, segs: segmentar(f.texto, termos, c.numeros, false) };
    });
    const bases = [...new Set(geral.map(g => g.baseRotulo))];
    return {
      geral,
      geralRotulo: bases.join(' e '),
      geralCurta: topoG.f ? segmentar(topoG.f.texto, termos, c.numeros, true) : null,
    };
  };

  if (c.fora) return vazio;
  // regulamento fraco diante de uma ficha muito melhor, ou pessoa pediu a regra geral e a ficha é do mesmo nível: só a base geral
  const regForte = regOk && c.base !== 'campo' && topoR.s >= 24 && topoR.cob >= 0.8; // o regulamento responde sem sombra de dúvida
  const soGeral = gerOk && (!regOk || (!regForte && ((c.pedeGeral && topoG.s >= 0.8 * topoR.s) || topoG.s >= 1.5 * topoR.s)));
  if (soGeral) return { ...vazio, modo: 'geral', ...montarGeral() };
  if (regOk) {
    // 1 a 3 citações: o melhor item e outros com pontuação próxima
    const escolhidos = [topoR];
    for (const r of rr.slice(1)) {
      if (escolhidos.length >= 3) break;
      if (r.s >= topoR.s * 0.62) escolhidos.push(r);
    }
    // composição: pergunta quantitativa/consequência e a frase campeã não traz o número/a punição → junta a definição e a regra
    const falta = (r: Ranqueado) => (c.qtd && !c.pun) ? !r.f?.fl.num : (c.pun && !r.f?.fl.pun);
    const traz = (r: Ranqueado) => (c.qtd && !c.pun) ? !!r.f?.fl.num : !!r.f?.fl.pun;
    let comp: Ranqueado | undefined;
    if ((c.qtd || c.pun) && topoR.f && falta(topoR)) {
      comp = rr.slice(1, 8).find(r => r.f && traz(r) && r.cob >= Math.max(0.5, topoR.cob * 0.8) && r.s >= topoR.s * 0.55);
    }
    if (comp?.f) {
      const itC = m.reg.itens[comp.idx], itT = m.reg.itens[topoR.idx];
      const primeiro = (c.qtd && !c.pun) ? comp : topoR, segundo = primeiro === comp ? topoR : comp;
      const ip = m.reg.itens[primeiro.idx], is = m.reg.itens[segundo.idx];
      const cur = [...segmentar(primeiro.f!.texto, termos, c.numeros, true), { t: ` (item ${ip.numero}). ` }, ...segmentar(segundo.f!.texto, termos, c.numeros, true), { t: ` (item ${is.numero}).` }];
      escolhidos.unshift(...[comp].filter(x => !escolhidos.includes(x)));
      void itC; void itT;
      return {
        ...vazio, modo: 'regulamento', confianca: 'alta', curta: cur, curtaItem: ip.id,
        citacoes: [primeiro, segundo, ...escolhidos.filter(x => x !== primeiro && x !== segundo)].slice(0, 3).map(r => citar(m.reg.itens[r.idx], termos, c.numeros)),
        ...(gerOk && c.pedeGeral ? { modo: 'misto' as const, ...montarGeral() } : {}),
      };
    }
    const base: RespostaMotor = {
      ...vazio, modo: 'regulamento', confianca: 'alta',
      curta: topoR.f ? segmentar(topoR.f.texto, termos, c.numeros, true) : null,
      curtaLista: subitens(m.reg, topoR, termos, c.numeros),
      curtaItem: m.reg.itens[topoR.idx].id,
      citacoes: escolhidos.map(r => citar(m.reg.itens[r.idx], termos, c.numeros)),
    };
    if (gerOk && (c.pedeGeral || (topoG.s >= LIM_MISTO && topoG.s >= 0.75 * topoR.s))) return { ...base, modo: 'misto', ...montarGeral() };
    return base;
  }
  return { ...vazio, citacoes: rr.slice(0, 2).map(r => citar(m.reg.itens[r.idx], termos, c.numeros)) };
}

/** Só para testes e depuração: pontuação e cobertura dos 5 melhores itens de cada base na última pergunta. */
export let ultimoChave: { id: string; s: number; cob: number }[] = [];
export let ultimoDebug: { reg: { id: string; s: number; cob: number }[]; ger: { id: string; s: number; cob: number }[]; corrigidas: [string, string][]; pesos?: [string, number][] } =
  { reg: [], ger: [], corrigidas: [] };
