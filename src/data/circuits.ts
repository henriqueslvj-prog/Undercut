// Gerado a partir de f1-circuits.com (dados) e do projeto f1-circuits de Tomislav Bacinger (traçados, licença MIT).
// Os traçados estão normalizados num quadro de 200 x 200.

export type Region = 'eur' | 'ame' | 'asia' | 'oce';

export interface Circuit {
  id: string;
  name: string;
  full: string;
  country: string;
  gp: string;
  len: string;
  turns: number;
  laps: number;
  first: number;
  region: Region;
  opened: number;
  alt: number;
  d: string;
  L: number;
  off: boolean;
  type: string;
  elev: number | null;
  lap: [string, string];
  pole: [string, string];
  win: [string, number];
  facts: string[];
  hist: string;
  dist: string;
  src: string;
}

export const NEXT_CIRCUIT_ID = 'ae-2009';

export const circuits: Circuit[] = [
  {
    "id": "au-1953",
    "name": "Albert Park",
    "full": "Albert Park Circuit",
    "country": "Austrália",
    "gp": "GP da Austrália",
    "len": "5,278",
    "turns": 14,
    "laps": 58,
    "first": 1996,
    "region": "oce",
    "opened": 1953,
    "alt": 10,
    "d": "M84.5 142.9 L61.1 119.4 L60.8 117.8 L63.0 111.1 L62.0 105.0 L60.0 102.1 L43.8 86.0 L38.5 79.4 L33.3 71.8 L26.0 58.4 L26.6 56.6 L27.7 56.1 L38.2 54.0 L39.9 52.9 L40.5 49.9 L39.8 31.6 L41.4 29.5 L55.3 19.8 L69.9 14.1 L77.5 10.0 L79.4 10.5 L84.0 14.6 L86.5 15.5 L95.3 16.4 L100.5 18.6 L106.9 24.6 L109.5 30.5 L112.9 48.2 L112.7 51.9 L111.2 55.8 L105.8 64.1 L102.2 84.7 L103.6 96.2 L107.0 104.3 L113.4 112.7 L124.3 122.2 L128.7 124.0 L138.7 124.0 L141.7 125.1 L158.7 139.2 L162.0 143.1 L165.1 149.1 L174.0 181.1 L150.7 190.0 L147.8 189.3 L145.4 187.5 L134.5 169.1 L132.6 169.3 L124.7 177.5 L122.6 178.2 L119.0 177.5 L84.5 142.9Z",
    "L": 541,
    "off": false,
    "type": "Parque (semipermanente)",
    "elev": 8,
    "lap": [
      "1:19.813",
      "Charles Leclerc"
    ],
    "pole": [
      "1:15.096",
      "Lando Norris"
    ],
    "win": [
      "Michael Schumacher",
      4
    ],
    "facts": [
      "Damon Hill venceu a 1ª corrida, em 1996",
      "Webber foi 5º na estreia, de Minardi, em 2002",
      "Reformado em 2021–22"
    ],
    "hist": "Albert Park é um parque público desde o século 19 e recebe corridas informais desde 1928. Melbourne ganhou o GP da Austrália em 1993, estreou na F1 em 1996 e o circuito foi bastante reformulado em 2021–22.",
    "dist": "306,1",
    "src": "f1-circuits.com/circuits/albert-park-circuit"
  },
  {
    "id": "cn-2004",
    "name": "Xangai",
    "full": "Shanghai International Circuit",
    "country": "China",
    "gp": "GP da China",
    "len": "5,451",
    "turns": 16,
    "laps": 56,
    "first": 2004,
    "region": "asia",
    "opened": 2004,
    "alt": 14,
    "d": "M57.7 162.0 L44.2 165.4 L38.8 165.6 L31.9 162.5 L28.8 159.2 L27.0 155.0 L27.0 150.3 L27.9 146.5 L30.5 143.6 L33.8 142.1 L36.9 142.1 L40.2 144.1 L41.0 146.8 L39.2 154.0 L41.2 157.0 L43.6 157.9 L47.7 156.5 L49.4 153.4 L50.7 149.1 L50.5 144.2 L45.5 137.0 L22.2 110.5 L19.6 105.2 L10.0 76.2 L12.2 74.6 L14.8 75.0 L19.7 78.6 L27.8 88.2 L41.1 110.9 L45.4 115.6 L51.1 118.1 L57.5 118.7 L63.5 117.0 L66.5 115.2 L71.5 110.3 L79.2 95.0 L80.9 93.4 L86.0 90.8 L91.4 90.8 L95.6 93.0 L98.2 95.5 L104.3 107.3 L105.8 108.9 L107.6 109.4 L110.9 108.5 L117.1 100.5 L117.9 98.9 L117.4 96.0 L82.9 38.9 L80.0 38.8 L75.7 43.6 L72.5 45.0 L70.7 44.7 L68.9 43.1 L66.7 40.8 L65.0 37.1 L65.3 29.8 L68.0 25.1 L72.5 22.5 L80.3 21.8 L88.6 24.9 L94.8 32.0 L189.3 174.2 L189.9 177.3 L188.8 178.4 L187.1 178.2 L179.2 173.4 L153.9 140.0 L151.9 139.8 L57.7 162.0Z",
    "L": 801,
    "off": false,
    "type": "Permanente",
    "elev": 8,
    "lap": [
      "1:32.238",
      "Michael Schumacher"
    ],
    "pole": [
      "1:30.641",
      "Oscar Piastri"
    ],
    "win": [
      "Lewis Hamilton",
      6
    ],
    "facts": [
      "Barrichello venceu a 1ª corrida, em 2004",
      "Arquibancadas para 200 mil",
      "Projeto de Hermann Tilke"
    ],
    "hist": "Planejado em 1999 para trazer a F1 à China, o circuito de Tilke foi construído a partir de 2002. Estreou em 2004 e ficou conhecido por estratégias complexas e corridas com chuva.",
    "dist": "305,3",
    "src": "f1-circuits.com/circuits/shanghai-international-circuit"
  },
  {
    "id": "jp-1962",
    "name": "Suzuka",
    "full": "Suzuka International Racing Course",
    "country": "Japão",
    "gp": "GP do Japão",
    "len": "5,807",
    "turns": 18,
    "laps": 53,
    "first": 1987,
    "region": "asia",
    "opened": 1962,
    "alt": 60,
    "d": "M163.7 103.3 L189.0 134.0 L190.0 137.3 L189.8 140.0 L188.3 144.7 L185.6 147.3 L182.6 147.7 L179.5 146.0 L168.9 130.8 L161.8 130.1 L158.4 128.5 L156.9 126.0 L155.1 119.3 L153.2 116.0 L150.0 114.2 L141.5 113.4 L138.5 111.6 L136.8 108.3 L136.5 105.3 L139.4 95.0 L137.7 91.0 L133.9 88.7 L125.4 85.8 L119.2 86.3 L113.4 89.0 L110.9 91.1 L100.0 104.0 L85.5 105.3 L84.3 103.8 L82.3 95.3 L79.3 78.3 L79.6 74.1 L83.0 65.9 L81.8 64.3 L79.5 64.6 L72.1 76.6 L67.8 80.5 L63.7 82.1 L54.1 82.6 L41.5 78.5 L35.5 74.0 L30.7 67.5 L26.0 55.8 L24.0 53.3 L20.8 52.3 L14.7 53.0 L11.3 55.0 L10.4 56.5 L10.1 59.7 L12.2 63.6 L19.4 69.9 L30.0 77.1 L41.8 82.4 L86.3 97.9 L91.5 97.2 L99.9 93.1 L113.5 80.9 L118.5 77.3 L122.9 79.9 L129.8 75.7 L136.7 76.1 L141.0 77.9 L145.7 81.7 L163.7 103.3Z",
    "L": 535,
    "off": false,
    "type": "Permanente (em oito)",
    "elev": 40,
    "lap": [
      "1:30.965",
      "Kimi Antonelli"
    ],
    "pole": [
      "1:26.983",
      "Max Verstappen"
    ],
    "win": [
      "Michael Schumacher",
      6
    ],
    "facts": [
      "Traçado em formato de oito",
      "Curvas S e 130R",
      "Prost x Senna em 1989"
    ],
    "hist": "A Honda construiu Suzuka no início dos anos 1960 como pista de testes. Entrou no calendário da F1 em 1987 e recebe o GP do Japão todo ano desde 2009, exceto 2020 e 2021.",
    "dist": "307,8",
    "src": "f1-circuits.com/circuits/suzuka-international-racing-course"
  },
  {
    "id": "us-2022",
    "name": "Miami",
    "full": "Miami International Autodrome",
    "country": "EUA",
    "gp": "GP de Miami",
    "len": "5,412",
    "turns": 19,
    "laps": 57,
    "first": 2022,
    "region": "ame",
    "opened": 2022,
    "alt": 1,
    "d": "M98.8 84.3 L123.4 99.5 L123.8 100.7 L122.9 103.1 L116.1 108.7 L115.6 119.3 L114.3 122.0 L109.5 125.7 L100.6 128.4 L91.4 127.7 L86.6 125.6 L59.0 109.2 L53.2 109.0 L48.4 111.0 L43.9 114.3 L40.8 114.8 L38.1 114.6 L35.1 113.2 L29.8 108.2 L24.1 106.3 L17.4 107.9 L12.6 111.0 L10.7 113.9 L10.0 117.1 L10.7 121.5 L13.6 123.8 L22.2 123.2 L41.5 127.1 L74.0 125.9 L98.8 134.2 L106.3 135.4 L113.9 135.5 L121.9 134.2 L155.4 122.0 L172.0 113.7 L178.4 109.6 L179.7 107.9 L179.2 106.5 L173.1 102.1 L172.0 99.9 L172.4 94.7 L175.8 92.4 L184.1 92.4 L187.1 89.8 L190.0 84.7 L189.8 83.6 L187.2 82.1 L189.4 72.9 L188.2 70.9 L182.4 70.3 L33.8 64.5 L31.8 65.0 L31.4 66.5 L32.1 68.4 L37.9 73.1 L41.7 75.1 L47.6 75.7 L63.2 69.6 L68.6 69.2 L73.9 69.9 L78.9 72.0 L98.8 84.3Z",
    "L": 652,
    "off": false,
    "type": "Temporária",
    "elev": null,
    "lap": [
      "1:29.708",
      "Max Verstappen"
    ],
    "pole": [
      "1:26.204",
      "Max Verstappen"
    ],
    "win": [
      "Max Verstappen",
      2
    ],
    "facts": [
      "Em volta do Hard Rock Stadium",
      "Mais de 80 mil lugares",
      "1ª vitória de Norris, em 2024"
    ],
    "hist": "Com a ideia de uma pista no centro de Miami travada, a F1 fechou parceria com o Hard Rock Stadium em 2021. A pista temporária estreou em 2022, com vitória de Verstappen, e tem contrato até 2031.",
    "dist": "308,5",
    "src": "f1-circuits.com/circuits/miami-international-autodrome"
  },
  {
    "id": "ca-1978",
    "name": "Gilles Villeneuve",
    "full": "Circuit Gilles-Villeneuve",
    "country": "Canadá",
    "gp": "GP do Canadá",
    "len": "4,361",
    "turns": 14,
    "laps": 70,
    "first": 1978,
    "region": "ame",
    "opened": 1978,
    "alt": 13,
    "d": "M119.9 140.3 L124.7 163.8 L123.6 182.3 L128.4 184.9 L129.4 186.5 L128.8 188.7 L126.5 190.0 L118.7 188.4 L112.9 185.9 L100.2 175.3 L99.3 173.4 L100.3 169.3 L99.7 167.5 L92.6 158.8 L87.5 154.9 L85.0 150.6 L84.2 146.5 L84.3 132.0 L82.9 130.4 L78.1 130.7 L74.6 128.7 L72.7 124.8 L71.5 119.7 L70.6 101.4 L72.2 85.1 L76.5 69.1 L81.7 67.3 L84.3 63.0 L89.4 40.5 L90.1 27.3 L87.2 12.4 L87.8 10.2 L90.2 10.8 L91.3 20.1 L95.5 29.1 L105.1 54.0 L118.4 117.1 L117.7 118.5 L116.0 119.6 L115.8 121.2 L119.9 140.3Z",
    "L": 414,
    "off": false,
    "type": "Semipermanente (ilha)",
    "elev": 13,
    "lap": [
      "1:13.078",
      "Valtteri Bottas"
    ],
    "pole": [
      "1:10.240",
      "Sebastian Vettel"
    ],
    "win": [
      "Hamilton e Schumacher",
      7
    ],
    "facts": [
      "Numa ilha artificial no Rio São Lourenço",
      "Projeto de Roger Peart",
      "Rebatizado em 1982"
    ],
    "hist": "A pista fica numa ilha artificial de Montreal, criada para a Olimpíada de 1976. Recebe o GP do Canadá desde 1978 e ganhou o nome de Gilles Villeneuve em 1982.",
    "dist": "305,3",
    "src": "f1-circuits.com/circuits/circuit-gilles-villeneuve"
  },
  {
    "id": "mc-1929",
    "name": "Mônaco",
    "full": "Circuit de Monaco",
    "country": "Mônaco",
    "gp": "GP de Mônaco",
    "len": "3,337",
    "turns": 19,
    "laps": 78,
    "first": 1950,
    "region": "eur",
    "opened": 1929,
    "alt": 47,
    "d": "M121.0 45.2 L121.1 41.7 L123.2 37.8 L143.6 10.5 L145.3 10.0 L148.7 11.7 L149.7 13.5 L150.1 18.6 L155.5 27.7 L157.0 28.7 L159.0 27.5 L159.3 26.3 L153.1 18.9 L152.5 16.4 L153.2 14.6 L164.0 10.7 L166.6 10.5 L167.9 11.2 L168.4 13.3 L168.0 25.5 L164.1 46.2 L161.9 51.9 L158.1 58.4 L147.5 70.8 L138.5 76.2 L122.8 83.6 L115.9 86.0 L95.5 90.1 L94.2 94.0 L92.7 94.5 L90.6 94.9 L87.0 93.5 L48.6 98.9 L46.0 100.3 L41.5 110.5 L40.4 117.0 L40.4 124.1 L41.0 127.1 L45.9 131.4 L46.6 132.9 L50.4 153.7 L49.6 155.8 L46.7 157.5 L46.6 160.7 L49.8 169.3 L54.1 176.1 L57.5 179.5 L64.1 182.8 L65.6 186.0 L65.3 187.3 L64.0 188.0 L55.3 190.0 L51.4 189.7 L49.6 188.1 L48.7 183.4 L41.5 173.2 L34.2 148.7 L32.4 136.4 L31.6 120.6 L32.4 110.9 L35.1 100.9 L34.9 96.8 L36.7 95.2 L39.9 94.5 L56.8 92.3 L75.8 86.9 L86.3 85.6 L103.5 78.1 L122.6 74.2 L125.9 72.1 L128.9 69.1 L130.5 66.6 L131.1 61.1 L128.2 52.8 L122.0 47.3 L121.0 45.2Z",
    "L": 620,
    "off": false,
    "type": "Rua",
    "elev": 42,
    "lap": [
      "1:12.909",
      "Lewis Hamilton"
    ],
    "pole": [
      "1:09.954",
      "Lando Norris"
    ],
    "win": [
      "Ayrton Senna",
      6
    ],
    "facts": [
      "Sem zonas de ultrapassagem em 2026",
      "Cerca de 47 trocas de marcha por volta",
      "Primeira corrida em 1929"
    ],
    "hist": "A corrida nasceu em 1929 nas ruas de Monte Carlo, criada por Antony Noghès com apoio do príncipe Luís II. Entrou no Mundial em 1950 e, apesar de ajustes em 1963, 1972–73 e 1986, mantém quase o mesmo traçado.",
    "dist": "260,3",
    "src": "f1-circuits.com/circuits/circuit-de-monaco"
  },
  {
    "id": "es-1991",
    "name": "Barcelona-Catalunya",
    "full": "Circuit de Barcelona-Catalunya",
    "country": "Espanha",
    "gp": "GP de Barcelona-Catalunya",
    "len": "4,657",
    "turns": 14,
    "laps": 66,
    "first": 1991,
    "region": "eur",
    "opened": 1991,
    "alt": 165,
    "d": "M142.6 90.4 L86.3 179.5 L83.9 181.9 L79.6 182.5 L72.1 178.4 L68.0 178.0 L63.9 179.4 L52.9 187.6 L45.6 190.0 L37.7 189.0 L31.7 184.8 L28.9 181.1 L26.5 175.1 L26.0 167.4 L27.6 159.7 L30.4 152.9 L52.2 119.2 L56.8 117.5 L62.0 119.2 L65.3 122.2 L66.8 125.3 L67.6 131.2 L66.9 135.8 L63.9 141.8 L50.0 163.4 L49.9 167.7 L52.4 170.4 L56.6 170.7 L81.2 159.2 L89.1 151.8 L97.4 138.8 L98.7 135.5 L98.4 133.4 L97.3 131.5 L89.8 126.1 L87.5 123.2 L75.7 95.7 L75.2 90.8 L75.8 87.1 L77.9 83.6 L81.8 80.0 L148.4 46.1 L151.9 43.4 L152.7 40.7 L151.4 37.7 L148.6 35.4 L144.3 33.8 L140.1 33.4 L136.0 34.1 L131.0 36.7 L125.3 41.2 L120.4 42.3 L114.7 39.4 L112.8 35.8 L113.0 30.1 L115.7 26.5 L133.2 12.2 L136.9 10.5 L141.9 10.0 L146.0 11.2 L169.7 26.4 L172.9 30.8 L174.0 35.2 L173.6 40.9 L171.4 45.2 L142.6 90.4Z",
    "L": 720,
    "off": false,
    "type": "Permanente",
    "elev": 30,
    "lap": [
      "1:15.743",
      "Oscar Piastri"
    ],
    "pole": [
      "1:11.546",
      "Oscar Piastri"
    ],
    "win": [
      "Lewis Hamilton",
      7
    ],
    "facts": [
      "A cerca de 20 km de Barcelona",
      "Quatro zonas de reta em 2026",
      "Muito usado em testes"
    ],
    "hist": "Construído para a candidatura de Barcelona à Olimpíada de 1992, o circuito abriu em 1991. Foi modernizado várias vezes, principalmente no último setor, e hoje recebe o GP de Barcelona-Catalunha.",
    "dist": "307,4",
    "src": "f1-circuits.com/circuits/circuit-de-barcelona-catalunya"
  },
  {
    "id": "at-1969",
    "name": "Red Bull Ring",
    "full": "Red Bull Ring",
    "country": "Áustria",
    "gp": "GP da Áustria",
    "len": "4,318",
    "turns": 10,
    "laps": 71,
    "first": 1970,
    "region": "eur",
    "opened": 1969,
    "alt": 721,
    "d": "M130.0 144.7 L84.7 156.4 L58.8 118.7 L53.0 108.7 L40.8 82.5 L36.7 76.0 L30.5 68.4 L10.6 48.6 L10.1 45.9 L21.5 43.9 L37.4 43.7 L93.9 52.7 L120.8 53.9 L123.0 54.6 L124.8 57.8 L124.0 61.1 L119.2 67.5 L115.3 70.9 L111.0 73.3 L100.1 75.9 L71.2 71.8 L65.7 73.1 L61.5 76.6 L59.7 81.6 L60.6 88.6 L71.8 107.9 L76.6 111.8 L80.0 112.5 L83.3 112.2 L86.7 110.8 L95.3 101.5 L97.9 99.7 L101.0 97.9 L109.8 95.4 L172.8 94.0 L175.7 94.0 L180.8 96.7 L184.1 102.1 L189.7 120.8 L190.0 122.6 L189.0 124.8 L184.0 128.2 L176.0 131.9 L130.0 144.7Z",
    "L": 621,
    "off": false,
    "type": "Permanente",
    "elev": 65,
    "lap": [
      "1:07.924",
      "Oscar Piastri"
    ],
    "pole": [
      "1:02.939",
      "Valtteri Bottas"
    ],
    "win": [
      "Max Verstappen",
      5
    ],
    "facts": [
      "Nas montanhas da Estíria",
      "Curva 1 homenageia Niki Lauda",
      "Da Red Bull desde 2011"
    ],
    "hist": "Começou como Österreichring, pista rápida que recebeu a F1 de 1970 até o fim dos anos 1980. Virou A1-Ring nos anos 1990 e, reformada pela Red Bull, voltou em 2014 como Red Bull Ring.",
    "dist": "306,6",
    "src": "f1-circuits.com/circuits/red-bull-ring"
  },
  {
    "id": "gb-1948",
    "name": "Silverstone",
    "full": "Silverstone Circuit",
    "country": "Reino Unido",
    "gp": "GP da Grã-Bretanha",
    "len": "5,891",
    "turns": 18,
    "laps": 52,
    "first": 1950,
    "region": "eur",
    "opened": 1948,
    "alt": 196,
    "d": "M110.3 11.7 L133.5 10.2 L138.0 12.3 L141.4 17.4 L145.5 32.5 L146.4 38.9 L147.8 64.2 L152.4 73.9 L152.0 77.9 L148.6 86.6 L148.4 90.2 L148.9 92.7 L153.4 99.4 L154.3 104.0 L153.7 106.2 L151.7 108.7 L141.0 116.0 L110.4 171.7 L102.5 183.8 L98.5 188.4 L94.2 190.0 L92.2 189.8 L88.1 188.5 L86.4 187.2 L80.1 175.5 L62.6 155.2 L60.7 154.6 L55.3 158.4 L53.3 157.9 L51.9 156.6 L47.5 150.4 L45.7 143.8 L48.1 139.2 L77.0 101.8 L80.1 99.3 L84.3 98.7 L99.0 100.4 L104.4 99.3 L121.8 86.2 L125.2 84.8 L127.5 86.8 L130.8 97.0 L133.1 97.8 L135.4 96.1 L138.5 87.1 L139.0 82.3 L138.4 78.5 L88.2 32.8 L85.1 31.1 L82.8 30.7 L78.1 32.2 L76.6 34.8 L75.1 44.4 L72.1 46.6 L67.9 46.4 L64.7 42.7 L64.9 39.5 L72.4 24.4 L76.4 20.1 L81.5 16.0 L86.9 14.0 L110.3 11.7Z",
    "L": 622,
    "off": false,
    "type": "Permanente",
    "elev": 11,
    "lap": [
      "1:27.097",
      "Max Verstappen"
    ],
    "pole": [
      "1:24.303",
      "Lewis Hamilton"
    ],
    "win": [
      "Lewis Hamilton",
      9
    ],
    "facts": [
      "Antigo aeródromo da RAF",
      "Recebeu a 1ª corrida do Mundial, em 1950",
      "Primeira corrida em 1948"
    ],
    "hist": "Silverstone era um campo de treino da RAF na Segunda Guerra e recebeu sua primeira corrida em 1948. Foi palco da primeira prova do Mundial de F1, em 1950, e segue como casa do GP da Grã-Bretanha.",
    "dist": "306,3",
    "src": "f1-circuits.com/circuits/silverstone-circuit"
  },
  {
    "id": "be-1925",
    "name": "Spa-Francorchamps",
    "full": "Circuit de Spa-Francorchamps",
    "country": "Bélgica",
    "gp": "GP da Bélgica",
    "len": "7,004",
    "turns": 19,
    "laps": 44,
    "first": 1950,
    "region": "eur",
    "opened": 1925,
    "alt": 413,
    "d": "M77.8 29.1 L67.9 11.8 L68.2 10.3 L70.1 10.3 L81.4 15.7 L89.2 21.0 L95.6 27.0 L110.8 45.1 L118.5 50.7 L120.5 54.4 L122.1 62.4 L135.3 83.5 L137.4 88.5 L155.9 153.2 L155.0 155.6 L151.7 158.1 L150.7 160.3 L152.6 169.9 L152.3 172.6 L151.3 174.0 L127.8 190.0 L123.9 188.8 L122.8 186.4 L123.1 183.9 L124.9 181.8 L134.1 176.2 L135.6 174.2 L135.8 171.5 L130.8 155.9 L126.5 132.6 L123.6 128.6 L120.5 127.0 L111.2 126.6 L105.7 129.0 L101.4 134.9 L90.6 161.0 L87.8 163.2 L84.7 163.7 L78.3 160.8 L73.4 161.2 L70.2 164.6 L60.8 178.6 L58.5 179.5 L55.9 178.8 L46.8 172.2 L44.5 168.5 L44.3 163.6 L46.8 156.8 L51.0 150.2 L63.1 138.6 L80.1 129.6 L85.9 125.2 L90.8 117.9 L96.5 105.0 L96.6 98.8 L89.5 80.2 L87.4 68.6 L86.8 56.0 L88.0 55.2 L91.4 55.2 L92.1 53.8 L77.8 29.1Z",
    "L": 614,
    "off": false,
    "type": "Permanente",
    "elev": 102,
    "lap": [
      "1:44.701",
      "Sergio Pérez"
    ],
    "pole": [
      "1:40.562",
      "Lando Norris"
    ],
    "win": [
      "Michael Schumacher",
      6
    ],
    "facts": [
      "Cinco zonas de reta em 2026",
      "Traçado original tinha cerca de 15 km",
      "Nas Ardenas belgas"
    ],
    "hist": "Spa começou em estradas públicas em 1924, num traçado de quase 15 km. Saiu do Mundial em 1971 por segurança e voltou em 1983 numa versão mais curta e moderna.",
    "dist": "308,2",
    "src": "f1-circuits.com/circuits/circuit-de-spa-francorchamps"
  },
  {
    "id": "hu-1986",
    "name": "Hungaroring",
    "full": "Hungaroring",
    "country": "Hungria",
    "gp": "GP da Hungria",
    "len": "4,381",
    "turns": 14,
    "laps": 70,
    "first": 1986,
    "region": "eur",
    "opened": 1986,
    "alt": 239,
    "d": "M59.9 145.6 L21.2 115.0 L19.9 112.4 L20.0 110.9 L21.5 109.0 L24.3 108.2 L33.6 108.4 L42.4 110.4 L52.6 115.7 L76.9 134.8 L82.2 136.1 L86.3 134.2 L88.5 130.7 L88.7 127.7 L87.7 124.7 L80.7 113.0 L80.0 110.8 L80.3 107.6 L81.4 104.0 L102.8 61.3 L113.0 46.7 L106.5 20.5 L107.0 15.3 L109.1 12.3 L112.3 10.3 L116.0 10.1 L120.4 11.6 L129.7 18.1 L145.4 34.9 L146.2 38.3 L143.6 41.1 L143.3 43.3 L148.3 62.2 L150.0 65.5 L152.9 67.5 L166.8 70.1 L170.1 73.3 L170.8 77.9 L168.1 96.5 L168.2 101.4 L169.5 105.2 L178.9 120.1 L180.0 123.9 L179.5 128.5 L177.8 131.3 L141.1 172.1 L138.0 171.5 L127.2 159.6 L118.2 152.0 L113.9 150.5 L110.6 151.6 L108.3 155.3 L109.0 159.9 L127.4 175.4 L128.8 178.6 L128.8 182.8 L127.4 186.1 L121.9 189.7 L117.2 189.7 L112.9 187.4 L59.9 145.6Z",
    "L": 655,
    "off": false,
    "type": "Permanente",
    "elev": 36,
    "lap": [
      "1:16.627",
      "Lewis Hamilton"
    ],
    "pole": [
      "1:13.447",
      "Lewis Hamilton"
    ],
    "win": [
      "Lewis Hamilton",
      8
    ],
    "facts": [
      "A 20 km de Budapeste",
      "Primeira pista de F1 do bloco do Leste",
      "Num vale natural"
    ],
    "hist": "Construído nos anos 1980 perto de Budapeste, foi o primeiro circuito de F1 do bloco do Leste e estreou em 1986. Virou símbolo da abertura da Hungria e é conhecido por corridas travadas e técnicas.",
    "dist": "306,7",
    "src": "f1-circuits.com/circuits/hungaroring"
  },
  {
    "id": "nl-1948",
    "name": "Zandvoort",
    "full": "Circuit Zandvoort",
    "country": "Holanda",
    "gp": "GP da Holanda",
    "len": "4,259",
    "turns": 14,
    "laps": 72,
    "first": 1952,
    "region": "eur",
    "opened": 1948,
    "alt": 3,
    "d": "M32.0 93.4 L59.8 27.2 L61.6 25.3 L66.5 23.8 L68.9 24.3 L72.7 27.7 L73.5 32.8 L64.9 53.3 L62.9 60.5 L61.8 78.0 L57.1 82.4 L44.4 87.4 L42.0 89.2 L41.2 94.2 L42.2 96.6 L44.0 98.4 L46.3 99.3 L49.7 99.2 L66.8 93.8 L74.8 92.3 L81.6 92.1 L87.7 92.6 L104.2 96.2 L110.4 96.7 L120.0 94.4 L138.8 84.1 L143.3 82.8 L153.9 82.2 L173.4 83.4 L177.8 84.4 L182.0 86.5 L185.0 89.0 L188.7 94.8 L190.0 102.0 L188.6 109.4 L174.0 131.0 L166.5 147.0 L158.5 148.7 L149.3 147.7 L138.6 143.3 L133.1 139.4 L129.7 135.7 L129.1 133.4 L129.6 131.0 L131.7 127.9 L134.7 126.0 L139.2 124.4 L154.1 121.4 L160.7 118.9 L164.4 116.3 L165.8 113.2 L166.0 109.8 L164.8 106.5 L161.7 103.4 L159.0 102.5 L144.6 100.7 L130.1 100.8 L114.7 102.6 L101.7 105.8 L84.8 111.6 L66.9 120.4 L65.1 120.0 L61.6 114.3 L59.1 112.8 L55.9 112.6 L52.8 114.1 L50.3 118.7 L58.1 164.0 L57.5 169.4 L55.0 173.2 L52.1 175.2 L48.9 175.9 L32.8 176.0 L24.7 174.1 L21.4 172.5 L16.9 169.0 L11.9 161.8 L10.0 153.4 L10.4 146.9 L11.6 142.3 L32.0 93.4Z",
    "L": 790,
    "off": false,
    "type": "Permanente",
    "elev": 15,
    "lap": [
      "1:11.097",
      "Lewis Hamilton"
    ],
    "pole": [
      "1:08.662",
      "Oscar Piastri"
    ],
    "win": [
      "Jim Clark",
      4
    ],
    "facts": [
      "Curva 3 com inclinação de 18°",
      "Última curva também inclinada",
      "1ª corrida em 1948"
    ],
    "hist": "A primeira corrida de rua, em 1939, foi interrompida pela guerra; a pista permanente veio depois, em parte com estradas da época. Entrou no Mundial em 1952, ficou décadas fora e voltou à F1 em 2021.",
    "dist": "306,6",
    "src": "f1-circuits.com/circuits/circuit-zandvoort"
  },
  {
    "id": "it-1922",
    "name": "Monza",
    "full": "Autodromo Nazionale Monza",
    "country": "Itália",
    "gp": "GP da Itália",
    "len": "5,793",
    "turns": 11,
    "laps": 53,
    "first": 1950,
    "region": "eur",
    "opened": 1922,
    "alt": 142,
    "d": "M50.9 124.3 L55.3 73.8 L55.9 72.9 L58.3 72.9 L59.1 71.7 L56.6 60.9 L57.5 46.1 L59.5 39.2 L63.0 33.6 L69.0 28.4 L74.0 25.8 L79.6 24.1 L116.6 21.0 L118.7 17.6 L142.4 10.3 L146.1 10.2 L148.5 11.6 L150.6 15.6 L152.5 34.9 L152.0 37.3 L122.5 54.1 L81.2 90.4 L81.1 98.0 L79.8 100.3 L76.2 103.8 L75.4 106.0 L67.0 184.7 L64.6 188.5 L60.6 190.0 L56.7 189.1 L53.2 186.9 L50.1 182.8 L48.3 177.4 L47.6 155.7 L50.9 124.3Z",
    "L": 485,
    "off": false,
    "type": "Permanente",
    "elev": 13,
    "lap": [
      "1:20.901",
      "Lando Norris"
    ],
    "pole": [
      "1:18.792",
      "Max Verstappen"
    ],
    "win": [
      "Hamilton e Schumacher",
      5
    ],
    "facts": [
      "Construído em 110 dias",
      "\"Templo da Velocidade\"",
      "1971: vitória por 0,01 s"
    ],
    "hist": "Monza foi erguido em 1922 dentro de um parque real e é a terceira pista permanente do mundo. Está no Mundial desde 1950, é a casa da Ferrari e perdeu as curvas inclinadas por segurança.",
    "dist": "307,0",
    "src": "f1-circuits.com/circuits/monza-circuit"
  },
  {
    "id": "es-2026",
    "name": "Madring",
    "full": "Circuito de Madring",
    "country": "Espanha",
    "gp": "GP da Espanha",
    "len": "5,414",
    "turns": 22,
    "laps": 57,
    "first": 2026,
    "region": "eur",
    "opened": 2026,
    "alt": 646,
    "d": "M115.0 180.1 L96.4 183.4 L95.2 184.0 L94.5 188.9 L88.0 190.0 L84.9 189.8 L81.1 188.2 L78.4 185.7 L56.4 151.0 L52.6 143.0 L50.4 135.0 L49.9 123.7 L50.5 118.4 L55.0 108.6 L53.1 107.1 L54.4 103.8 L52.8 96.9 L51.7 93.9 L48.8 89.5 L46.1 79.7 L43.8 75.5 L43.7 74.5 L47.9 70.4 L47.9 68.7 L44.1 61.0 L43.7 48.9 L44.0 44.7 L51.0 38.5 L52.2 36.2 L51.7 31.7 L48.0 22.9 L47.7 19.9 L47.9 16.9 L49.2 14.3 L51.2 11.9 L54.1 10.5 L60.7 10.2 L64.1 11.9 L67.4 14.8 L69.3 18.0 L69.6 25.4 L68.3 29.0 L65.2 34.2 L55.1 46.8 L49.6 55.8 L50.0 57.7 L59.4 64.7 L63.6 69.4 L64.6 84.6 L67.5 89.7 L69.3 91.7 L74.8 94.2 L88.4 94.2 L94.3 91.5 L99.0 97.9 L105.7 109.7 L109.9 111.4 L121.7 110.4 L125.6 111.8 L129.4 116.6 L134.8 145.6 L136.4 145.8 L140.1 143.7 L149.6 142.6 L150.4 143.5 L154.2 157.7 L156.1 168.5 L156.3 171.3 L154.7 173.0 L115.0 180.1Z",
    "L": 542,
    "off": false,
    "type": "Híbrido (rua e permanente)",
    "elev": null,
    "lap": [
      "1:35.587",
      "George Russell"
    ],
    "pole": [
      "1:31.824",
      "Lando Norris"
    ],
    "win": [
      "Kimi Antonelli",
      1
    ],
    "facts": [
      "Curva La Monumental, 24% de inclinação",
      "Dois túneis sob uma rodovia",
      "Embaixador: Carlos Sainz"
    ],
    "hist": "O Madring foi batizado em março de 2025 e construído em Valdebebas como nova casa do GP da Espanha. As obras começaram em abril de 2025, e a primeira corrida, em 2026, foi vencida por Antonelli.",
    "dist": "308,6",
    "src": "f1-circuits.com/circuits/madring"
  },
  {
    "id": "az-2016",
    "name": "Baku",
    "full": "Baku City Circuit",
    "country": "Azerbaijão",
    "gp": "GP do Azerbaijão",
    "len": "6,003",
    "turns": 20,
    "laps": 51,
    "first": 2016,
    "region": "asia",
    "opened": 2016,
    "alt": -25,
    "d": "M175.6 67.7 L188.8 62.1 L190.0 59.9 L178.8 34.8 L177.4 34.2 L149.4 45.2 L110.3 62.8 L108.7 63.7 L108.4 65.6 L115.1 83.0 L101.4 88.9 L91.7 94.8 L90.2 96.7 L90.8 102.1 L64.9 121.9 L63.8 122.0 L62.9 120.9 L57.6 106.0 L55.7 106.1 L53.1 104.7 L49.5 104.7 L46.8 99.0 L35.6 102.9 L25.2 107.8 L15.7 113.8 L10.1 131.2 L11.3 152.5 L35.4 164.8 L37.8 165.8 L39.0 165.5 L47.9 149.8 L62.4 136.6 L63.5 134.0 L65.4 123.5 L66.4 122.0 L89.1 104.8 L175.6 67.7Z",
    "L": 527,
    "off": false,
    "type": "Rua",
    "elev": 28,
    "lap": [
      "1:43.009",
      "Charles Leclerc"
    ],
    "pole": [
      "1:40.203",
      "Charles Leclerc"
    ],
    "win": [
      "Pérez e Verstappen",
      2
    ],
    "facts": [
      "Sentido anti-horário",
      "Estreou como GP da Europa",
      "Projeto de Hermann Tilke"
    ],
    "hist": "Planejado em 2014, o circuito atravessa o centro de Baku. Estreou em 2016 como GP da Europa e virou GP do Azerbaijão em 2017, ficando famoso por corridas caóticas.",
    "dist": "306,2",
    "src": "f1-circuits.com/circuits/baku-city-circuit"
  },
  {
    "id": "sg-2008",
    "name": "Marina Bay",
    "full": "Marina Bay Street Circuit",
    "country": "Singapura",
    "gp": "GP de Singapura",
    "len": "4,940",
    "turns": 19,
    "laps": 62,
    "first": 2008,
    "region": "asia",
    "opened": 2008,
    "alt": 18,
    "d": "M186.1 86.2 L190.0 116.9 L188.7 120.1 L182.6 128.3 L167.9 127.7 L148.4 125.3 L145.9 123.3 L144.5 116.5 L90.8 113.6 L83.4 112.3 L80.2 110.8 L61.1 94.3 L58.2 94.4 L56.2 95.9 L53.9 102.9 L43.3 155.8 L41.6 157.7 L39.3 157.9 L34.7 151.4 L22.4 140.2 L21.4 136.5 L22.6 132.0 L22.2 131.1 L16.0 128.3 L11.2 124.6 L10.4 123.1 L10.0 119.0 L33.7 76.9 L36.3 74.6 L38.8 74.1 L43.9 77.4 L55.4 89.5 L57.3 89.8 L68.8 69.1 L71.0 67.1 L106.5 87.3 L111.8 89.3 L161.3 92.7 L165.4 91.2 L167.3 89.9 L168.5 87.7 L168.4 80.6 L167.1 73.8 L161.0 56.2 L161.6 46.5 L164.4 42.2 L167.0 42.4 L169.7 45.9 L173.9 48.3 L179.4 48.7 L181.7 50.4 L186.1 86.2Z",
    "L": 623,
    "off": false,
    "type": "Rua (noturna)",
    "elev": 0,
    "lap": [
      "1:33.808",
      "Lewis Hamilton"
    ],
    "pole": [
      "1:29.158",
      "George Russell"
    ],
    "win": [
      "Sebastian Vettel",
      5
    ],
    "facts": [
      "Primeira corrida noturna da F1",
      "Licença FIA grau 1",
      "Projeto baseado em ideia de Tilke"
    ],
    "hist": "Singapura quis virar destino de F1 e adaptou um traçado proposto por Hermann Tilke. Recebeu a primeira corrida noturna da história em 2008 e ajudou a popularizar esse formato.",
    "dist": "306,3",
    "src": "f1-circuits.com/circuits/marina-bay-street-circuit"
  },
  {
    "id": "us-2012",
    "name": "Circuito das Américas",
    "full": "Circuit of the Americas",
    "country": "EUA",
    "gp": "GP dos Estados Unidos",
    "len": "5,513",
    "turns": 20,
    "laps": 56,
    "first": 2012,
    "region": "ame",
    "opened": 2012,
    "alt": 130,
    "d": "M46.1 132.4 L62.4 145.3 L70.3 150.5 L72.7 151.1 L73.6 149.3 L68.2 133.1 L69.0 127.4 L71.8 123.3 L88.2 113.1 L90.4 110.5 L93.8 103.6 L100.8 99.9 L102.0 98.1 L103.5 90.9 L106.8 86.9 L111.1 84.4 L114.5 84.1 L127.1 89.1 L131.9 85.9 L136.2 80.9 L139.3 79.3 L143.2 80.3 L147.0 84.5 L165.6 80.4 L188.5 53.2 L189.8 49.6 L187.8 48.8 L156.5 58.2 L126.2 64.8 L75.1 71.5 L74.6 72.7 L83.3 84.0 L86.1 88.5 L86.1 90.2 L84.3 91.5 L77.9 91.3 L76.5 90.1 L73.9 84.3 L70.0 80.4 L64.3 80.1 L64.0 81.9 L73.1 97.9 L73.3 100.6 L70.4 107.8 L62.6 111.7 L56.7 111.6 L50.0 108.3 L38.4 92.5 L36.1 91.4 L31.5 92.7 L10.7 102.0 L10.0 103.5 L11.2 105.1 L46.1 132.4Z",
    "L": 545,
    "off": false,
    "type": "Permanente",
    "elev": 41,
    "lap": [
      "1:36.169",
      "Charles Leclerc"
    ],
    "pole": [
      "1:32.029",
      "Valtteri Bottas"
    ],
    "win": [
      "Lewis Hamilton",
      5
    ],
    "facts": [
      "Curva 1 em subida cega",
      "Esses inspirados em Silverstone",
      "Hamilton tricampeão ali em 2015"
    ],
    "hist": "Idealizado por Tavo Hellmund e Red McCombs, o circuito perto de Austin começou a ser construído no fim de 2010. Abriu em 2012 e trouxe a F1 de volta aos Estados Unidos.",
    "dist": "308,7",
    "src": "f1-circuits.com/circuits/circuit-of-the-americas"
  },
  {
    "id": "mx-1962",
    "name": "Hermanos Rodríguez",
    "full": "Autódromo Hermanos Rodríguez",
    "country": "México",
    "gp": "GP da Cidade do México",
    "len": "4,304",
    "turns": 17,
    "laps": 71,
    "first": 1963,
    "region": "ame",
    "opened": 1962,
    "alt": 2232,
    "d": "M42.9 38.0 L143.6 51.0 L176.7 55.9 L185.3 58.2 L184.6 68.7 L190.0 72.6 L188.2 83.0 L184.6 91.3 L169.4 116.9 L150.0 147.2 L150.1 149.4 L156.6 153.9 L156.3 155.5 L145.2 163.9 L143.4 164.5 L140.7 163.1 L140.4 160.8 L145.0 123.7 L143.8 121.8 L137.3 117.7 L134.2 114.8 L131.8 109.3 L129.2 106.0 L125.6 104.1 L107.0 101.0 L105.3 99.4 L102.6 91.8 L100.9 89.3 L82.2 79.5 L34.6 72.0 L33.8 70.6 L32.2 51.6 L31.2 50.2 L29.3 49.9 L26.6 53.1 L24.8 54.2 L19.3 52.4 L12.3 51.6 L10.1 49.9 L10.5 47.0 L12.8 42.2 L14.7 39.5 L19.8 36.3 L25.0 35.5 L42.9 38.0Z",
    "L": 539,
    "off": false,
    "type": "Permanente",
    "elev": 0,
    "lap": [
      "1:17.774",
      "Valtteri Bottas"
    ],
    "pole": [
      "1:14.759",
      "Daniel Ricciardo"
    ],
    "win": [
      "Max Verstappen",
      5
    ],
    "facts": [
      "Altitude de 2.238 m",
      "Nasceu como tese de um estudante",
      "Leva o nome dos irmãos Rodríguez desde 1972"
    ],
    "hist": "O autódromo foi construído em 1959 num parque da Cidade do México. Recebeu a F1 de 1963 a 1970 e de 1986 a 1992, e voltou ao calendário em 2015.",
    "dist": "305,6",
    "src": "f1-circuits.com/circuits/autodromo-hermanos-rodriguez"
  },
  {
    "id": "br-1940",
    "name": "Interlagos",
    "full": "Autódromo José Carlos Pace - Interlagos",
    "country": "Brasil",
    "gp": "GP de São Paulo",
    "len": "4,309",
    "turns": 15,
    "laps": 71,
    "first": 1973,
    "region": "ame",
    "opened": 1940,
    "alt": 765,
    "d": "M53.9 139.2 L65.1 182.3 L69.8 189.3 L71.6 190.0 L75.4 189.6 L83.8 181.9 L87.0 181.2 L94.3 185.0 L101.1 187.3 L106.2 187.8 L112.5 186.8 L115.9 185.6 L122.1 181.3 L128.1 173.3 L134.2 154.5 L156.9 66.9 L157.0 62.9 L155.5 60.0 L151.3 57.7 L134.5 54.7 L126.5 56.1 L121.8 58.8 L114.3 66.9 L83.2 109.3 L81.6 111.0 L77.5 112.9 L68.1 112.7 L64.1 111.2 L59.2 108.0 L56.3 101.8 L53.4 87.1 L53.3 81.3 L54.0 79.1 L55.8 77.6 L59.5 77.5 L66.5 82.0 L70.3 82.9 L73.5 82.0 L75.6 80.2 L77.5 76.5 L77.3 72.8 L74.9 68.9 L68.0 62.1 L63.3 56.1 L61.9 52.3 L60.0 42.2 L60.2 40.1 L61.7 37.8 L63.8 37.2 L66.3 38.0 L78.6 51.7 L81.7 54.0 L89.1 55.8 L97.2 54.6 L102.6 50.8 L104.2 48.8 L120.5 22.8 L120.9 20.6 L120.0 18.1 L115.9 15.4 L99.5 10.0 L83.3 12.8 L66.2 20.5 L59.4 26.2 L56.0 30.7 L53.4 37.1 L49.6 52.4 L48.3 60.5 L43.3 80.0 L42.7 87.6 L43.6 96.8 L53.9 139.2Z",
    "L": 744,
    "off": false,
    "type": "Permanente",
    "elev": 43,
    "lap": [
      "1:10.540",
      "Valtteri Bottas"
    ],
    "pole": [
      "1:07.281",
      "Lewis Hamilton"
    ],
    "win": [
      "Michael Schumacher",
      4
    ],
    "facts": [
      "Sentido anti-horário",
      "Nome oficial: Autódromo José Carlos Pace",
      "Palco de decisões de título"
    ],
    "hist": "Interlagos nasceu por volta de 1940 com um traçado bem mais longo e recebeu a F1 pela primeira vez em 1973. Depois do período no Rio (1978–1989), voltou em 1990 e é famoso pela torcida apaixonada.",
    "dist": "305,9",
    "src": "f1-circuits.com/circuits/interlagos-circuit"
  },
  {
    "id": "us-2023",
    "name": "Las Vegas",
    "full": "Las Vegas Street Circuit",
    "country": "EUA",
    "gp": "GP de Las Vegas",
    "len": "6,201",
    "turns": 17,
    "laps": 50,
    "first": 2023,
    "region": "ame",
    "opened": 2023,
    "alt": 610,
    "d": "M145.2 169.8 L152.2 161.6 L152.5 160.1 L150.7 157.8 L147.0 156.8 L143.5 157.4 L135.3 163.7 L130.9 164.3 L125.2 161.3 L122.0 155.5 L121.3 76.5 L122.7 74.7 L144.1 75.0 L146.7 74.4 L150.6 70.7 L153.6 65.1 L154.4 60.2 L154.3 58.6 L150.2 57.3 L149.2 54.5 L153.0 46.4 L152.6 44.5 L150.7 43.3 L147.3 42.9 L121.2 42.2 L111.6 40.8 L108.5 39.3 L104.9 35.7 L97.3 19.0 L94.4 15.9 L88.2 12.7 L77.0 10.2 L58.8 44.0 L55.4 51.6 L49.3 73.6 L47.2 94.4 L47.4 121.0 L45.6 183.4 L46.9 184.4 L49.9 184.8 L55.2 189.0 L58.5 189.7 L114.8 189.8 L127.5 187.7 L130.6 186.1 L145.2 169.8Z",
    "L": 577,
    "off": false,
    "type": "Rua (noturna)",
    "elev": 20,
    "lap": [
      "1:33.365",
      "Max Verstappen"
    ],
    "pole": [
      "1:32.312",
      "George Russell"
    ],
    "win": [
      "Max Verstappen",
      2
    ],
    "facts": [
      "Reta de 1,9 km pela Strip",
      "Mais de 350 km/h",
      "Contrato até 2032"
    ],
    "hist": "Anunciada em 2022, a corrida de sábado à noite na Strip é organizada pela própria F1. A estreia, em 2023, teve atrasos e um problema com tampa de bueiro no treino, mas o evento segue até 2032.",
    "dist": "310,0",
    "src": "f1-circuits.com/circuits/las-vegas-strip-circuit"
  },
  {
    "id": "qa-2004",
    "name": "Lusail",
    "full": "Losail International Circuit",
    "country": "Catar",
    "gp": "GP do Catar",
    "len": "5,419",
    "turns": 16,
    "laps": 57,
    "first": 2021,
    "region": "asia",
    "opened": 2004,
    "alt": 5,
    "d": "M50.2 118.9 L23.7 71.0 L23.5 65.9 L26.0 62.4 L30.9 60.7 L33.4 61.1 L52.3 72.5 L56.5 73.1 L59.3 72.3 L62.8 68.0 L62.7 49.3 L64.5 43.3 L92.9 12.0 L94.4 10.8 L98.9 10.0 L102.9 11.6 L110.9 19.2 L111.8 20.8 L112.1 25.0 L110.4 28.6 L92.9 47.7 L92.1 50.6 L93.3 53.0 L94.6 53.8 L97.6 53.6 L129.8 40.7 L134.3 40.9 L136.4 41.8 L138.0 43.4 L139.4 47.5 L139.4 49.3 L137.5 53.0 L131.4 58.9 L127.4 65.2 L124.1 76.2 L122.1 79.8 L118.8 81.7 L101.3 85.9 L98.6 87.9 L97.7 91.2 L98.0 93.7 L103.1 99.4 L108.1 103.2 L113.4 106.2 L124.0 109.2 L129.2 109.7 L161.0 106.2 L163.4 106.7 L168.2 109.7 L170.2 112.3 L176.3 123.5 L176.8 127.2 L175.2 131.3 L165.9 146.4 L162.9 148.3 L158.7 148.8 L128.7 142.7 L124.4 143.4 L122.6 144.6 L100.5 186.5 L96.9 189.6 L94.2 190.0 L90.1 188.9 L88.0 187.1 L50.2 118.9Z",
    "L": 667,
    "off": false,
    "type": "Permanente (noturna)",
    "elev": 6,
    "lap": [
      "1:22.384",
      "Lando Norris"
    ],
    "pole": [
      "1:19.387",
      "Oscar Piastri"
    ],
    "win": [
      "Max Verstappen",
      3
    ],
    "facts": [
      "Feito para a MotoGP",
      "Iluminação desde 2007",
      "Na F1 até 2033"
    ],
    "hist": "Lusail abriu em 2004 para corridas de moto e ganhou iluminação em 2007. Recebeu o primeiro GP de F1 do Catar em 2021, e um acordo de 2023 garante a F1 lá até 2033.",
    "dist": "308,9",
    "src": "f1-circuits.com/circuits/lusail-international-circuit"
  },
  {
    "id": "ae-2009",
    "name": "Yas Marina",
    "full": "Yas Marina Circuit",
    "country": "Abu Dhabi",
    "gp": "GP de Abu Dhabi",
    "len": "5,281",
    "turns": 16,
    "laps": 58,
    "first": 2009,
    "region": "asia",
    "opened": 2009,
    "alt": 9,
    "d": "M98.9 110.8 L124.2 107.4 L126.5 106.0 L127.3 103.1 L122.9 84.6 L121.3 81.4 L118.4 79.4 L111.2 77.2 L107.1 74.8 L103.4 70.7 L102.3 68.1 L101.9 64.0 L104.9 52.1 L105.6 43.5 L101.7 13.3 L100.7 11.4 L97.8 10.0 L96.0 10.5 L94.4 12.9 L91.3 24.2 L71.1 84.1 L57.5 127.4 L58.1 128.5 L64.1 128.1 L69.0 142.7 L73.1 149.4 L80.3 156.5 L101.4 173.1 L112.1 180.0 L130.8 188.7 L134.1 190.0 L137.9 189.6 L141.3 186.7 L142.5 182.9 L141.4 178.0 L139.4 175.6 L136.3 174.0 L112.8 171.7 L100.4 163.8 L97.6 150.7 L107.0 148.7 L109.2 147.3 L110.0 144.6 L110.0 137.4 L108.7 135.4 L103.0 134.4 L84.5 137.1 L78.2 136.4 L76.5 134.8 L69.0 121.5 L68.5 117.2 L70.1 115.0 L98.9 110.8Z",
    "L": 558,
    "off": false,
    "type": "Permanente (dia e noite)",
    "elev": 9,
    "lap": [
      "1:25.637",
      "Kevin Magnussen"
    ],
    "pole": [
      "1:22.109",
      "Max Verstappen"
    ],
    "win": [
      "Lewis Hamilton",
      5
    ],
    "facts": [
      "Reta mais longa: 1,2 km",
      "Mais de 1.600 painéis de LED",
      "Contrato até 2030"
    ],
    "hist": "Yas Marina foi construído no fim dos anos 2000 como peça central do projeto de entretenimento da Ilha Yas. As primeiras corridas tiveram poucas ultrapassagens, mas mudanças no traçado e finais decisivas mudaram sua fama.",
    "dist": "306,3",
    "src": "f1-circuits.com/circuits/yas-marina-circuit"
  },
  {
    "id": "bh-2002",
    "name": "Bahrein",
    "full": "Bahrain International Circuit",
    "country": "Bahrein",
    "gp": "GP do Bahrein",
    "len": "5,412",
    "turns": 15,
    "laps": 57,
    "first": 2004,
    "region": "asia",
    "opened": 2002,
    "alt": -16,
    "d": "M42.8 95.3 L44.2 44.8 L45.5 11.7 L46.2 10.2 L48.9 10.4 L56.9 18.1 L58.8 18.8 L72.8 14.8 L78.2 14.6 L156.7 29.7 L159.4 30.5 L160.8 32.0 L161.2 33.9 L160.0 37.7 L156.3 41.4 L144.2 50.5 L134.7 60.1 L128.7 72.0 L125.1 74.1 L122.2 74.4 L113.7 73.0 L108.9 73.6 L107.0 74.6 L87.1 98.7 L85.5 100.2 L83.0 100.6 L81.5 99.4 L81.1 93.4 L88.0 50.0 L87.0 45.0 L85.7 42.9 L78.6 36.8 L76.5 36.6 L73.3 56.9 L71.4 92.7 L69.6 138.7 L69.9 142.3 L71.4 144.4 L76.7 146.2 L79.9 146.0 L83.9 145.2 L91.5 140.8 L97.0 134.0 L102.9 119.9 L107.7 115.3 L110.9 113.3 L115.4 112.2 L120.3 112.1 L123.7 112.9 L140.6 121.2 L145.3 125.1 L147.7 129.3 L147.7 131.2 L146.6 133.3 L141.5 137.5 L47.2 189.9 L44.5 190.0 L43.3 188.9 L39.2 180.2 L38.8 176.8 L40.1 134.5 L42.8 95.3Z",
    "L": 819,
    "off": true,
    "type": "Permanente (noturna)",
    "elev": 18,
    "lap": [
      "1:31.447",
      "Pedro de la Rosa"
    ],
    "pole": [
      "1:27.264",
      "Lewis Hamilton"
    ],
    "win": [
      "Lewis Hamilton",
      5
    ],
    "facts": [
      "No deserto de Sakhir",
      "Seis traçados diferentes",
      "Corridas noturnas desde 2014"
    ],
    "hist": "Projetado por Hermann Tilke no deserto perto de Manama, o circuito recebeu a primeira corrida em 2004, vencida por Schumacher. Ganhou iluminação para corridas noturnas em 2014.",
    "dist": "308,5",
    "src": "f1-circuits.com/circuits/bahrain-international-circuit"
  },
  {
    "id": "sa-2021",
    "name": "Jeddah",
    "full": "Jeddah Corniche Circuit",
    "country": "Arábia Saudita",
    "gp": "GP da Arábia Saudita",
    "len": "6,174",
    "turns": 27,
    "laps": 50,
    "first": 2021,
    "region": "asia",
    "opened": 2021,
    "alt": 12,
    "d": "M109.3 148.6 L100.1 121.7 L99.1 121.2 L96.4 121.7 L95.3 120.2 L97.4 111.2 L94.5 92.9 L90.1 89.9 L88.5 86.5 L88.7 82.8 L91.2 78.4 L91.2 75.2 L90.5 71.9 L86.3 67.8 L85.9 66.3 L86.2 58.7 L88.7 56.2 L92.0 54.9 L92.8 53.5 L96.0 40.1 L95.0 13.0 L94.0 11.1 L91.6 10.0 L88.2 11.4 L87.0 15.0 L87.5 18.4 L91.8 26.5 L92.1 34.3 L88.5 42.6 L87.7 48.7 L83.7 50.7 L81.4 53.3 L80.6 60.2 L81.1 63.9 L86.0 76.8 L86.5 88.8 L92.1 99.7 L93.9 105.2 L94.2 113.0 L92.8 121.3 L97.9 127.7 L99.0 132.9 L98.5 135.9 L92.8 147.3 L91.8 151.7 L92.0 157.0 L95.1 167.9 L99.5 176.0 L106.5 183.4 L116.8 190.0 L118.8 189.1 L119.3 187.0 L114.8 166.1 L109.3 148.6Z",
    "L": 409,
    "off": true,
    "type": "Rua (temporária)",
    "elev": 12,
    "lap": [
      "1:30.734",
      "Lewis Hamilton"
    ],
    "pole": [
      "1:27.294",
      "Max Verstappen"
    ],
    "win": [
      "Max Verstappen",
      2
    ],
    "facts": [
      "27 curvas",
      "Mais de 320 km/h",
      "Às margens do Mar Vermelho"
    ],
    "hist": "Criado dentro do plano Visão 2030 da Arábia Saudita, o circuito de rua corre à beira do Mar Vermelho. Estreou em dezembro de 2021 e é conhecido pela alta velocidade e corridas movimentadas.",
    "dist": "308,7",
    "src": "f1-circuits.com/circuits/jeddah-corniche-circuit"
  }
];

export const getCircuit = (id: string) => circuits.find((c) => c.id === id);
