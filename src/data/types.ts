// Core data types for the Crossword Gini Coefficient project

export interface Puzzle {
  puzzleId: string;
  date: string;
  year: number;
  decade: number;
  dayOfWeek: DayOfWeek;
  constructor: string;
}

export interface Entry {
  entryId: string;
  puzzleId: string;
  answer: string;
  length: number;
  isTheme: boolean;
  category: EntryCategory;
}

export interface AnswerFrequency {
  answer: string;
  count: number;
  year?: number;
  decade?: number;
  dayOfWeek?: DayOfWeek;
}

export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export type EntryCategory = 'generic' | 'proper_noun' | 'abbreviation' | 'place' | 'unknown';

export interface InequalityMetrics {
  gini: number;
  hhi: number;  // Herfindahl-Hirschman Index
  topKShare: { k: number; share: number }[];
  totalEntries: number;
  uniqueAnswers: number;
}

export interface LorenzPoint {
  x: number;  // Cumulative share of unique answers
  y: number;  // Cumulative share of occurrences
}

export interface FilterOptions {
  yearRange?: [number, number];
  decade?: number;
  dayOfWeek?: DayOfWeek;
  category?: EntryCategory;
  minLength?: number;
  maxLength?: number;
  isTheme?: boolean;
}

export interface ComparisonResult {
  label1: string;
  label2: string;
  metrics1: InequalityMetrics;
  metrics2: InequalityMetrics;
  lorenz1: LorenzPoint[];
  lorenz2: LorenzPoint[];
}

// Editorial eras in NYT crossword history
export interface EditorialEra {
  name: string;
  editor: string;
  startYear: number;
  endYear: number;
  description: string;
}

export const EDITORIAL_ERAS: EditorialEra[] = [
  {
    name: 'Maleska Era',
    editor: 'Eugene T. Maleska',
    startYear: 1977,
    endYear: 1993,
    description: 'Known for classical references and challenging vocabulary'
  },
  {
    name: 'Shortz Era (Early)',
    editor: 'Will Shortz',
    startYear: 1993,
    endYear: 2005,
    description: 'Introduced more contemporary references and playfulness'
  },
  {
    name: 'Shortz Era (Modern)',
    editor: 'Will Shortz',
    startYear: 2005,
    endYear: 2025,
    description: 'Emphasis on diversity of constructors and contemporary culture'
  }
];

export const DAYS_OF_WEEK: DayOfWeek[] = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
];
