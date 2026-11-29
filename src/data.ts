import { ClubTimelineItem, Trophy, CareerStat, CareerEraSkill, GoalFormMoment, AuraMoment } from './types';

// Generated Asset Imports
import cr7HeroAction from './assets/images/cr7_hero_action_1785173358175.jpg';
import cr7BicycleKick from './assets/images/cr7_bicycle_kick_1785173375182.jpg';
import cr7BallonDor from './assets/images/cr7_ballon_dor_1785173388619.jpg';
import cr7EuroTrophy from './assets/images/cr7_euro_trophy_1785173400872.jpg';
import cr7FreekickStance from './assets/images/cr7_freekick_stance_1785173414734.jpg';
import cr7CalmaAura from './assets/images/cr7_calma_aura_1785173722717.jpg';
import cr7EuEstouAqui from './assets/images/cr7_eu_estou_aqui_1785173739997.jpg';
import cr7WolfsburgAura from './assets/images/cr7_wolfsburg_aura_1785173755761.jpg';
import cr7TitanFlex from './assets/images/cr7_titan_flex_1785173770073.jpg';

// Club & Trophy Asset Imports
import cr7SportingCP from './assets/images/cr7_sporting_cp_1785176441711.jpg';
import cr7ManUnited from './assets/images/cr7_man_united_1785176457181.jpg';
import cr7RealMadrid from './assets/images/cr7_real_madrid_1785176473989.jpg';
import cr7Juventus from './assets/images/cr7_juventus_1785176488933.jpg';
import cr7AlNassr from './assets/images/cr7_al_nassr_1785176503631.jpg';
import cr7Portugal from './assets/images/cr7_portugal_1785176520002.jpg';
import uclTrophy from './assets/images/ucl_trophy_1785176536446.jpg';
import nationsLeagueTrophy from './assets/images/nations_league_trophy_1785176550026.jpg';
import goldenShoeTrophy from './assets/images/golden_shoe_trophy_1785176564361.jpg';

export {
  cr7HeroAction,
  cr7BicycleKick,
  cr7BallonDor,
  cr7EuroTrophy,
  cr7FreekickStance,
  cr7CalmaAura,
  cr7EuEstouAqui,
  cr7WolfsburgAura,
  cr7TitanFlex
};

export const auraMoments: AuraMoment[] = [
  {
    id: 'calma_camp_nou',
    title: 'The Iconic "Calma, Calma"',
    quote: '"Calma, calma... Eu estou aqui." (Calm down, I am here.)',
    location: 'Camp Nou, Barcelona (El Clásico)',
    date: 'April 21, 2012',
    image: cr7CalmaAura,
    auraLevel: '100% Cold Aura',
    context: 'Silencing 90,000 hostile Camp Nou fans after scoring the La Liga title-sealing goal against Pep Guardiola\'s prime Barcelona. Ronaldo turned to the stands with supreme calm authority.',
    goosebumpFactor: 'The instant transformation of a deafening rival stadium into stunned silence with a single downward hand wave.',
    soundEffectText: 'CALMA! CALMA!'
  },
  {
    id: 'eu_estou_aqui',
    title: 'The "Eu Estou Aqui" Command',
    quote: '"I speak on the pitch. When my country needs me, I show up."',
    location: 'Friends Arena, Sweden (World Cup Playoff)',
    date: 'November 19, 2013',
    image: cr7EuEstouAqui,
    auraLevel: '99.9% Heroic Aura',
    context: 'Facing Zlatan Ibrahimović in a dramatic winner-takes-all playoff for the World Cup. Ronaldo completed a thrilling away hat-trick, running to the flag and furiously pointing to his chest and the ground.',
    goosebumpFactor: 'A individual carrying job under immense national expectation that left opposition fans applauding in awe.',
    soundEffectText: 'EU ESTOU AQUI!'
  },
  {
    id: 'rain_predator_focus',
    title: 'The Cold Rain & Free Kick Stance',
    quote: '"Hard work and focus turn impossible nights into history."',
    location: 'Santiago Bernabéu, Madrid (UCL Comeback)',
    date: 'April 12, 2016',
    image: cr7WolfsburgAura,
    auraLevel: '98.8% Unstoppable Aura',
    context: 'Trailing 2-0 from the first leg against Wolfsburg, Ronaldo stood under pouring rain and floodlights in Madrid, breathing deep with razor-sharp predator eyes before firing a hat-trick to complete the comeback.',
    goosebumpFactor: 'The slow-motion view of water drops flying off his hair as he stared down the wall before putting Madrid into the semi-finals.',
    soundEffectText: 'SIUUU IN THE RAIN'
  },
  {
    id: 'titan_physique_flex',
    title: 'The Titan Flex of Supremacy',
    quote: '"Your love makes me strong. Your hate makes me unstoppable."',
    location: 'Lisbon & Cardiff (UCL Finals)',
    date: '2014 & 2017 Champions League Finals',
    image: cr7TitanFlex,
    auraLevel: '99.5% Golden Aura',
    context: 'Ripping off his shirt and flexing his chiseled physique under golden fireworks and stadium floodlights after sealing back-to-back Champions League titles.',
    goosebumpFactor: 'The visual embodiment of physical perfection, ruthless work ethic, and ultimate big-game dominance.',
    soundEffectText: 'PURE GLORY'
  }
];

