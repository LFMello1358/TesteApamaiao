import {
  AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, NgZone, OnDestroy, inject, input, viewChild, viewChildren,
} from '@angular/core';
import { Router } from '@angular/router';
import { Patrocinador, linkPatrocinador } from '../../shared/data/patrocinadores';
import { limparLogo } from '../../shared/logo-limpo';

/** Vagas do anel. Os 28 logos passam por elas (anel "virtual"): a vaga que está atrás troca de logo sem ninguém ver. */
const VAGAS = 12;
const PASSO = 360 / VAGAS;
const GRAU = Math.PI / 180;
const DESLIZE_MS = 1100;  // tempo de giro até o próximo logo
const PARADA_MS = 1900;   // tempo parado com o logo de frente (nítido, z = 0)

const mod = (n: number, m: number) => ((n % m) + m) % m;
const suave = (k: number) => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

/**
 * Vitrine 3D dos patrocinadores: anel de azulejos brancos com perspectiva (rotateY num cilindro).
 * O logo da frente fica em z = 0 e sem rotação quando para (nítido 1:1). Gira sozinho devagar (rAF),
 * arrasta com inércia e encaixe, setas e teclado; para com o ponteiro em cima, no foco, arrastando
 * e com a aba escondida. Com movimento reduzido não gira sozinho, mas continua navegável.
 */
