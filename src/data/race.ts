// Próxima corrida: GP de Abu Dhabi 2026 (final da temporada).
// Horários em Brasília (UTC-3). Largada: domingo, 6/12, 17h locais = 13h UTC.

export const nextRace = {
  circuitId: 'ae-2009',
  name: 'Abu Dhabi GP',
  dates: '04–06 dez',
  startUtc: Date.UTC(2026, 11, 6, 13, 0, 0),
  weather: { temp: '28°', summary: 'Seco e quente', note: 'Previsão oficial 72h antes da corrida.' },
  sessions: [
    { day: 'SEX 04', name: 'Treino livre 1', time: '06:20' },
    { day: 'SEX 04', name: 'Treino livre 2', time: '09:50' },
    { day: 'SÁB 05', name: 'Treino livre 3', time: '07:20' },
    { day: 'SÁB 05', name: 'Classificação', time: '10:40' },
    { day: 'DOM 06', name: 'Corrida', time: '10:00', main: true },
  ],
  newsIds: ['p3', 'tie', 'haas'],
};