export const goalFormMoments: GoalFormMoment[] = [
  {
    id: 'bicycle_kick_2018',
    title: 'The Legendary Bicycle Kick',
    subtitle: 'Acrobatic Physics-Defying Wonder Goal',
    category: 'Acrobatic',
    image: cr7BicycleKick,
    matchInfo: 'Real Madrid vs Juventus (UCL Quarter-Final)',
    date: 'April 3, 2018',
    metric: '2.38 m',
    metricLabel: 'Jumping Strike Height',
    description: 'An iconic footballing masterpiece that earned a standing ovation from opposing Juventus fans in Turin. Ronaldo leapt 2.38 meters off the ground to strike Dani Carvajal\'s cross with perfect overhead bicycle precision.',
    keyStats: [
      { label: 'Jump Altitude', value: '2.38 meters' },
      { label: 'Shot Velocity', value: '72 km/h' },
      { label: 'Stadium Reaction', value: 'Turin Standing Ovation' },
      { label: 'Award', value: 'UEFA Goal of the Season' }
    ]
  },
  {
    id: 'freekick_knuckleball',
    title: 'The Signature Knuckleball',
    subtitle: 'Unpredictable Aerodynamic Stance',
    category: 'Freekick',
    image: cr7FreekickStance,
    matchInfo: 'Portugal vs Spain (World Cup 2018) / Man Utd vs Portsmouth',
    date: 'Iconic Career Form',
    metric: '60+ Goals',
    metricLabel: 'Career Free-Kick Goals',
    description: 'Ronaldo revolutionized direct free-kick taking with his signature wide-leg stance and top-spin "knuckleball" technique, generating violent trajectory dips that leave world-class goalkeepers helpless.',
    keyStats: [
      { label: 'Top Distance', value: '38.4 meters' },
      { label: 'Peak Ball Speed', value: '103 km/h' },
      { label: 'Iconic Match', value: 'Hat-trick vs Spain (88\')' },
      { label: 'Technique', value: 'Top-spin Valve Strike' }
    ]
  },
  {
    id: 'ballon_dor_dominance',
    title: '5x Ballon d\'Or Zenith',
    subtitle: 'Individual Excellence Across 2 Decades',
    category: 'Achievement',
    image: cr7BallonDor,
    matchInfo: 'Global Football Individual Honors',
    date: '2008, 2013, 2014, 2016, 2017',
    metric: '5 Titles',
    metricLabel: 'World Best Player Awards',
    description: 'Crowned as the premier footballer on the planet five times. Ronaldo\'s sheer goalscoring productivity and clutch performances in major finals cemented his legacy among football royalty.',
    keyStats: [
      { label: 'Ballon d\'Or Wins', value: '5 Golden Balls' },
      { label: 'Peak Season Goals', value: '61 Goals (2014/15)' },
      { label: 'Golden Shoes', value: '4 European Trophies' },
      { label: 'Continuous Podium', value: '12 Years Top 3' }
    ]
  },
  {
    id: 'euro_2016_captain',
    title: 'The National Triumph',
    subtitle: 'Captaining Portugal to European Glory',
    category: 'Achievement',
    image: cr7EuroTrophy,
    matchInfo: 'Portugal vs France (Euro 2016 Final, Paris)',
    date: 'July 10, 2016',
    metric: '1st Ever',
    metricLabel: 'Major Portugal Silverware',
    description: 'Ronaldo led Portugal through courage and fierce leadership. Even after suffering an early injury in the final, his fiery sideline encouragement galvanized the squad to defeat hosts France in Paris.',
    keyStats: [
      { label: 'Tournament Goals', value: '3 Goals + 3 Assists' },
      { label: 'Int. Scorer Rank', value: '#1 All-Time (130 Goals)' },
      { label: 'Caps Record', value: '212 Portugal Caps' },
      { label: 'Trophy Lift', value: 'Stade de France' }
    ]
  },
  {
    id: 'siuuu_celebration',
    title: 'The Iconic "SIUUU" Celebration',
    subtitle: 'The Most Replicated Celebration in Sports',
    category: 'Acrobatic',
    image: cr7HeroAction,
    matchInfo: 'Global Football Grounds & Arenas',
    date: '2013 — Present',
    metric: 'Global',
    metricLabel: 'Cultural Phenomenon',
    description: 'Originating during a 2013 pre-season match in the USA, the mid-air spin, landing with outstretched arms, and roaring "SIUUU!" ("YES!") became the ultimate global symbol of athletic passion.',
    keyStats: [
      { label: 'First Appearance', value: 'Miami (2013 vs Chelsea)' },
      { label: 'Global Impact', value: 'Replicated across all sports' },
      { label: 'Chant Pitch', value: 'Decibel Stadium Echo' },
      { label: 'Energy', value: 'Pure Passion & Triumph' }
    ]
  }
];

