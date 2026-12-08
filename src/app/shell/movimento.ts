// Movimento do site inteiro (vale para todas as páginas e para o que aparece depois: abas, filtros, calendário).
//  1. Entradas ao chegar na tela, em cascata e com variações: títulos se revelam da esquerda, blocos lado a
//     lado entram cada um do seu lado, linhas de tabela descem uma a uma, cartões sobem.
//  2. Números grandes (.num-display) contam do zero até o valor quando aparecem.
//  3. Onda de toque nos botões.
// Leve de propósito: entradas só com opacity/translate (sem blur, clip-path ou 3D), que rodam lisas no Edge,
// Chrome, Firefox e Safari, inclusive em celular fraco.
// Usa `translate`/`opacity` nas entradas (não `transform`), para não brigar com componentes que movem os
// próprios elementos (carrossel 3D, hover dos cartões).

const ALVOS = [
  'h1', '.secao-cab', 'h2',
  '.cartao', 'table', 'figure', '.bloco',
  'app-jogo-cartao', 'app-confronto-cartao',
].join(',');
/** lugares que já têm movimento próprio (ou que precisam ficar parados) */
const FORA = '.hero, .grade, .p3, .hero-patros, [data-sem-revelar], app-topo, app-tabbar, app-ao-vivo, .apa-load';
/** números que não podem ser animados (mudam sozinhos: relógio, contagem regressiva, placar ao vivo) */
const SEM_CONTAR = '[role="timer"], .contagem, [aria-live="polite"], [aria-live="assertive"], .ao-vivo, [data-sem-contar]';


let io: IntersectionObserver | null = null;
let mo: MutationObserver | null = null;
let agendado = 0;

export function ligarMovimento(raiz: HTMLElement): void {
  if (typeof IntersectionObserver === 'undefined' || io) return;
  io = new IntersectionObserver(entradas => {
    // o que já ficou para trás (acima da tela) aparece direto, sem esperar
    entradas.filter(e => !e.isIntersecting && e.boundingClientRect.bottom < 0).forEach(e => { revelar(e.target as HTMLElement, 0); io?.unobserve(e.target); });
    // cascata: de cima para baixo e da esquerda para a direita, 50 ms entre um e outro (no máximo ~0,3 s).
    // Usa o retângulo que o próprio observador já mediu (sem forçar layout de novo).
    const novas = entradas.filter(e => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
      .map(e => e.target as HTMLElement);
    novas.forEach((el, i) => { revelar(el, Math.min(i, 6) * 50); io?.unobserve(el); });
  }, { rootMargin: '0px 0px -40px 0px', threshold: 0 }); // threshold 0: bloco mais alto que a tela também entra

  const varrer = () => {
    agendado = 0;
    raiz.querySelectorAll<HTMLElement>(ALVOS).forEach(el => {
      if (el.classList.contains('rv') || el.classList.contains('sr-only') || el.closest(FORA)) return;
      if (el.parentElement?.closest('.rv')) return; // não anima dentro de algo que já anima
      el.classList.add('rv');
      el.dataset['rv'] = variante(el);
      io!.observe(el);
    });
  };
  mo = new MutationObserver(() => { if (!agendado) agendado = requestAnimationFrame(varrer); });
  mo.observe(raiz, { childList: true, subtree: true });
  varrer();
  ligarOnda(document.body);
  // rede de segurança: rolagem muito rápida pode pular o aviso do observador; o que já está na tela
  // (ou acima dela) aparece mesmo assim
  let conferindo = 0;
  const conferir = () => {
    conferindo = 0;
    const alt = innerHeight;
    raiz.querySelectorAll<HTMLElement>('.rv:not(.rv-in)').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < alt && (r.width || r.height)) { revelar(el, 0); io?.unobserve(el); }
    });
  };
  addEventListener('scroll', () => { if (!conferindo) conferindo = window.setTimeout(conferir, 250); }, { passive: true });
}

/** Qual entrada cada elemento ganha. */
function variante(el: HTMLElement): string {
  if (el.matches('h1, h2, .secao-cab')) return 'titulo';
  if (el.matches('table')) return 'tabela';
  // blocos lado a lado (grade de 2+ colunas): o da esquerda vem da esquerda, o da direita vem da direita
  const pai = el.parentElement;
  if (pai && getComputedStyle(pai).display.includes('grid') && pai.children.length > 1) {
    const r = el.getBoundingClientRect(), rp = pai.getBoundingClientRect();
    if (r.width < rp.width * .7) {
      const centro = r.left + r.width / 2 - rp.left;
      if (centro < rp.width * .4) return 'esq';
      if (centro > rp.width * .6) return 'dir';
      return 'zoom';
    }
  }
  return 'sobe';
}

function revelar(el: HTMLElement, atraso: number): void {
  el.style.setProperty('--rv-atraso', `${atraso}ms`);
  if (el.dataset['rv'] === 'tabela') {
    el.querySelectorAll<HTMLElement>('tbody tr').forEach((tr, i) => tr.style.setProperty('--rv-linha', `${Math.min(i, 14) * 45 + atraso}ms`));
  }
  el.classList.add('rv-in');
  contarNumeros(el, atraso);
}

/** Números grandes contam do zero até o valor (só números inteiros "puros", até 9999). */
function contarNumeros(el: HTMLElement, atraso: number): void {
  // conta também com movimento reduzido (pedido do usuário: o site precisa de movimento)
  const alvos = el.matches('.num-display') ? [el] : Array.from(el.querySelectorAll<HTMLElement>('.num-display'));
  alvos.forEach(n => {
    if (n.dataset['contou'] || n.closest(SEM_CONTAR)) return;
    const no = Array.from(n.childNodes).find(c => c.nodeType === Node.TEXT_NODE && /^\s*\d{1,4}\s*$/.test(c.nodeValue ?? ''));
    if (!no) return;
    const final = parseInt(no.nodeValue!, 10);
    n.dataset['contou'] = '1';
    if (final < 2) return;
    const dur = Math.min(900, 400 + final * 15);
    const ini = performance.now() + atraso;
    const passo = (t: number) => {
      // o Angular pode ter trocado o texto nesse meio tempo: aí para e deixa o dele
      if (!no.isConnected || (no.nodeValue ?? '').trim() !== '' && !/^\s*\d{1,4}\s*$/.test(no.nodeValue!)) return;
      const k = Math.min(1, Math.max(0, (t - ini) / dur));
      const v = Math.round(final * (1 - Math.pow(1 - k, 3)));
      no.nodeValue = String(v);
      if (k < 1) requestAnimationFrame(passo); else no.nodeValue = String(final);
    };
    no.nodeValue = '0';
    requestAnimationFrame(passo);
  });
}


/** Onda de toque nos botões (nasce no ponto do clique). */
let ondaLigada = false;
function ligarOnda(raiz: HTMLElement): void {
  if (ondaLigada) return;
  ondaLigada = true;
  raiz.addEventListener('pointerdown', ev => {
    const b = (ev.target as HTMLElement).closest<HTMLElement>('.btn, .abas button, [role="tab"], .lt-mais, .btn-onda');
    if (!b || b.closest('.p3')) return;
    const r = b.getBoundingClientRect();
    const s = document.createElement('span');
    s.className = 'mv-onda';
    const d = Math.max(r.width, r.height) * 2.2;
    s.style.cssText = `width:${d}px;height:${d}px;left:${ev.clientX - r.left - d / 2}px;top:${ev.clientY - r.top - d / 2}px`;
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
    b.style.overflow = 'hidden';
    b.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
    setTimeout(() => s.remove(), 900);
  }, { passive: true });
}
