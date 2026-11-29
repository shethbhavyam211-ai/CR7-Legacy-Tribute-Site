export interface AuraMoment {
  id: string;
  title: string;
  quote: string;
  location: string;
  date: string;
  image: string;
  auraLevel: string;
  context: string;
  goosebumpFactor: string;
  soundEffectText: string;
}

export interface ClubTimelineItem {
  id: string;
  years: string;
  club: string;
  appearances: number;
  goals: number;
  assists: number;
  description: string;
  achievements: string[];
  themeColor: string; // Tailwind class
  logoUrl?: string;
  imageUrl?: string;
}

export interface Trophy {
  id: string;
  name: string;
  count: number;
  years: string[];
  description: string;
  icon: string; // Name of Lucide icon
  importance: 'major' | 'minor';
  imageUrl?: string;
}

export interface GoalFormMoment {
  id: string;
  title: string;
  subtitle: string;
  category: 'Acrobatic' | 'Freekick' | 'Header' | 'Long Shot' | 'Achievement';
  image: string;
  matchInfo: string;
  date: string;
  metric: string;
  metricLabel: string;
  description: string;
  keyStats: { label: string; value: string }[];
}

export interface CareerStat {
  label: string;
  value: number;
  suffix: string;
  description: string;
  icon: string;
}

export interface FanTribute {
  id: string;
  name: string;
  message: string;
  country: string;
  clubSupported: string;
  timestamp: number;
  likes: number;
}

export interface SkillAttribute {
  subject: string;
  value: number;
  fullMark: number;
}

export interface CareerEraSkill {
  era: string;
  description: string;
  skills: {
    pace: number;
    finishing: number;
    dribbling: number;
    heading: number;
    freekicks: number;
    physique: number;
  };
}
