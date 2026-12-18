// Times da temporada 2027 — FICTÍCIOS (provisórios, "Cariocão 2027").
// A tabela oficial de 2027 já tem as datas, mas os times ainda não foram sorteados.
// As duas categorias (A e B) usam estas mesmas 11 identidades, como em 2026.
// Escudos: os OFICIAIS de cada clube (src/assets/img/2027/escudos-oficiais), uso autorizado pelos clubes.
// Origem de cada arquivo: Wikimedia Commons / Wikipédia (lista em prototipo-escudos/escudos/fontes.md).

export const AVISO_FICTICIO_2027 = 'Os times ainda não foram sorteados: a tabela de jogos mostra a posição de cada um no sorteio (TIME 1 a TIME 11), com as datas oficiais de 2027.';

export type PadraoUniforme = 'liso' | 'listras' | 'faixas' | 'diagonal';
export interface Uniforme2027 { cores: string[]; padrao: PadraoUniforme; }

export interface Time2027 {
  id: string;
  nome: string;
  sigla: string;
  /** Cores principais (uniforme mandante). */
  cores: string[];
  /** Caminho do escudo oficial (SVG ou PNG) em assets. */
  escudo: string;
  ficticio: true;
  uniforme: { mandante: Uniforme2027; visitante: Uniforme2027 };
}

const E = 'assets/img/2027/escudos-oficiais/';

export const TIMES_2027: Time2027[] = [
  { id: 'america', nome: 'América', sigla: 'AME', cores: ['#c8102e', '#ffffff'], escudo: E + 'america.svg', ficticio: true,
    uniforme: { mandante: { cores: ['#c8102e', '#ffffff'], padrao: 'liso' }, visitante: { cores: ['#ffffff', '#c8102e'], padrao: 'liso' } } },
  { id: 'americano', nome: 'Americano', sigla: 'AMC', cores: ['#111111', '#ffffff'], escudo: E + 'americano.svg', ficticio: true,
    uniforme: { mandante: { cores: ['#111111', '#ffffff'], padrao: 'listras' }, visitante: { cores: ['#ffffff', '#111111'], padrao: 'liso' } } },
  { id: 'audax', nome: 'Audax', sigla: 'AUD', cores: ['#f47b20', '#1b2a5c'], escudo: E + 'audax.png', ficticio: true,
    uniforme: { mandante: { cores: ['#f47b20', '#1b2a5c'], padrao: 'listras' }, visitante: { cores: ['#1b2a5c', '#f47b20'], padrao: 'liso' } } },
  { id: 'bangu', nome: 'Bangu', sigla: 'BAN', cores: ['#d71920', '#ffffff'], escudo: E + 'bangu.svg', ficticio: true,
    uniforme: { mandante: { cores: ['#d71920', '#ffffff'], padrao: 'listras' }, visitante: { cores: ['#ffffff', '#d71920'], padrao: 'liso' } } },
  { id: 'boavista', nome: 'Boa Vista', sigla: 'BVS', cores: ['#0f6b3a', '#ffffff'], escudo: E + 'boavista.png', ficticio: true,
    uniforme: { mandante: { cores: ['#0f6b3a', '#ffffff'], padrao: 'liso' }, visitante: { cores: ['#ffffff', '#0f6b3a'], padrao: 'liso' } } },
  { id: 'friburguense', nome: 'Friburguense', sigla: 'FRI', cores: ['#c8102e', '#1f3f8f', '#ffffff'], escudo: E + 'friburguense.png', ficticio: true,
    uniforme: { mandante: { cores: ['#c8102e', '#1f3f8f', '#ffffff'], padrao: 'listras' }, visitante: { cores: ['#ffffff', '#c8102e', '#1f3f8f'], padrao: 'liso' } } },
  { id: 'madureira', nome: 'Madureira', sigla: 'MAD', cores: ['#7a1630', '#f2c14e', '#1f3f8f'], escudo: E + 'madureira.svg', ficticio: true,
    uniforme: { mandante: { cores: ['#7a1630', '#f2c14e', '#1f3f8f'], padrao: 'listras' }, visitante: { cores: ['#f2c14e', '#7a1630'], padrao: 'liso' } } },
  { id: 'niteroiense', nome: 'Niteroiense', sigla: 'NIT', cores: ['#1d4ed8', '#ffffff'], escudo: E + 'niteroiense.png', ficticio: true,
    uniforme: { mandante: { cores: ['#1d4ed8', '#ffffff'], padrao: 'listras' }, visitante: { cores: ['#ffffff', '#1d4ed8'], padrao: 'diagonal' } } },
  { id: 'novaiguacu', nome: 'Nova Iguaçu', sigla: 'NIG', cores: ['#f47b20', '#ffffff'], escudo: E + 'novaiguacu.png', ficticio: true,
    uniforme: { mandante: { cores: ['#f47b20', '#ffffff'], padrao: 'liso' }, visitante: { cores: ['#ffffff', '#f47b20'], padrao: 'liso' } } },
  { id: 'portuguesa', nome: 'Portuguesa', sigla: 'POR', cores: ['#c8102e', '#0f6b3a'], escudo: E + 'portuguesa.png', ficticio: true,
    uniforme: { mandante: { cores: ['#c8102e', '#0f6b3a'], padrao: 'faixas' }, visitante: { cores: ['#ffffff', '#c8102e', '#0f6b3a'], padrao: 'faixas' } } },
  { id: 'voltaredonda', nome: 'Volta Redonda', sigla: 'VRE', cores: ['#f5c400', '#111111'], escudo: E + 'voltaredonda.svg', ficticio: true,
    uniforme: { mandante: { cores: ['#f5c400', '#111111'], padrao: 'listras' }, visitante: { cores: ['#ffffff', '#111111'], padrao: 'liso' } } },
];