export const timelineData: ClubTimelineItem[] = [
  {
    id: 'sporting',
    years: '2002 — 2003',
    club: 'Sporting CP',
    appearances: 31,
    goals: 5,
    assists: 6,
    description: 'The breakthrough prodigy. Handpicked from the youth academy, Ronaldo stunned scouts with his rapid footwork. His legendary performance in a friendly against Manchester United in 2003 prompted Sir Alex Ferguson to sign him immediately.',
    achievements: ['Supertaça Cândido de Oliveira (2002)', 'First professional career goal'],
    themeColor: 'bg-emerald-600',
    imageUrl: cr7SportingCP
  },
  {
    id: 'united_1',
    years: '2003 — 2009',
    club: 'Manchester United (Era 1)',
    appearances: 292,
    goals: 118,
    assists: 61,
    description: 'The rise to greatness. Inheriting the legendary No. 7 shirt, he evolved from a flamboyant winger into a relentless goalscorer. He swept all domestic honors and claimed his first Champions League and Ballon d\'Or in 2008.',
    achievements: [
      '3x Premier League Titles',
      '1x UEFA Champions League (2008)',
      '1x Ballon d\'Or (2008)',
      '1x FIFA World Player of the Year',
      '1x Premier League Golden Boot'
    ],
    themeColor: 'bg-red-700',
    imageUrl: cr7ManUnited
  },
  {
    id: 'real_madrid',
    years: '2009 — 2018',
    club: 'Real Madrid',
    appearances: 438,
    goals: 450,
    assists: 131,
    description: 'The Golden Era. Signing for a world-record fee, Ronaldo achieved legendary status in Spain. He became Real Madrid\'s all-time top goalscorer, averaging over a goal per game, winning four Champions League titles and dominating the global football stage.',
    achievements: [
      '4x UEFA Champions League (2014, 2016, 2017, 2018)',
      '4x Ballon d\'Or (2013, 2014, 2016, 2017)',
      '2x La Liga Titles',
      '3x UEFA Best Player in Europe',
      'Real Madrid All-Time Top Scorer (450 goals)'
    ],
    themeColor: 'bg-blue-600',
    imageUrl: cr7RealMadrid
  },
  {
    id: 'juventus',
    years: '2018 — 2021',
    club: 'Juventus',
    appearances: 134,
    goals: 101,
    assists: 22,
    description: 'The Italian Adventure. Seeking a new challenge, Ronaldo transferred to Turin. He shattered Italian records, becoming the fastest player in Juventus history to reach 100 goals, and completed a clean sweep of all domestic trophies in three different major leagues.',
    achievements: [
      '2x Serie A Titles',
      '1x Serie A Footballer of the Year',
      '1x Capocannoniere (Serie A Top Scorer)',
      'Fastest Juventus player to 100 goals'
    ],
    themeColor: 'bg-zinc-800',
    imageUrl: cr7Juventus
  },
  {
    id: 'united_2',
    years: '2021 — 2022',
    club: 'Manchester United (Era 2)',
    appearances: 54,
    goals: 27,
    assists: 5,
    description: 'The Homecoming. An emotional return to Old Trafford captivated the football world. Ronaldo proved his evergreen class by finishing as United\'s top scorer for the season, providing legendary clutch Champions League group stage moments.',
    achievements: [
      'Club Top Scorer (24 goals in 21/22 season)',
      '2x Premier League Player of the Month'
    ],
    themeColor: 'bg-red-900',
    imageUrl: cr7ManUnited
  },
  {
    id: 'al_nassr',
    years: '2023 — Present',
    club: 'Al Nassr FC',
    appearances: 74,
    goals: 68,
    assists: 18,
    description: 'The Global Trailblazer. Continuing his legacy in Saudi Arabia, Ronaldo made global headlines. He sparked a massive wave of elite European players joining the league and secured his spot as the world\'s calendar-year top scorer in 2023 at age 38.',
    achievements: [
      'Arab Club Champions Cup (2023)',
      'World Top Scorer of Calendar Year 2023 (54 goals)',
      'Saudi Pro League Golden Boot (Record 35 goals in 23/24)'
    ],
    themeColor: 'bg-yellow-500',
    imageUrl: cr7AlNassr
  },
  {
    id: 'portugal',
    years: '2003 — Present',
    club: 'Portugal National Team',
    appearances: 212,
    goals: 130,
    assists: 45,
    description: 'The National Hero. Ronaldo\'s international career has been a masterclass in patriotism and longevity. He captained Portugal to their first-ever major trophy at Euro 2016 and became the highest male international goalscorer of all time.',
    achievements: [
      'UEFA European Championship (2016)',
      'UEFA Nations League (2019)',
      'All-Time Record International Goalscorer',
      'All-Time Record International Appearances'
    ],
    themeColor: 'bg-emerald-800',
    imageUrl: cr7Portugal
  }
];

