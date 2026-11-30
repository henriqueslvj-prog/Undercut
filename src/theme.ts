// Identidade visual do Undercut: preto/giz, vermelho F1 e as cores do grid.

export const colors = {
  ink: '#121212',
  black: '#000000',
  night: '#0B0B0A',
  card: '#FFFFFF',
  chalk: '#F2F1EC',
  paper: '#F6F5F0',
  line: '#EFEEE9',
  muted: '#8B8B85',
  mutedDark: '#A9A9A2',
  darkCard: '#1A1A18',
  darkLine: '#1F1F1D',
  f1Red: '#E10600',
};

/** Cores de menus/filtros: [fundo quando ativo, texto quando ativo]. */
export const palette = {
  red: ['#E10600', '#FFFFFF'],
  papaya: ['#FF8000', '#121212'],
  teal: ['#00D7B6', '#121212'],
  blue: ['#3671C6', '#FFFFFF'],
  pink: ['#FF87BC', '#121212'],
  green: ['#229971', '#FFFFFF'],
  navy: ['#1868DB', '#FFFFFF'],
  ink: ['#121212', '#FFFFFF'],
} as const;

export type PaletteKey = keyof typeof palette;

/** Faixa com as cores das 11 equipes (assinatura visual do app). */
export const gridStripe = [
  '#00D7B6', '#E8002D', '#3671C6', '#FF8000', '#6692FF', '#FF87BC',
  '#B6BABD', '#BB0A30', '#1868DB', '#229971', '#C9C9C2',
];

export const fonts = {
  display: 'Anton_400Regular',
  body: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  black: 'Inter_800ExtraBold',
  mono: 'JetBrainsMono_400Regular',
  monoBold: 'JetBrainsMono_600SemiBold',
};

/** Curva de animação parecida com a do iOS. */
export const iosEase = [0.32, 0.72, 0, 1] as const;
