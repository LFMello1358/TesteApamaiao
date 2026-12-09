import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { time2027 } from '../../shared/data/2027/times-2027';
import { JogoCartao, Serie, dadosCategoria, hojeIso, rotaCategoria, rotaTime, slugTime } from './categoria.dados';
import {
  EventoJogo, HORARIO_PREVISTO, baixarArquivo, copiarTexto, ddmm, diaSemana, gerarIcs, horaCurta, linkGoogle, textoLista,
} from './agenda-exportar';

/** Jogo no calendário (1ª fase ou perna do mata-mata). */
interface ItemCal {
  ev: EventoJogo;
  jogo: JogoCartao;
  turno: number | null;
  /** Grupo para a lista ("1º turno", "Mata-mata"). */
  grupo: string;
}
interface ItemTime extends ItemCal { adv: string; casa: boolean; rodada: string; }
interface Dia {
  iso: string;
  n: number;
  noMes: boolean;
  jogos: ItemCal[];
  /** Com time escolhido: só os jogos dele. */
  meus: ItemCal[];
  bloqueio: string | null;
  hoje: boolean;
  fds: boolean;
}

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const DIAS_LONGOS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const CABECALHO = [
  { curto: 'Seg', longo: 'Segunda' }, { curto: 'Ter', longo: 'Terça' }, { curto: 'Qua', longo: 'Quarta' }, { curto: 'Qui', longo: 'Quinta' },
  { curto: 'Sex', longo: 'Sexta' }, { curto: 'Sáb', longo: 'Sábado' }, { curto: 'Dom', longo: 'Domingo' },
];
const p2 = (n: number) => String(n).padStart(2, '0');
const isoDe = (a: number, m: number, d: number) => `${a}-${p2(m + 1)}-${p2(d)}`;
const chaveMes = (iso: string) => iso.slice(0, 7);

/**
 * Calendário mensal dos jogos da categoria + "Meu time" (lista, copiar, .ics e Google Agenda).
 *   <app-calendario-jogos [serie]="serie" />
 * Escolha do time: ?time=slug na URL ou a última escolha (localStorage, por categoria).
 */
