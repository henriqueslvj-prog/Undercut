import type { ImageSourcePropType } from 'react-native';

// Pontuação após o GP do Catar 2026. Logos: arquivos enviados pelo dono do projeto
// (confirmar direito de uso com as equipes antes de publicar).

export type TeamTag = 'top' | 'mid' | 'new';

export interface Driver {
  first: string;
  last: string;
  position: number;
  points: number;
}

export interface Team {
  id: string;
  name: string;
  code: string;
  points: number;
  color: string;
  ink: string;
  base: string;
  engine: string;
  tag: TeamTag;
  drivers: [Driver, Driver];
  story: string;
  latestNews: string;
  newsArticleId?: string;
  facts: [string, string][];
  logo?: ImageSourcePropType;
  carPhoto?: { source: ImageSourcePropType; credit: string };
  thumb?: ImageSourcePropType;
}

export const teams: Team[] = [
  {
    id: 'mer', name: 'Mercedes', code: 'MER', points: 709, color: '#00D7B6', ink: '#121212', base: 'Brackley', engine: 'Mercedes', tag: 'top',
    drivers: [{ first: 'Kimi', last: 'Antonelli', position: 1, points: 427 }, { first: 'George', last: 'Russell', position: 3, points: 282 }],
    story: 'Correu com Fangio nos anos 50 e voltou em 2010 comprando a Brawn. Dominou de 2014 a 2021 e, em 2026, voltou ao topo com Antonelli.',
    latestNews: 'Campeã de pilotos e construtores; Russell defende o P3',
    facts: [['1954', 'estreia'], ['9', 'títulos de construtores'], ['709', 'pontos em 2026'], ['1º', 'no mundial']],
    logo: require('../../assets/logos/mer.png'),
  },
  {
    id: 'fer', name: 'Ferrari', code: 'FER', points: 531, color: '#E8002D', ink: '#F6F5F0', base: 'Maranello', engine: 'Ferrari', tag: 'top',
    drivers: [{ first: 'Charles', last: 'Leclerc', position: 6, points: 256 }, { first: 'Lewis', last: 'Hamilton', position: 4, points: 275 }],
    story: 'A única equipe presente desde a primeira temporada, em 1950, e a maior campeã de construtores da história.',
    latestNews: 'Vice de construtores garantido no Catar',
    facts: [['1950', 'estreia'], ['2º', 'no mundial'], ['531', 'pontos em 2026'], ['75+', 'anos de F1']],
    logo: require('../../assets/logos/fer.png'),
  },
  {
    id: 'rbr', name: 'Red Bull', code: 'RBR', points: 456, color: '#3671C6', ink: '#F6F5F0', base: 'Milton Keynes', engine: 'Red Bull Ford', tag: 'top',
    drivers: [{ first: 'Max', last: 'Verstappen', position: 2, points: 316 }, { first: 'Isack', last: 'Hadjar', position: 8, points: 126 }],
    story: 'Estreou em 2005 e dominou com Vettel (2010–13) e Verstappen (2021–24). 2026 é o primeiro ano com motor próprio.',
    latestNews: 'Verstappen garante o vice; empate com a McLaren',
    facts: [['2005', 'estreia'], ['456', 'pontos em 2026'], ['3º', 'no desempate'], ['4', 'vitórias em 2026']],
    logo: require('../../assets/logos/rbr.png'),
  },
  {
    id: 'mcl', name: 'McLaren', code: 'MCL', points: 456, color: '#FF8000', ink: '#121212', base: 'Woking', engine: 'Mercedes', tag: 'top',
    drivers: [{ first: 'Lando', last: 'Norris', position: 5, points: 274 }, { first: 'Oscar', last: 'Piastri', position: 7, points: 182 }],
    story: 'Fundada por Bruce McLaren em 1963. Teve Fittipaldi, Senna, Prost, Häkkinen e Hamilton — e foi campeã em 2024 e 2025.',
    latestNews: 'P3 de construtores se decide em Yas Marina',
    facts: [['1963', 'fundação'], ['10', 'títulos de construtores'], ['13', 'títulos de pilotos'], ['456', 'pontos em 2026']],
    logo: require('../../assets/logos/mcl.png'),
  },
  {
    id: 'rb', name: 'Racing Bulls', code: 'RB', points: 116, color: '#6692FF', ink: '#121212', base: 'Faenza', engine: 'Red Bull Ford', tag: 'mid',
    drivers: [{ first: 'Liam', last: 'Lawson', position: 9, points: 91 }, { first: 'Arvid', last: 'Lindblad', position: 11, points: 38 }],
    story: 'A antiga Minardi, depois Toro Rosso e AlphaTauri: o berço de talentos da Red Bull.',
    latestNews: 'Lindblad fecha o ano de estreia com 38 pontos',
    facts: [['1985', 'estreia (Minardi)'], ['5º', 'no mundial'], ['116', 'pontos em 2026'], ['2', 'pilotos jovens']],
    logo: require('../../assets/logos/rb.png'),
  },
  {
    id: 'alp', name: 'Alpine', code: 'ALP', points: 87, color: '#FF87BC', ink: '#121212', base: 'Enstone', engine: 'Mercedes', tag: 'mid',
    drivers: [{ first: 'Pierre', last: 'Gasly', position: 10, points: 52 }, { first: 'Franco', last: 'Colapinto', position: 12, points: 35 }],
    story: 'Enstone já foi Toleman, Benetton e Renault — e viu títulos de Schumacher e Alonso.',
    latestNews: 'Alpine garante o 6º lugar e fecha 2026 em Abu Dhabi',
    newsArticleId: 'alp',
    facts: [['1981', 'estreia (Toleman)'], ['6º', 'garantido'], ['87', 'pontos em 2026'], ['1ª', 'temporada com motor Mercedes']],
    logo: require('../../assets/logos/alp.png'),
    carPhoto: { source: require('../../assets/photos/alp-car-noite.jpg'), credit: 'Foto: Rudy Carezzevoli / Getty Images · cortesia Alpine' },
    thumb: require('../../assets/photos/alp-colapinto-2.jpg'),
  },
  {
    id: 'haa', name: 'Haas', code: 'HAA', points: 31, color: '#B6BABD', ink: '#121212', base: 'Kannapolis', engine: 'Ferrari', tag: 'mid',
    drivers: [{ first: 'Esteban', last: 'Ocon', position: 17, points: 7 }, { first: 'Oliver', last: 'Bearman', position: 13, points: 23 }],
    story: 'Equipe americana que estreou em 2016 e pontuou logo na primeira corrida.',
    latestNews: 'Dois pontos à frente da Audi na briga pelo 7º',
    facts: [['2016', 'estreia'], ['7º', 'no mundial'], ['31', 'pontos em 2026'], ['+2', 'sobre a Audi']],
    logo: require('../../assets/logos/haa.png'),
  },
  {
    id: 'aud', name: 'Audi', code: 'AUD', points: 29, color: '#BB0A30', ink: '#F6F5F0', base: 'Hinwil', engine: 'Audi', tag: 'new',
    drivers: [{ first: 'Nico', last: 'Hülkenberg', position: 15, points: 14 }, { first: 'Gabriel', last: 'Bortoleto', position: 14, points: 15 }],
    story: 'Estreia como equipe de fábrica em 2026, sobre a estrutura da antiga Sauber.',
    latestNews: 'Bortoleto e Hülkenberg miram o 7º lugar',
    facts: [['2026', 'estreia'], ['8º', 'no mundial'], ['29', 'pontos'], ['−2', 'para a Haas']],
    logo: require('../../assets/logos/aud.png'),
  },
  {
    id: 'wil', name: 'Williams', code: 'WIL', points: 16, color: '#1868DB', ink: '#F6F5F0', base: 'Grove', engine: 'Mercedes', tag: 'mid',
    drivers: [{ first: 'Carlos', last: 'Sainz', position: 16, points: 11 }, { first: 'Alexander', last: 'Albon', position: 19, points: 5 }],
    story: 'Fundada em 1977 por Frank Williams e Patrick Head; nove títulos de construtores.',
    latestNews: 'Sainz lidera a equipe com 11 pontos',
    facts: [['1977', 'fundação'], ['9', 'títulos de construtores'], ['16', 'pontos em 2026'], ['9º', 'no mundial']],
    logo: require('../../assets/logos/wil.png'),
  },
  {
    id: 'amr', name: 'Aston Martin', code: 'AMR', points: 7, color: '#229971', ink: '#F6F5F0', base: 'Silverstone', engine: 'Honda', tag: 'mid',
    drivers: [{ first: 'Fernando', last: 'Alonso', position: 18, points: 7 }, { first: 'Lance', last: 'Stroll', position: 22, points: 0 }],
    story: 'De Jordan a Force India e Racing Point. Em 2026, começou a parceria com a Honda.',
    latestNews: 'Ano difícil na estreia da parceria com a Honda',
    facts: [['2021', 'como Aston Martin'], ['10º', 'no mundial'], ['7', 'pontos'], ['1ª', 'temporada Honda']],
    // logo: falta o arquivo da Aston Martin
  },
  {
    id: 'cad', name: 'Cadillac', code: 'CAD', points: 0, color: '#2B2B2B', ink: '#F6F5F0', base: 'EUA', engine: 'Ferrari', tag: 'new',
    drivers: [{ first: 'Valtteri', last: 'Bottas', position: 23, points: 0 }, { first: 'Sergio', last: 'Pérez', position: 24, points: 0 }],
    story: 'A 11ª equipe do grid estreou em 2026 com dois pilotos experientes.',
    latestNews: 'Primeira temporada termina em Abu Dhabi',
    facts: [['2026', 'estreia'], ['11ª', 'equipe do grid'], ['2', 'veteranos'], ['0', 'pontos']],
    logo: require('../../assets/logos/cad.png'),
  },
];

export const getTeam = (id: string) => teams.find((t) => t.id === id);

/** Classificação de pilotos após o GP do Catar 2026 (top 10). */
export const driverStandings = [
  { name: 'Kimi Antonelli', team: 'mer', points: 427 },
  { name: 'Max Verstappen', team: 'rbr', points: 316 },
  { name: 'George Russell', team: 'mer', points: 282 },
  { name: 'Lewis Hamilton', team: 'fer', points: 275 },
  { name: 'Lando Norris', team: 'mcl', points: 274 },
  { name: 'Charles Leclerc', team: 'fer', points: 256 },
  { name: 'Oscar Piastri', team: 'mcl', points: 182 },
  { name: 'Isack Hadjar', team: 'rbr', points: 126 },
  { name: 'Liam Lawson', team: 'rb', points: 91 },
  { name: 'Pierre Gasly', team: 'alp', points: 52 },
];
