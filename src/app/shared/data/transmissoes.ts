// Transmissões ao vivo (playlist APAMAIÃO 2026 do canal olhonolance10oficial).
// Uma transmissão por noite com os jogos das duas categorias. Para um dia novo:
// copie uma linha, troque a data, o id do vídeo (o que vem depois de "watch?v=") e os jogos.
// O pop-up "Ao vivo" aparece no site entre `inicio` e `fim` desse dia.

export interface JogoTransmitido {
  categoria: 'A' | 'B';
  hora: string;
  mandante: string;
  visitante: string;
}

export interface Transmissao {
  data: string; // AAAA-MM-DD
  inicio: string; // HH:MM
  fim: string; // HH:MM
  videoId: string;
  titulo: string;
  jogos: JogoTransmitido[];
}


export const TRANSMISSOES: Transmissao[] = [];


/** Transmissão no ar agora (ou null). */
export function transmissaoAgora(agora = new Date()): Transmissao | null {
  const pad = (n: number) => String(n).padStart(2, '0');
  const hoje = `${agora.getFullYear()}-${pad(agora.getMonth() + 1)}-${pad(agora.getDate())}`;
  const hora = `${pad(agora.getHours())}:${pad(agora.getMinutes())}`;
  return TRANSMISSOES.find(t => t.data === hoje && hora >= t.inicio && hora <= t.fim) ?? null;
}