@Component({
  selector: 'app-patros-3d',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p3" #palco tabindex="0" role="group" aria-roledescription="carrossel" aria-label="Patrocinadores"
         aria-describedby="p3-ajuda"
         (pointerenter)="sobre = true" (pointerleave)="sobre = false"
         (pointerdown)="agarrar($event)" (keydown)="tecla($event)"
         (focusin)="focado = true" (focusout)="focado = false">
      <span id="p3-ajuda" class="sr-only">Use as setas do teclado ou arraste. Enter abre a página dos patrocinadores.</span>
      <div class="p3-chao" aria-hidden="true"></div>
      <div class="p3-anel">
        @for (v of vagas; track v) {
          <a #card class="p3-card" tabindex="-1" draggable="false" (click)="clicar($event, v)">
            <img #logo alt="" width="220" height="124" draggable="false" decoding="async" />
          </a>
        }
      </div>
      <button type="button" class="p3-seta p3-ant" aria-label="Patrocinador anterior" (click)="passo(-1)" (pointerdown)="$event.stopPropagation()">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
      </button>
      <button type="button" class="p3-seta p3-prox" aria-label="Próximo patrocinador" (click)="passo(1)" (pointerdown)="$event.stopPropagation()">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
      </button>
    </div>
    <p class="p3-nome" aria-hidden="true"><b #nome></b><span #conta></span></p>
  `,
  styleUrl: './patros-3d.component.scss',
})
export class Patros3dComponent implements AfterViewInit, OnDestroy {
  readonly itens = input.required<Patrocinador[]>();
  readonly vagas = Array.from({ length: VAGAS }, (_, i) => i);

  private readonly palco = viewChild.required<ElementRef<HTMLElement>>('palco');
  private readonly cards = viewChildren<ElementRef<HTMLAnchorElement>>('card');
  private readonly logos = viewChildren<ElementRef<HTMLImageElement>>('logo');
  private readonly nome = viewChild.required<ElementRef<HTMLElement>>('nome');
  private readonly conta = viewChild.required<ElementRef<HTMLElement>>('conta');
  private readonly zona = inject(NgZone);
  private readonly router = inject(Router);

  sobre = false;
  focado = false;

  /** Posição no anel, em logos (float). Logo de frente = round(pos). */
  private pos = 0;
  private R = 0;
  private medido = false;
  private itemDaVaga: number[] = Array(VAGAS).fill(NaN);
  private frente = -1;

  // animação
  private raf = 0;
  private visivel = true;
  private glide: { de: number; ate: number; t0: number; dur: number } | null = null;
  private proximoGiro = 0;
  private arraste: { x: number; pos: number; ult: number; t: number; v: number; moveu: boolean; id: number } | null = null;
  private passoPx = 200;
  private reduzido = false;

  private ro?: ResizeObserver;
  private io?: IntersectionObserver;
  private mq?: MediaQueryList;
  private readonly aoMudarAba = () => this.agendar();
  private readonly aoMudarMq = () => { this.reduzido = false; }; // animação sempre ligada (pedido do usuário)

  ngAfterViewInit(): void {
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reduzido = false;
    this.itens().forEach(p => limparLogo(p.src)); // prepara todos de uma vez
    this.mq.addEventListener?.('change', this.aoMudarMq);
    this.zona.runOutsideAngular(() => {
      this.ro = new ResizeObserver(() => this.medir());
      this.ro.observe(this.palco().nativeElement);
      this.io = new IntersectionObserver(e => { this.visivel = e[0]?.isIntersecting ?? true; this.agendar(); });
      this.io.observe(this.palco().nativeElement);
      document.addEventListener('visibilitychange', this.aoMudarAba);
      this.medir();
      this.proximoGiro = performance.now() + PARADA_MS;
      this.agendar();
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    this.ro?.disconnect();
    this.io?.disconnect();
    this.mq?.removeEventListener?.('change', this.aoMudarMq);
    document.removeEventListener('visibilitychange', this.aoMudarAba);
    window.removeEventListener('pointermove', this.mover);
    window.removeEventListener('pointerup', this.soltar);
    window.removeEventListener('pointercancel', this.soltar);
  }

  /** Mede uma vez (e no resize): tamanho do azulejo, raio do cilindro e perspectiva. */
  private medir(): void {
    const el = this.palco().nativeElement;
    const w = el.clientWidth;
    if (!w) return;
    const W = w < 420 ? 176 : w < 480 ? 204 : 236;
    const H = Math.round(W * 0.66); // 3:2: cabe logo deitado e logo em pé
    const vao = W < 200 ? 14 : 20;
    this.R = (W + vao) / 2 / Math.tan(Math.PI / VAGAS);
    this.passoPx = W + vao;
    el.style.setProperty('--p3-w', W + 'px');
    el.style.setProperty('--p3-h', H + 'px');
    el.style.setProperty('--p3-persp', Math.round(this.R * 1.9) + 'px');
    this.medido = true;
    this.render();
  }

  private render(): void {
    if (!this.medido) return;
    const itens = this.itens();
    const N = itens.length;
    if (!N) return;
    const cards = this.cards();
    const logos = this.logos();
    const R = this.R.toFixed(1);
    for (let s = 0; s < VAGAS; s++) {
      // logo desta vaga: o índice j ≡ s (mod VAGAS) mais perto da posição atual
      const j = s + VAGAS * Math.round((this.pos - s) / VAGAS);
      const d = j - this.pos;
      const ang = d * PASSO;
      const c = Math.cos(ang * GRAU);
      const card = cards[s]?.nativeElement;
      if (!card) continue;
      // em d = 0 a transformação é a identidade: o logo da frente fica nítido
      card.style.transform = Math.abs(d) < 1e-4
        ? 'none'
        : `translate3d(0,0,-${R}px) rotateY(${ang.toFixed(3)}deg) translate3d(0,0,${R}px)`;
      card.style.opacity = c <= 0 ? '0' : (0.25 + 0.75 * Math.pow(c, 2.2)).toFixed(3);
      card.style.zIndex = String(Math.round(c * 100) + 100);
      card.style.pointerEvents = c > .5 ? 'auto' : 'none';
      const frente = Math.abs(d) < .5;
      card.classList.toggle('frente', frente);
      if (this.itemDaVaga[s] !== j) {
        this.itemDaVaga[s] = j;
        const p = itens[mod(j, N)];
        const img = logos[s].nativeElement;
        img.alt = p.alt;
        img.classList.remove('pronto');
        // logo recortado e azulejo na cor do fundo da própria logo
        limparLogo(p.src).then(l => {
          if (this.itemDaVaga[s] !== j) return;
          img.src = l.url;
          card.style.setProperty('--azulejo', l.fundo);
          card.classList.toggle('escuro', l.escuro);
          card.classList.toggle('em-pe', l.proporcao < 1.25);
          img.classList.add('pronto');
        });
      }
      // só o card da frente é link (abre em nova aba); os de trás só giram o carrossel
      const p = itens[mod(j, N)];
      if (frente) {
        const href = linkPatrocinador(p);
        if (card.getAttribute('href') !== href) card.setAttribute('href', href);
        card.setAttribute('target', '_blank');
        card.setAttribute('rel', 'noopener noreferrer');
        card.setAttribute('aria-label', 'Abrir ' + p.alt);
      } else if (card.hasAttribute('href')) {
        card.removeAttribute('href');
        card.removeAttribute('target');
        card.removeAttribute('rel');
        card.setAttribute('aria-label', p.alt);
      }
    }
    const f = mod(Math.round(this.pos), N);
    if (f !== this.frente) {
      this.frente = f;
      this.nome().nativeElement.textContent = itens[f].alt;
      this.conta().nativeElement.textContent = `${f + 1} / ${N}`;
    }
  }

  /* ---------------- laço de animação (rAF, fora do Angular) ---------------- */

  private agendar(): void {
    if (!this.raf && this.visivel && !document.hidden) this.raf = requestAnimationFrame(t => this.quadro(t));
  }

  private quadro(t: number): void {
    this.raf = 0;
    if (!this.visivel || document.hidden) return;
    const parado = this.sobre || this.focado || !!this.arraste;
    if (this.glide) {
      const k = Math.min(1, (t - this.glide.t0) / this.glide.dur);
      this.pos = this.glide.de + (this.glide.ate - this.glide.de) * suave(k);
      if (k >= 1) { this.pos = this.glide.ate; this.glide = null; this.proximoGiro = t + PARADA_MS; }
      this.render();
    } else if (parado || this.reduzido) {
      this.proximoGiro = t + PARADA_MS;
    } else if (t >= this.proximoGiro) {
      this.deslizarPara(Math.round(this.pos) + 1, DESLIZE_MS, t);
    }
    if (!this.arraste) this.agendar();
  }

  private deslizarPara(alvo: number, dur: number, t = performance.now()): void {
    if (this.reduzido || dur <= 0) {
      this.glide = null;
      this.pos = alvo;
      this.render();
      return;
    }
    this.glide = { de: this.pos, ate: alvo, t0: t, dur };
    this.agendar();
  }

  /* ---------------- interação ---------------- */

  passo(d: number): void {
    const base = this.glide ? this.glide.ate : Math.round(this.pos);
    this.deslizarPara(base + d, 650);
  }

  tecla(ev: KeyboardEvent): void {
    if (ev.target !== this.palco().nativeElement) return;
    if (ev.key === 'ArrowRight') { ev.preventDefault(); this.passo(1); }
    else if (ev.key === 'ArrowLeft') { ev.preventDefault(); this.passo(-1); }
    else if (ev.key === 'Enter') { ev.preventDefault(); this.router.navigateByUrl('/patrocinadores'); }
  }

  clicar(ev: MouseEvent, vaga: number): void {
    if (this.arrastou) { ev.preventDefault(); this.arrastou = false; return; } // fim de arrasto não abre link nem gira
    const j = this.itemDaVaga[vaga];
    if (Math.abs(j - this.pos) < .5) return; // frente: o link (href) abre o patrocinador em nova aba
    ev.preventDefault();
    this.deslizarPara(j, 650);
  }

  private arrastou = false;

  agarrar(ev: PointerEvent): void {
    if (ev.button !== 0) return;
    this.glide = null;
    this.arrastou = false;
    this.arraste = { x: ev.clientX, pos: this.pos, ult: ev.clientX, t: performance.now(), v: 0, moveu: false, id: ev.pointerId };
    this.zona.runOutsideAngular(() => {
      window.addEventListener('pointermove', this.mover, { passive: true });
      window.addEventListener('pointerup', this.soltar);
      window.addEventListener('pointercancel', this.soltar);
    });
  }

  private readonly mover = (ev: PointerEvent) => {
    const a = this.arraste;
    if (!a || ev.pointerId !== a.id) return;
    const dx = ev.clientX - a.x;
    if (!a.moveu && Math.abs(dx) > 6) { a.moveu = true; this.palco().nativeElement.classList.add('arrastando'); }
    if (!a.moveu) return;
    const agora = performance.now();
    const dt = Math.max(1, agora - a.t);
    a.v = 0.8 * ((ev.clientX - a.ult) / dt) + 0.2 * a.v; // px/ms, suavizado
    a.ult = ev.clientX;
    a.t = agora;
    this.pos = a.pos - dx / this.passoPx;
    this.render();
  };

  private readonly soltar = (ev: PointerEvent) => {
    const a = this.arraste;
    if (!a || ev.pointerId !== a.id) return;
    window.removeEventListener('pointermove', this.mover);
    window.removeEventListener('pointerup', this.soltar);
    window.removeEventListener('pointercancel', this.soltar);
    this.arraste = null;
    this.palco().nativeElement.classList.remove('arrastando');
    if (a.moveu) {
      this.arrastou = true;
      // inércia: projeta a velocidade (~300 ms) e encaixa no logo mais próximo
      const alvo = Math.round(this.pos - (a.v * 300) / this.passoPx);
      this.deslizarPara(alvo, Math.min(1200, 450 + Math.abs(alvo - this.pos) * 160));
    }
    this.agendar();
  };
}
