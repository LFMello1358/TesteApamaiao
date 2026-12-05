// Logo "limpo": corta a margem vazia da imagem do patrocinador e descobre a cor do fundo dela,
// para o azulejo ter a mesma cor da logo (sem moldura branca sobrando nem logo estourando o card).
// Roda no navegador uma vez por imagem (cache); as imagens são do próprio site, então o canvas lê os pixels.

export interface LogoLimpo {
  /** imagem recortada (data URL) ou a original se não deu para processar */
  url: string;
  /** cor do fundo da logo, para pintar o azulejo */
  fundo: string;
  /** fundo escuro: azulejo pede texto/realce claro */
  escuro: boolean;
  /** largura / altura do conteúdo recortado (logo em pé < 1,2) */
  proporcao: number;
}

const cache = new Map<string, Promise<LogoLimpo>>();
const MAX = 640;

export function limparLogo(src: string): Promise<LogoLimpo> {
  let p = cache.get(src);
  if (!p) { p = processar(src); cache.set(src, p); }
  return p;
}

function processar(src: string): Promise<LogoLimpo> {
  const original: LogoLimpo = { url: src, fundo: '#ffffff', escuro: false, proporcao: 1.6 };
  return new Promise(resolve => {
    const img = new Image();
    img.decoding = 'async';
    img.onerror = () => resolve(original);
    img.onload = () => {
      try { resolve(recortar(img) ?? original); } catch { resolve(original); }
    };
    img.src = src;
  });
}

function recortar(img: HTMLImageElement): LogoLimpo | null {
  const k = Math.min(1, MAX / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * k));
  const h = Math.max(1, Math.round(img.naturalHeight * k));
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  if (!cx) return null;
  cx.drawImage(img, 0, 0, w, h);
  const px = cx.getImageData(0, 0, w, h).data;

  // cor da borda: mediana dos pixels do contorno (transparente conta como branco)
  const rs: number[] = [], gs: number[] = [], bs: number[] = [];
  const amostra = (x: number, y: number) => {
    const i = (y * w + x) * 4, a = px[i + 3] / 255;
    rs.push(px[i] * a + 255 * (1 - a)); gs.push(px[i + 1] * a + 255 * (1 - a)); bs.push(px[i + 2] * a + 255 * (1 - a));
  };
  for (let x = 0; x < w; x += 2) { amostra(x, 0); amostra(x, 1); amostra(x, h - 1); amostra(x, h - 2); }
  for (let y = 0; y < h; y += 2) { amostra(0, y); amostra(1, y); amostra(w - 1, y); amostra(w - 2, y); }
  const med = (v: number[]) => v.sort((a, b) => a - b)[v.length >> 1];
  const fr = med(rs), fg = med(gs), fb = med(bs);

  // caixa do conteúdo: linhas e colunas com pixels que fogem da cor da borda.
  // Ignora ruído (sombra, vinheta, caixa cinza clarinha): conta só diferença forte e exige um mínimo por linha/coluna.
  const col = new Uint32Array(w), lin = new Uint32Array(h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, a = px[i + 3] / 255;
      const r = px[i] * a + 255 * (1 - a), g = px[i + 1] * a + 255 * (1 - a), b = px[i + 2] * a + 255 * (1 - a);
      if (Math.abs(r - fr) + Math.abs(g - fg) + Math.abs(b - fb) > 100) { col[x]++; lin[y]++; }
    }
  }
  const minCol = Math.max(2, h * .006), minLin = Math.max(2, w * .006);
  let x0 = 0, x1 = w - 1, y0 = 0, y1 = h - 1;
  while (x0 < w && col[x0] < minCol) x0++;
  while (x1 > x0 && col[x1] < minCol) x1--;
  while (y0 < h && lin[y0] < minLin) y0++;
  while (y1 > y0 && lin[y1] < minLin) y1--;
  if (x0 >= x1 || y0 >= y1) return null;

  // respiro pequeno em volta do conteúdo
  const m = Math.round(Math.max(x1 - x0, y1 - y0) * .04) + 2;
  x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(w - 1, x1 + m); y1 = Math.min(h - 1, y1 + m);
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
  const out = document.createElement('canvas');
  out.width = cw; out.height = ch;
  const ox = out.getContext('2d');
  if (!ox) return null;
  ox.fillStyle = `rgb(${fr},${fg},${fb})`;
  ox.fillRect(0, 0, cw, ch);
  ox.drawImage(cv, x0, y0, cw, ch, 0, 0, cw, ch);

  const lum = (0.2126 * fr + 0.7152 * fg + 0.0722 * fb) / 255;
  return { url: out.toDataURL('image/png'), fundo: `rgb(${Math.round(fr)},${Math.round(fg)},${Math.round(fb)})`, escuro: lum < .5, proporcao: cw / ch };
}