@Component({
  selector: 'app-calendario-jogos',
  imports: [RouterLink],
  templateUrl: './calendario-jogos.component.html',
  styleUrl: './calendario-jogos.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarioJogosComponent implements OnInit {
  private readonly rota = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly serie = input.required<Serie>();
  readonly d = computed(() => dadosCategoria(this.serie()));
  readonly hoje = hojeIso();
  readonly cabecalho = CABECALHO;
  readonly previsto = horaCurta(HORARIO_PREVISTO);
  readonly horaCurta = horaCurta;
  readonly ddmm = ddmm;
  readonly diaSemana = diaSemana;

  // ---------------------------------------------------------------- jogos
  readonly itens = computed<ItemCal[]>(() => {
    const d = this.d(), s = this.serie().toLowerCase();
    const fase1 = d.jogos.map((j, i): ItemCal => ({
      jogo: j, turno: j.turno ?? null, grupo: `${j.turno}º turno`,
      ev: {
        id: `2027-cat-${s}-jogo-${i + 1}`, data: j.data, horario: j.horario || HORARIO_PREVISTO, previsto: !j.horario,
        mandante: j.mandante, visitante: j.visitante, fase: `${j.turno}º turno · jogo ${i + 1}`,
      },
    }));
    const mata = d.jogosMataMata.filter(j => !!j.data).map((j): ItemCal => ({
      jogo: j, turno: null, grupo: 'Mata-mata',
      ev: {
        id: `2027-cat-${s}-${slugTime(j.rotulo ?? '')}`, data: j.data, horario: j.horario || HORARIO_PREVISTO, previsto: !j.horario,
        mandante: j.mandante, visitante: j.visitante, fase: j.rotulo ?? 'Mata-mata',
      },
    }));
    return [...fase1, ...mata].sort((a, b) => a.ev.data.localeCompare(b.ev.data) || a.ev.horario.localeCompare(b.ev.horario));
  });
  private readonly porDia = computed(() => {
    const m = new Map<string, ItemCal[]>();
    for (const it of this.itens()) m.set(it.ev.data, [...(m.get(it.ev.data) ?? []), it]);
    return m;
  });
  private readonly bloqueios = computed(() => new Map(this.d().bloqueios.map(b => [b.data, b.rotulo])));

  // ---------------------------------------------------------------- meu time
  private readonly chaveLocal = computed(() => `apamaiao-2027-meu-time-${this.serie().toLowerCase()}`);
  readonly timeSlug = signal('');
  readonly time = computed(() => this.d().times.find(t => t.slug === this.timeSlug()) ?? null);
  readonly itensTime = computed<ItemTime[]>(() => {
    const t = this.time();
    if (!t) return [];
    const cont = new Map<number, number>();
    return this.itens().filter(i => i.ev.mandante === t.nome || i.ev.visitante === t.nome).map(i => {
      const casa = i.ev.mandante === t.nome;
      let rodada = i.ev.fase;
      if (i.turno) { const k = (cont.get(i.turno) ?? 0) + 1; cont.set(i.turno, k); rodada = `${i.turno}º turno · ${k}ª rodada`; }
      return { ...i, adv: casa ? i.ev.visitante : i.ev.mandante, casa, rodada };
    });
  });
  /** Jogos do recorte atual (time escolhido ou todos). */
  readonly alvo = computed<ItemCal[]>(() => this.time() ? this.itensTime() : this.itens());
  readonly proximoTime = computed(() => this.itensTime().find(i => i.ev.data >= this.hoje) ?? null);
  /** true também quando o mata-mata ainda está oculto (faltam mais de 8 rodadas): assim a nota sobre ele não aparece. */
  readonly mataDefinido = computed(() => !this.d().mataVisivel || this.d().quartas.some(c => !!c.timeA));

  // ---------------------------------------------------------------- meses
  readonly meses = computed(() => {
    const it = this.itens();
    if (!it.length) return [] as { ano: number; mes: number; chave: string; rotulo: string }[];
    const [a0, m0] = it[0].ev.data.split('-').map(Number);
    const [a1, m1] = it[it.length - 1].ev.data.split('-').map(Number);
    const out = [];
    for (let a = a0, m = m0 - 1; a < a1 || (a === a1 && m <= m1 - 1); m === 11 ? (a++, m = 0) : m++) {
      out.push({ ano: a, mes: m, chave: `${a}-${p2(m + 1)}`, rotulo: `${MESES[m]} ${a}` });
    }
    return out;
  });
  readonly mesIdx = signal(0);
  readonly direcao = signal<'prox' | 'ant'>('prox');
  readonly mes = computed(() => this.meses()[this.mesIdx()] ?? null);
  readonly diaSel = signal<string | null>(null);

  readonly semanas = computed<Dia[][]>(() => {
    const m = this.mes();
    if (!m) return [];
    const porDia = this.porDia(), bloq = this.bloqueios(), t = this.time();
    const primeiro = new Date(m.ano, m.mes, 1);
    const desloc = (primeiro.getDay() + 6) % 7; // segunda = 0
    const ultimo = new Date(m.ano, m.mes + 1, 0).getDate();
    const total = Math.ceil((desloc + ultimo) / 7) * 7;
    const semanas: Dia[][] = [];
    for (let k = 0; k < total; k++) {
      const dt = new Date(m.ano, m.mes, k - desloc + 1);
      const iso = isoDe(dt.getFullYear(), dt.getMonth(), dt.getDate());
      const jogos = porDia.get(iso) ?? [];
      const dia: Dia = {
        iso, n: dt.getDate(), noMes: dt.getMonth() === m.mes, jogos,
        meus: t ? jogos.filter(j => j.ev.mandante === t.nome || j.ev.visitante === t.nome) : jogos,
        bloqueio: bloq.get(iso) ?? null, hoje: iso === this.hoje, fds: k % 7 >= 5,
      };
      if (k % 7 === 0) semanas.push([]);
      semanas[semanas.length - 1].push(dia);
    }
    return semanas;
  });
  readonly jogosNoMes = computed(() => this.semanas().flat().filter(d => d.noMes).reduce((n, d) => n + d.meus.length, 0));

  readonly diaAtivo = computed<Dia | null>(() => {
    const sel = this.diaSel();
    const dias = this.semanas().flat().filter(d => d.noMes);
    return dias.find(d => d.iso === sel) ?? null;
  });

  // ---------------------------------------------------------------- ações
  readonly feedback = signal('');
  private feedbackTimer: ReturnType<typeof setTimeout> | undefined;
  readonly verTodos = signal(false);

  private readonly destroy = inject(DestroyRef);

  ngOnInit(): void {
    const destroy = this.destroy;
    this.rota.queryParamMap.pipe(takeUntilDestroyed(destroy)).subscribe(q => {
      const s = q.get('time');
      const valido = s && this.d().times.some(t => t.slug === s) ? s : '';
      if (valido && valido !== this.timeSlug()) { this.timeSlug.set(valido); this.guardar(valido); this.irParaProximo(); }
    });
    if (!this.timeSlug()) {
      let salvo = '';
      try { salvo = localStorage.getItem(this.chaveLocal()) ?? ''; } catch { /* sem storage */ }
      if (salvo && this.d().times.some(t => t.slug === salvo)) this.timeSlug.set(salvo);
    }
    this.irParaProximo();
    destroy.onDestroy(() => clearTimeout(this.feedbackTimer));
  }

  escolherTime(slug: string): void {
    const novo = this.timeSlug() === slug ? '' : slug;
    this.timeSlug.set(novo);
    this.guardar(novo);
    this.verTodos.set(false);
    this.router.navigate([], { relativeTo: this.rota, queryParams: { aba: 'jogos', jogos: 'rodadas', time: novo || null }, queryParamsHandling: 'merge', replaceUrl: true });
    this.irParaProximo();
  }

  private guardar(slug: string): void {
    try { if (slug) localStorage.setItem(this.chaveLocal(), slug); else localStorage.removeItem(this.chaveLocal()); } catch { /* sem storage */ }
  }

  /** Abre no mês do próximo jogo (do time escolhido ou da categoria) e seleciona o dia. */
  private irParaProximo(): void {
    const lista = this.time() ? this.itensTime() : this.itens();
    const alvo = lista.find(i => i.ev.data >= this.hoje) ?? lista[lista.length - 1];
    if (!alvo) return;
    const i = this.meses().findIndex(m => m.chave === chaveMes(alvo.ev.data));
    if (i >= 0) this.mesIdx.set(i);
    this.diaSel.set(alvo.ev.data);
  }

  mudarMes(passo: number): void {
    const n = this.mesIdx() + passo;
    if (n < 0 || n >= this.meses().length) return;
    this.direcao.set(passo > 0 ? 'prox' : 'ant');
    this.mesIdx.set(n);
    // seleciona o primeiro dia com jogo (do recorte) no mês novo
    const dias = this.semanas().flat().filter(d => d.noMes);
    this.diaSel.set((dias.find(d => d.meus.length) ?? dias.find(d => d.jogos.length || d.bloqueio))?.iso ?? null);
  }

  irParaData(iso: string): void {
    const i = this.meses().findIndex(m => m.chave === chaveMes(iso));
    if (i < 0) return;
    this.direcao.set(i >= this.mesIdx() ? 'prox' : 'ant');
    this.mesIdx.set(i);
    this.diaSel.set(iso);
  }

  selecionar(dia: Dia): void { this.diaSel.set(this.diaSel() === dia.iso ? null : dia.iso); }

  // ---------------------------------------------------------------- textos
  escudo(nome: string): string { return this.d().info[nome]?.escudo ?? ''; }
  sigla(nome: string): string {
    const t = time2027(nome);
    if (t) return t.sigla;
    const pos = nome.match(/^(\d+º)/);
    if (pos) return pos[1];
    return nome.startsWith('Perdedor') ? 'Perd.' : nome.startsWith('Vencedor') ? 'Venc.' : '?';
  }
  linkTime(nome: string): string[] | null { return this.d().info[nome] ? rotaTime(this.serie(), nome) : null; }

  rotuloDia(dia: Dia): string {
    const [a, m, d] = dia.iso.split('-').map(Number);
    const base = `${DIAS_LONGOS[new Date(a, m - 1, d).getDay()]}, ${d} de ${MESES[m - 1]}`;
    const partes: string[] = [];
    if (dia.meus.length) partes.push(dia.meus.map(j => `${j.ev.mandante} × ${j.ev.visitante}, ${horaCurta(j.ev.horario)}`).join('; '));
    else if (dia.jogos.length) partes.push(`${dia.jogos.length === 1 ? 'um jogo' : dia.jogos.length + ' jogos'} de outros times`);
    if (dia.bloqueio) partes.push(`sem jogo: ${dia.bloqueio.toLowerCase()}`);
    if (dia.hoje) partes.push('hoje');
    return partes.length ? `${base}: ${partes.join('. ')}` : base;
  }
  tituloDia(iso: string): string {
    const [a, m, d] = iso.split('-').map(Number);
    return `${DIAS_LONGOS[new Date(a, m - 1, d).getDay()]}, ${d} de ${MESES[m - 1]}`;
  }

  private tituloRecorte(): string {
    const t = this.time();
    return `APAMAIÃO 2027 · Categoria ${this.serie()} · ${t ? t.nome : 'todos os jogos'}`;
  }
  private linkSite(): string {
    const t = this.time();
    const q = `?aba=jogos${t ? '&time=' + t.slug : ''}`;
    return `${location.origin}${rotaCategoria(this.serie())}${q}`;
  }
  private resumo = (e: EventoJogo) => `APAMAIÃO Cat. ${this.serie()}: ${e.mandante} × ${e.visitante}`;
  private descricao = (e: EventoJogo) => [
    `${e.fase} · Categoria ${this.serie()}`,
    e.previsto ? `Horário previsto (${this.previsto}); confirme na tabela oficial.` : '',
    this.d().aviso ? `Atenção: ${this.d().aviso}` : '',
    `Tabela: ${this.linkSite()}`,
  ].filter(Boolean).join('\n');

  google(i: ItemCal): string { return linkGoogle(i.ev, this.resumo(i.ev), this.descricao(i.ev)); }

  async copiar(): Promise<void> {
    const texto = textoLista({
      titulo: this.tituloRecorte(), eventos: this.alvo().map(i => i.ev), aviso: this.d().aviso, link: this.linkSite(),
      grupo: e => this.alvo().find(i => i.ev === e)?.grupo ?? '',
    });
    const ok = await copiarTexto(texto);
    this.avisar(ok ? 'Copiado! Cole no WhatsApp ou onde quiser.' : 'Não deu para copiar automaticamente. Selecione a lista e copie.');
  }

  baixarIcs(itens: ItemCal[] = this.alvo(), sufixo?: string): void {
    const t = this.time();
    const nome = `apamaiao-2027-cat-${this.serie().toLowerCase()}-${sufixo ?? (t ? t.slug : 'todos')}.ics`;
    const ics = gerarIcs({
      nome: `APAMAIÃO 2027 · Cat. ${this.serie()}${t && !sufixo ? ' · ' + t.nome : ''}`,
      eventos: itens.map(i => i.ev), resumo: this.resumo, descricao: this.descricao,
    });
    baixarArquivo(nome, ics, 'text/calendar;charset=utf-8');
    this.avisar(itens.length === 1 ? 'Arquivo do jogo baixado. Abra para salvar na agenda.' : `Arquivo com ${itens.length} jogos baixado. Abra para salvar na agenda.`);
  }
  baixarUm(i: ItemCal): void { this.baixarIcs([i], `${i.ev.data}-${slugTime(i.ev.mandante)}-x-${slugTime(i.ev.visitante)}`); }

  private avisar(msg: string): void {
    clearTimeout(this.feedbackTimer);
    this.feedback.set(msg);
    this.feedbackTimer = setTimeout(() => this.feedback.set(''), 4000);
  }
}
