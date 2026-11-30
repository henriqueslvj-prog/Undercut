import type { ImageSourcePropType } from 'react-native';

// Notícias da versão 1. Textos da Redação Undercut com base na pontuação oficial.
// Fotos da Alpine: material de imprensa, uso editorial (ver créditos).

export interface Figure {
  source: ImageSourcePropType;
  caption: string;
  credit: string;
}

export interface Article {
  id: string;
  kicker: string;
  title: string;
  minutes: number;
  ago: string;
  color: string;
  teamId?: string;
  hero?: { source: ImageSourcePropType; alt: string; credit: string };
  heroPlaceholder?: string;
  body: string[];
  figures: Figure[];
  numbers: [string, string][];
  license?: string;
}

const ALPINE_LICENSE = 'Uso editorial · material de imprensa da Alpine';

export const articles: Article[] = [
  {
    id: 'qat', kicker: 'MERCEDES · ANÁLISE', title: 'Antonelli vence no Catar e chega à final com 10 vitórias', minutes: 4, ago: 'há 42 min', color: '#0B4F47', teamId: 'mer',
    heroPlaceholder: 'FOTO LICENCIADA · PÓDIO EM LUSAIL',
    body: [
      'Campeão desde o GP da Cidade do México, Kimi Antonelli venceu também em Lusail e chega a Abu Dhabi com dez vitórias na temporada.',
      'Max Verstappen terminou em quarto e garantiu o vice-campeonato. A Mercedes já tem o título de construtores, e a Ferrari selou o segundo lugar entre as equipes.',
      'O que sobra para a final: a briga pelo terceiro lugar entre os pilotos e o empate entre McLaren e Red Bull na tabela de construtores.',
    ],
    figures: [], numbers: [['10', 'vitórias'], ['427', 'pontos'], ['1º', 'título']],
  },
  {
    id: 'alp', kicker: 'ALPINE · CONSTRUTORES', title: 'Alpine garante o 6º lugar e fecha 2026 em Abu Dhabi', minutes: 3, ago: 'há 40 min', color: '#9B2D66', teamId: 'alp',
    hero: { source: require('../../assets/photos/alp-gasly.jpg'), alt: 'Pierre Gasly pilota o Alpine A526 no GP do Catar', credit: 'Rudy Carezzevoli / Getty Images · cortesia Alpine' },
    body: [
      'Com 87 pontos, a Alpine chega à última etapa em sexto entre os construtores. A Haas, sétima, está 56 pontos atrás — mais do que uma equipe consegue somar numa corrida —, então o sexto lugar já está garantido.',
      'Pierre Gasly soma 52 pontos e Franco Colapinto, 35. Em Lusail, os dois correram com o A526, o primeiro carro da equipe com motor Mercedes.',
      'A Racing Bulls, quinta, tem 116. A diferença de 29 pontos só cairia com um resultado excepcional em Yas Marina.',
    ],
    figures: [{ source: require('../../assets/photos/alp-colapinto-1.jpg'), caption: 'Colapinto com o A526 no domingo em Lusail.', credit: 'Mark Thompson / Getty Images' }],
    numbers: [['87', 'pontos'], ['6º', 'garantido'], ['52', 'de Gasly']], license: ALPINE_LICENSE,
  },
  {
    id: 'gal', kicker: 'GALERIA · GP DO CATAR', title: 'A Alpine sob as luzes de Lusail', minutes: 1, ago: 'há 1 h', color: '#9B2D66', teamId: 'alp',
    hero: { source: require('../../assets/photos/alp-car-noite.jpg'), alt: 'Franco Colapinto em alta velocidade sob as luzes de Lusail', credit: 'Rudy Carezzevoli / Getty Images · cortesia Alpine' },
    body: ['O domingo da Alpine no Catar em imagens: o A526 de Franco Colapinto (43) e Pierre Gasly (10) na corrida noturna de Lusail.'],
    figures: [
      { source: require('../../assets/photos/alp-colapinto-3.jpg'), caption: 'Colapinto contorna uma das zebras de Lusail.', credit: 'Alex Bierens de Haan / LAT Images' },
      { source: require('../../assets/photos/alp-colapinto-4.jpg'), caption: 'O A526 entre as cores da pista iluminada.', credit: 'Clive Mason / Getty Images' },
      { source: require('../../assets/photos/alp-colapinto-2.jpg'), caption: 'Colapinto ao fim de uma longa reta.', credit: 'Rudy Carezzevoli / Getty Images' },
    ],
    numbers: [['4', 'fotos'], ['A526', 'carro'], ['43 · 10', 'números']], license: ALPINE_LICENSE,
  },
  {
    id: 'p3', kicker: 'CAMPEONATO · PILOTOS', title: 'Três britânicos, um terceiro lugar', minutes: 3, ago: 'há 3 h', color: '#8C0020',
    heroPlaceholder: 'FOTO LICENCIADA · RUSSELL, HAMILTON E NORRIS',
    body: [
      'George Russell chega a Yas Marina com 282 pontos, sete à frente de Lewis Hamilton e oito à frente de Lando Norris.',
      'Quem terminar em terceiro vai à cerimônia de premiação da FIA. Charles Leclerc, com 256, já não alcança Russell.',
    ],
    figures: [], numbers: [['282', 'Russell'], ['275', 'Hamilton'], ['274', 'Norris']],
  },
  {
    id: 'tie', kicker: 'CAMPEONATO · CONSTRUTORES', title: 'McLaren e Red Bull empatadas em 456 pontos', minutes: 3, ago: 'há 1 h', color: '#B85C00',
    heroPlaceholder: 'FOTO LICENCIADA · McLAREN E RED BULL',
    body: [
      'As duas equipes chegam à última etapa com 456 pontos. A Red Bull fica à frente no critério de desempate, por ter mais vitórias: quatro contra três.',
      'A McLaren conta com os dois carros pontuando com frequência; a Red Bull depende muito de Hadjar acompanhar Verstappen.',
    ],
    figures: [], numbers: [['456', 'McLaren'], ['456', 'Red Bull'], ['4×3', 'vitórias']],
  },
  {
    id: 'haas', kicker: 'CAMPEONATO · PELOTÃO', title: 'Haas e Audi decidem o 7º lugar por dois pontos', minutes: 2, ago: 'há 5 h', color: '#5E6266',
    heroPlaceholder: 'FOTO LICENCIADA · HAAS E AUDI',
    body: ['A Haas tem 31 pontos; a Audi, 29. No meio do pelotão, um único resultado nos pontos em Abu Dhabi pode inverter a ordem.'],
    figures: [], numbers: [['31', 'Haas'], ['29', 'Audi'], ['2', 'de diferença']],
  },
];

export const getArticle = (id: string) => articles.find((a) => a.id === id);

export const leadArticleId = 'qat';
export const feedArticleIds = ['alp', 'tie', 'gal', 'p3'];
