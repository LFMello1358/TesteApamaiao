import { inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { dadosCategoria } from '../pages/categoria/categoria.dados';

export type Serie = 'A' | 'B';
export type SecaoCategoria = 'jogos' | 'tabela' | 'mata-mata' | 'artilharia' | 'times' | 'scout' | 'convocados';

/** Seções da categoria, na ordem da faixa e dos menus do topo. */
export const SECOES_CATEGORIA: { id: SecaoCategoria; rotulo: string; curto: string }[] = [
  { id: 'jogos', rotulo: 'Jogos', curto: 'Jogos' },
  { id: 'tabela', rotulo: 'Classificação', curto: 'Tabela' },
  { id: 'mata-mata', rotulo: 'Mata-mata', curto: 'Mata-mata' },
  { id: 'artilharia', rotulo: 'Artilharia/Muralhas', curto: 'Artilharia/Muralhas' },
  { id: 'times', rotulo: 'Equipes', curto: 'Equipes' },
  { id: 'scout', rotulo: 'Scout e estatísticas', curto: 'Scout' },
  { id: 'convocados', rotulo: 'Convocados 2027', curto: 'Convocados' },
];

/** Seções visíveis da categoria: o mata-mata só aparece a partir do 3º turno (ou com chave definida). */
export function secoesDaSerie(serie: Serie) {
  const d = dadosCategoria(serie);
  const mata = d.terceiroIniciado || !!d.quartas[0].timeA || !!d.final.vencedor;
  return SECOES_CATEGORIA.filter(s => s.id !== 'mata-mata' || mata);
}

/** Caminho + query de uma seção da categoria (para [routerLink] + [queryParams]). */
export function linkSecao(serie: Serie, secao: SecaoCategoria): { path: string; query: Record<string, string> | null } {
  const base = '/categoria-' + serie.toLowerCase();
  switch (secao) {
    case 'times': return { path: base, query: { aba: 'times' } };
    case 'tabela': case 'mata-mata': case 'artilharia': return { path: base, query: { aba: secao } };
    case 'scout': return { path: base + '/scout', query: null };
    case 'convocados': return { path: '/convocados-2027', query: { cat: serie } };
    default: return { path: base, query: null };
  }
}

/** Onde a pessoa está: categoria e seção (ou null fora das páginas de categoria). */
export function lerLocal(url: string): { serie: Serie | null; secao: SecaoCategoria | null } {
  const [caminho, busca = ''] = url.split('#')[0].split('?');
  const q = new URLSearchParams(busca);
  const m = caminho.match(/^\/categoria-([ab])(\/.*)?$/i);
  if (m) {
    const serie = m[1].toUpperCase() as Serie;
    const resto = m[2] ?? '';
    if (resto.startsWith('/scout')) return { serie, secao: 'scout' };
    if (resto.startsWith('/times')) return { serie, secao: 'times' };
    const aba = q.get('aba');
    if (aba === 'times' || aba === 'tabela' || aba === 'mata-mata' || aba === 'artilharia') return { serie, secao: aba };
    return { serie, secao: 'jogos' };
  }
  if (caminho.startsWith('/convocados-2027')) {
    // a página de convocados abre na B quando não há ?cat
    return { serie: q.get('cat') === 'A' ? 'A' : 'B', secao: 'convocados' };
  }
  return { serie: null, secao: null };
}

/** URL atual como signal (chame dentro de um contexto de injeção). */
export function urlAtual() {
  const router = inject(Router);
  return toSignal(
    router.events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd), map(e => e.urlAfterRedirects)),
    { initialValue: router.url },
  );
}

/** Título da aba do navegador para cada rota. */
export function tituloDaRota(url: string): string {
  const marca = 'APAMAIÃO';
  const caminho = url.split(/[?#]/)[0];
  const { serie, secao } = lerLocal(url);
  if (serie && secao) {
    const nome = SECOES_CATEGORIA.find(s => s.id === secao)!.rotulo;
    return secao === 'jogos' ? `Categoria ${serie} · ${marca}` : `${nome} · Categoria ${serie} · ${marca}`;
  }
  if (caminho.startsWith('/noticias')) return `Notícias · ${marca}`;
  if (caminho.startsWith('/comunicados')) return `Comunicados · ${marca}`;
  if (caminho.startsWith('/regulamento')) return `Regulamento · ${marca}`;
  if (caminho.startsWith('/patrocinadores')) return `Patrocinadores · ${marca}`;
  return `${marca} · Campeonato de Pais e Mestres do Abel`;
}
