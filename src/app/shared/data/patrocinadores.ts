// Patrocinadores oficiais (logos em src/assets/img). Fonte única para home, rodapé e /patrocinadores.
// preencher com os links oficiais
export interface Patrocinador { src: string; alt: string; instagram?: string; site?: string; google?: string; }

/** Destino do clique no logo: Instagram → site → Google (busca pelo nome em Rio de Janeiro). */
export function linkPatrocinador(p: Patrocinador): string {
    return p.instagram || p.site || p.google
        || 'https://www.google.com/search?q=' + encodeURIComponent(p.alt + ' Rio de Janeiro');
}

export const PATROCINADORES: Patrocinador[] = [
    { src: 'assets/img/AUAD.png', alt: 'AUAD' },
    { src: 'assets/img/Berton.jpg', alt: 'Berton' },
    { src: 'assets/img/BORELLI.png', alt: 'BORELLI' },
    { src: 'assets/img/CASA DE BOLOS.png', alt: 'BOLOS' },
    { src: 'assets/img/casa das fechaduras.png', alt: 'Casa das Fechaduras' },
    { src: 'assets/img/CEMOPE.jpg', alt: 'CEMOPE' },
    { src: 'assets/img/CUPULILLE.png', alt: 'CUPULILLE' },
    { src: 'assets/img/Farias.jpg', alt: 'Farias' },
    { src: 'assets/img/FisioMaster.jpg', alt: 'Fisio Master' },
    { src: 'assets/img/Grand Marché.png', alt: 'Grand Marché' },
    { src: 'assets/img/HMSC.jpg', alt: 'HMSC' },
    { src: 'assets/img/INSETISAN.png', alt: 'INSETISAN' },
    { src: 'assets/img/JOSEPH ARAUJO.png', alt: 'JOSEPH' },
    { src: 'assets/img/KLESS.png', alt: 'KLESS' },
    { src: 'assets/img/Matuck.jpg', alt: 'Matuck' },
    { src: 'assets/img/Minha Joia.jpeg', alt: 'Minha Joia' },
    { src: 'assets/img/Mourao.jpeg', alt: 'Mourão' },
    { src: 'assets/img/MPE ENGENHARIA.png', alt: 'MPE Engenharia' },
    { src: 'assets/img/nave amarela.png', alt: 'Nave Amarela' },
    { src: 'assets/img/Predial.jpg', alt: 'Predial' },
    { src: 'assets/img/Queen Jardim.png', alt: 'Queen Jardim' },
    { src: 'assets/img/RESGATE.png', alt: 'RESGATE' },
    { src: 'assets/img/RODRIGO LIMA.png', alt: 'RODRIGO' },
    { src: 'assets/img/RodrigoPinheiro.jpg', alt: 'Rodrigo Pinheiro' },
    { src: 'assets/img/santie.jpg', alt: 'Santiê' },
    { src: 'assets/img/SMS MOVEIS.png', alt: 'SMS' },
    { src: 'assets/img/Vestwin.jpg', alt: 'Vestwin' },
    { src: 'assets/img/XAPER.png', alt: 'Xaper' },
];