export const trophiesData: Trophy[] = [
  {
    id: 'ballon_dor',
    name: 'Ballon d\'Or',
    count: 5,
    years: ['2008', '2013', '2014', '2016', '2017'],
    description: 'Awarded to the best individual player in world football. Ronaldo won five across his stints at Man United and Real Madrid.',
    icon: 'Award',
    importance: 'major',
    imageUrl: cr7BallonDor
  },
  {
    id: 'champions_league',
    name: 'UEFA Champions League',
    count: 5,
    years: ['2008', '2014', '2016', '2017', '2018'],
    description: 'The pinnacle of club football. Ronaldo became known as "Mr. Champions League" as the competition\'s all-time top scorer and first 5-time winner.',
    icon: 'Trophy',
    importance: 'major',
    imageUrl: uclTrophy
  },
  {
    id: 'euros',
    name: 'UEFA European Championship',
    count: 1,
    years: ['2016'],
    description: 'Portugal\'s historic first-ever major silverware. Ronaldo captained and inspired his team to victory in France.',
    icon: 'Globe',
    importance: 'major',
    imageUrl: cr7EuroTrophy
  },
  {
    id: 'golden_shoe',
    name: 'European Golden Shoe',
    count: 4,
    years: ['2008', '2011', '2014', '2015'],
    description: 'Given to the top goalscorer in European league football. Ronaldo is the first player to win the award in two different leagues.',
    icon: 'Zap',
    importance: 'major',
    imageUrl: goldenShoeTrophy
  },
  {
    id: 'league_titles',
    name: 'Domestic League Titles',
    count: 7,
    years: ['Premier League (x3)', 'La Liga (x2)', 'Serie A (x2)'],
    description: 'Dominated three of the toughest leagues in Europe: English Premier League, Spanish La Liga, and Italian Serie A.',
    icon: 'Shield',
    importance: 'minor',
    imageUrl: cr7RealMadrid
  },
  {
    id: 'nations_league',
    name: 'UEFA Nations League',
    count: 1,
    years: ['2019'],
    description: 'Ronaldo led Portugal to glory in the inaugural Nations League tournament on home soil.',
    icon: 'Milestone',
    importance: 'minor',
    imageUrl: nationsLeagueTrophy
  },
  {
    id: 'club_world_cup',
    name: 'FIFA Club World Cup',
    count: 4,
    years: ['2008', '2014', '2016', '2017'],
    description: 'Crowned as a world champion with both Manchester United and Real Madrid.',
    icon: 'Crown',
    importance: 'minor',
    imageUrl: cr7EuEstouAqui
  }
];