/** Procura por id, nome ou sigla (sem diferenciar maiúsculas/acentos). */
export function time2027(idOuNome: string): Time2027 | undefined {
  const k = normalizar(idOuNome);
  return TIMES_2027.find(t => t.id === k || normalizar(t.nome) === k || normalizar(t.sigla) === k)
    ?? TIMES_2027.find(t => normalizar(t.nome).replace(/\s+/g, '') === k.replace(/\s+/g, ''));
}

function normalizar(s: string): string {
  return (s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
}

/**
 * Arte oficial de uniformes 2027 (uma imagem por variante, 11 mascotes).
 * pos = centro [x, y] de cada time na imagem; caixa 260x310 (sem o nome escrito embaixo).
 */
export const UNIFORMES_2027 = {
  img: { mandante: 'assets/img/2027/uniformes-mandante-2027.webp', visitante: 'assets/img/2027/uniformes-visitante-2027.webp' },
  w: 1692, h: 930, caixa: [260, 310] as const,
  pos: {
    america: [322, 308], americano: [588, 308], audax: [850, 308], bangu: [1115, 308], boavista: [1387, 308],
    friburguense: [182, 668], madureira: [450, 668], niteroiense: [714, 668], novaiguacu: [977, 668], portuguesa: [1245, 668], voltaredonda: [1527, 668],
  } as Record<string, [number, number]>,
};

/** Estilo CSS (width/height/background) do recorte do time na arte de uniformes, com largura L px. */
export function recorteUniforme(id: string, variante: 'mandante' | 'visitante', largura: number): string {
  const u = UNIFORMES_2027, c = u.pos[id];
  if (!c) return '';
  const k = largura / u.caixa[0], H = Math.round(u.caixa[1] * k);
  return `width:${largura}px;height:${H}px;background:url('${u.img[variante]}') no-repeat;`
    + `background-size:${Math.round(u.w * k)}px ${Math.round(u.h * k)}px;`
    + `background-position:${-Math.round((c[0] - u.caixa[0] / 2) * k)}px ${-Math.round((c[1] - u.caixa[1] / 2) * k)}px`;
}
