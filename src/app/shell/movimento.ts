// Movimento do site inteiro: os blocos de cada página entram (sobem e aparecem) quando chegam na tela,
// em cascata. Vale para todas as páginas e para conteúdo que aparece depois (abas, filtros, calendário).
// Usa as propriedades `translate`/`opacity` (não `transform`), para não brigar com componentes que
// movem os próprios elementos (carrossel 3D, cartões com hover).

const ALVOS = [
  'h1', '.secao-cab', 'h2',
  '.cartao', 'table', 'figure', '.bloco',
  'app-jogo-cartao', 'app-confronto-cartao',
].join(',');
/** lugares que já têm movimento próprio (ou que precisam ficar parados) */
const FORA = '.hero, .grade, .p3, .hero-patros, [data-sem-revelar], app-topo, app-tabbar, app-ao-vivo';

let io: IntersectionObserver | null = null;
let mo: MutationObserver | null = null;
let agendado = 0;

export function ligarMovimento(raiz: HTMLElement): void {
  if (typeof IntersectionObserver === 'undefined' || io) return;
  io = new IntersectionObserver(entradas => {
    // o que já ficou para trás (acima da tela) aparece direto, sem esperar
    entradas.filter(e => !e.isIntersecting && e.boundingClientRect.bottom < 0).forEach(e => { e.target.classList.add('rv-in'); io?.unobserve(e.target); });
    const novas = entradas.filter(e => e.isIntersecting).map(e => e.target as HTMLElement);
    // cascata: na ordem de cima para baixo, 60 ms entre um e outro (no máximo ~0,5 s)
    novas.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
    novas.forEach((el, i) => {
      el.style.setProperty('--rv-atraso', `${Math.min(i, 8) * 60}ms`);
      el.classList.add('rv-in');
      io?.unobserve(el);
    });
  }, { rootMargin: '0px 0px -40px 0px', threshold: 0 }); // threshold 0: bloco mais alto que a tela também entra

  const varrer = () => {
    agendado = 0;
    raiz.querySelectorAll<HTMLElement>(ALVOS).forEach(el => {
      if (el.classList.contains('rv') || el.classList.contains('sr-only') || el.closest(FORA)) return;
      // não anima dentro de algo que já anima (evita movimento em dobro)
      if (el.parentElement?.closest('.rv')) return;
      el.classList.add('rv');
      io!.observe(el);
    });
  };
  mo = new MutationObserver(() => { if (!agendado) agendado = requestAnimationFrame(varrer); });
  mo.observe(raiz, { childList: true, subtree: true });
  varrer();
}