export const careerStats: CareerStat[] = [
  {
    label: 'Official Goals',
    value: 901,
    suffix: '',
    description: 'All-time highest goalscorer in football history.',
    icon: 'Goal'
  },
  {
    label: 'Appearances',
    value: 1237,
    suffix: '',
    description: 'Unmatched durability and physical dedication.',
    icon: 'Activity'
  },
  {
    label: 'Assists',
    value: 254,
    suffix: '',
    description: 'A prolific playmaker as well as a clinical finisher.',
    icon: 'Compass'
  },
  {
    label: 'UCL Goals',
    value: 140,
    suffix: '',
    description: 'All-time top goalscorer in UEFA Champions League history.',
    icon: 'TrendingUp'
  },
  {
    label: 'International Goals',
    value: 130,
    suffix: '',
    description: 'The highest ever recorded in men\'s international football.',
    icon: 'Flag'
  }
];

export const eraSkillsData: CareerEraSkill[] = [
  {
    era: 'Sporting Prodigy (2002-03)',
    description: 'Raw flair, exceptional trickery, and extreme pace. Lacked structural stamina and physical build.',
    skills: { pace: 95, finishing: 70, dribbling: 94, heading: 68, freekicks: 60, physique: 55 }
  },
  {
    era: 'United Powerhouse (2007-08)',
    description: 'Speed paired with lethal free kicks, rising aerial power, and elite dynamic playmaking.',
    skills: { pace: 96, finishing: 90, dribbling: 92, heading: 86, freekicks: 88, physique: 82 }
  },
  {
    era: 'Madrid Apex Predator (2013-14)',
    description: 'The absolute prime. Unbelievable pace, lethal efficiency in front of goal, and world-class physical athletic superiority.',
    skills: { pace: 94, finishing: 99, dribbling: 89, heading: 96, freekicks: 84, physique: 95 }
  },
  {
    era: 'Turin Target Man (2018-20)',
    description: 'Evolved into an intelligent box poacher with unrivaled heading leaps and penalty box positioning.',
    skills: { pace: 82, finishing: 94, dribbling: 78, heading: 98, freekicks: 70, physique: 88 }
  },
  {
    era: 'Al Nassr Veteran (2024-Present)',
    description: 'Masters of movement, supreme experience, maintaining extreme fitness and elite finishing instincts.',
    skills: { pace: 74, finishing: 92, dribbling: 72, heading: 91, freekicks: 75, physique: 80 }
  }
];
