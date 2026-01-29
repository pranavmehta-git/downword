// Sample crossword data simulating XWordInfo patterns
// This generates realistic frequency distributions for analysis

import type { AnswerFrequency, EntryCategory, DayOfWeek } from './types';
import { DAYS_OF_WEEK } from './types';

// Common crossword fill (crosswordese) - appears very frequently
const COMMON_FILL: { answer: string; baseFrequency: number; category: EntryCategory }[] = [
  // 3-letter words (most common)
  { answer: 'ERA', baseFrequency: 2500, category: 'generic' },
  { answer: 'ORE', baseFrequency: 2400, category: 'generic' },
  { answer: 'ALE', baseFrequency: 2300, category: 'generic' },
  { answer: 'ERE', baseFrequency: 2200, category: 'generic' },
  { answer: 'EEL', baseFrequency: 2100, category: 'generic' },
  { answer: 'ENE', baseFrequency: 2000, category: 'abbreviation' },
  { answer: 'ESE', baseFrequency: 1950, category: 'abbreviation' },
  { answer: 'SSE', baseFrequency: 1900, category: 'abbreviation' },
  { answer: 'ETA', baseFrequency: 1850, category: 'generic' },
  { answer: 'TEA', baseFrequency: 1800, category: 'generic' },
  { answer: 'OAR', baseFrequency: 1750, category: 'generic' },
  { answer: 'OLE', baseFrequency: 1700, category: 'generic' },
  { answer: 'APE', baseFrequency: 1650, category: 'generic' },
  { answer: 'AWE', baseFrequency: 1600, category: 'generic' },
  { answer: 'IRE', baseFrequency: 1550, category: 'generic' },
  { answer: 'ONE', baseFrequency: 1500, category: 'generic' },
  { answer: 'ACE', baseFrequency: 1450, category: 'generic' },
  { answer: 'AGE', baseFrequency: 1400, category: 'generic' },
  { answer: 'EWE', baseFrequency: 1350, category: 'generic' },
  { answer: 'ASH', baseFrequency: 1300, category: 'generic' },

  // 4-letter words
  { answer: 'AREA', baseFrequency: 1800, category: 'generic' },
  { answer: 'ARIA', baseFrequency: 1700, category: 'generic' },
  { answer: 'ALOE', baseFrequency: 1650, category: 'generic' },
  { answer: 'ASEA', baseFrequency: 1500, category: 'generic' },
  { answer: 'EDEN', baseFrequency: 1400, category: 'place' },
  { answer: 'OLEO', baseFrequency: 1350, category: 'generic' },
  { answer: 'EPEE', baseFrequency: 1300, category: 'generic' },
  { answer: 'ANTE', baseFrequency: 1250, category: 'generic' },
  { answer: 'EIRE', baseFrequency: 1200, category: 'place' },
  { answer: 'AERO', baseFrequency: 1150, category: 'generic' },
  { answer: 'OREO', baseFrequency: 1100, category: 'proper_noun' },
  { answer: 'NENE', baseFrequency: 1050, category: 'generic' },
  { answer: 'OSLO', baseFrequency: 1000, category: 'place' },
  { answer: 'ATOP', baseFrequency: 950, category: 'generic' },
  { answer: 'EMIT', baseFrequency: 900, category: 'generic' },
  { answer: 'IDEA', baseFrequency: 880, category: 'generic' },
  { answer: 'EASE', baseFrequency: 860, category: 'generic' },
  { answer: 'OMIT', baseFrequency: 840, category: 'generic' },
  { answer: 'EDIT', baseFrequency: 820, category: 'generic' },
  { answer: 'ERGO', baseFrequency: 800, category: 'generic' },

  // 5-letter words
  { answer: 'SEIZE', baseFrequency: 600, category: 'generic' },
  { answer: 'ELATE', baseFrequency: 580, category: 'generic' },
  { answer: 'EERIE', baseFrequency: 560, category: 'generic' },
  { answer: 'OPERA', baseFrequency: 540, category: 'generic' },
  { answer: 'ASSET', baseFrequency: 520, category: 'generic' },
  { answer: 'ONSET', baseFrequency: 500, category: 'generic' },
  { answer: 'EASEL', baseFrequency: 480, category: 'generic' },
  { answer: 'ADORE', baseFrequency: 460, category: 'generic' },
  { answer: 'ELITE', baseFrequency: 440, category: 'generic' },
  { answer: 'EAGER', baseFrequency: 420, category: 'generic' },
];

// Proper nouns - names that appear in crosswords
const PROPER_NOUNS: { answer: string; baseFrequency: number }[] = [
  { answer: 'CHER', baseFrequency: 450 },
  { answer: 'ETTA', baseFrequency: 420 },
  { answer: 'ESAI', baseFrequency: 400 },
  { answer: 'OPRAH', baseFrequency: 380 },
  { answer: 'ELVIS', baseFrequency: 360 },
  { answer: 'ADELE', baseFrequency: 340 },
  { answer: 'OBAMA', baseFrequency: 320 },
  { answer: 'ELENA', baseFrequency: 300 },
  { answer: 'ALEC', baseFrequency: 290 },
  { answer: 'ENYA', baseFrequency: 280 },
  { answer: 'ERMA', baseFrequency: 270 },
  { answer: 'ARLO', baseFrequency: 260 },
  { answer: 'LENA', baseFrequency: 250 },
  { answer: 'ODIE', baseFrequency: 240 },
  { answer: 'TERI', baseFrequency: 230 },
  { answer: 'NORA', baseFrequency: 220 },
  { answer: 'EMMA', baseFrequency: 210 },
  { answer: 'ANNA', baseFrequency: 205 },
  { answer: 'ABEL', baseFrequency: 200 },
  { answer: 'ADAM', baseFrequency: 195 },
];

// Places that appear frequently
const PLACES: { answer: string; baseFrequency: number }[] = [
  { answer: 'ASIA', baseFrequency: 550 },
  { answer: 'ERIE', baseFrequency: 800 },
  { answer: 'URAL', baseFrequency: 400 },
  { answer: 'IOWA', baseFrequency: 380 },
  { answer: 'OHIO', baseFrequency: 360 },
  { answer: 'UTAH', baseFrequency: 350 },
  { answer: 'PERU', baseFrequency: 340 },
  { answer: 'ROME', baseFrequency: 330 },
  { answer: 'OMAN', baseFrequency: 320 },
  { answer: 'LAOS', baseFrequency: 310 },
  { answer: 'MALI', baseFrequency: 300 },
  { answer: 'NILE', baseFrequency: 290 },
  { answer: 'ALPS', baseFrequency: 280 },
  { answer: 'ELBA', baseFrequency: 270 },
  { answer: 'ETNA', baseFrequency: 500 },
];

// Long tail - less common answers
const LONG_TAIL_GENERIC: string[] = [
  'QUAFF', 'ZESTY', 'FJORD', 'LYMPH', 'WALTZ', 'GLYPH', 'JUMBO', 'NEXUS',
  'PROXY', 'VODKA', 'KAYAK', 'ZILCH', 'MAIZE', 'GAUZE', 'JAZZY', 'FIZZY',
  'BUZZY', 'FUZZY', 'PIZZA', 'PLAZA', 'OZONE', 'AZURE', 'PRIZE', 'FROZE',
  'ADORN', 'BLAZE', 'CRAZE', 'DAZED', 'DOZEN', 'FROZE', 'GLAZE', 'HAZEL',
  'KAZOO', 'RAZOR', 'SEIZE', 'TIZZY', 'WIZEN', 'AMAZE', 'BLITZ', 'TOPAZ',
  'CAPRI', 'DELHI', 'EMBER', 'FIORD', 'GENRE', 'HUMID', 'IMPLY', 'JOUST',
  'KNELT', 'LUCID', 'MULCH', 'NOTCH', 'PLUSH', 'QUALM', 'REIGN', 'SHAWL',
  'THYME', 'USURP', 'VERGE', 'WHELP', 'YIELD', 'ZEBRA', 'ABODE', 'BLOOM',
  'CRAVE', 'DWELT', 'EVOKE', 'FLAIR', 'GRASP', 'HONOR', 'IRONY', 'JELLY',
  'KOALA', 'LEMON', 'MELON', 'NICHE', 'OLIVE', 'PEACH', 'QUILT', 'ROAST',
];

// Generate data for a specific decade with variance
function generateDecadeData(
  decade: number,
  varianceFactor: number = 1.0
): AnswerFrequency[] {
  const frequencies: AnswerFrequency[] = [];

  // Add common fill with time-based variance
  COMMON_FILL.forEach(item => {
    const adjustedFreq = Math.round(
      item.baseFrequency * varianceFactor * (0.8 + Math.random() * 0.4)
    );
    frequencies.push({
      answer: item.answer,
      count: adjustedFreq,
      decade,
    });
  });

  // Add proper nouns
  PROPER_NOUNS.forEach(item => {
    const adjustedFreq = Math.round(
      item.baseFrequency * varianceFactor * (0.6 + Math.random() * 0.8)
    );
    frequencies.push({
      answer: item.answer,
      count: adjustedFreq,
      decade,
    });
  });

  // Add places
  PLACES.forEach(item => {
    const adjustedFreq = Math.round(
      item.baseFrequency * varianceFactor * (0.7 + Math.random() * 0.6)
    );
    frequencies.push({
      answer: item.answer,
      count: adjustedFreq,
      decade,
    });
  });

  // Add long tail with low frequencies
  LONG_TAIL_GENERIC.forEach(answer => {
    const freq = Math.round((5 + Math.random() * 30) * varianceFactor);
    frequencies.push({
      answer,
      count: freq,
      decade,
    });
  });

  return frequencies;
}

// Generate data for day of week
function generateDayData(
  day: DayOfWeek,
  concentrationFactor: number = 1.0
): AnswerFrequency[] {
  const frequencies: AnswerFrequency[] = [];

  // Monday puzzles are easiest - more common fill
  // Saturday puzzles are hardest - more diverse vocabulary

  COMMON_FILL.forEach(item => {
    const adjustedFreq = Math.round(
      item.baseFrequency * concentrationFactor * (0.8 + Math.random() * 0.4)
    );
    frequencies.push({
      answer: item.answer,
      count: adjustedFreq,
      dayOfWeek: day,
    });
  });

  PROPER_NOUNS.forEach(item => {
    const adjustedFreq = Math.round(
      item.baseFrequency * concentrationFactor * (0.6 + Math.random() * 0.8)
    );
    frequencies.push({
      answer: item.answer,
      count: adjustedFreq,
      dayOfWeek: day,
    });
  });

  PLACES.forEach(item => {
    const adjustedFreq = Math.round(
      item.baseFrequency * concentrationFactor * (0.7 + Math.random() * 0.6)
    );
    frequencies.push({
      answer: item.answer,
      count: adjustedFreq,
      dayOfWeek: day,
    });
  });

  // Long tail is relatively larger for harder puzzles
  const longTailMultiplier = 1 / concentrationFactor;
  LONG_TAIL_GENERIC.forEach(answer => {
    const freq = Math.round((5 + Math.random() * 30) * longTailMultiplier);
    frequencies.push({
      answer,
      count: freq,
      dayOfWeek: day,
    });
  });

  return frequencies;
}

// Pre-generated dataset
export const DECADE_DATA: Record<number, AnswerFrequency[]> = {
  1980: generateDecadeData(1980, 0.85),  // Maleska era - more concentrated
  1990: generateDecadeData(1990, 0.90),
  2000: generateDecadeData(2000, 1.00),  // Early Shortz era
  2010: generateDecadeData(2010, 1.10),  // More diverse
  2020: generateDecadeData(2020, 1.15),  // Most diverse
};

// Day of week concentration factors (Monday=1.3, Sat=0.7)
const DAY_CONCENTRATION: Record<DayOfWeek, number> = {
  'Monday': 1.3,
  'Tuesday': 1.2,
  'Wednesday': 1.1,
  'Thursday': 1.0,
  'Friday': 0.9,
  'Saturday': 0.75,
  'Sunday': 0.95,  // Sunday is medium difficulty but larger grid
};

export const DAY_DATA: Record<DayOfWeek, AnswerFrequency[]> = DAYS_OF_WEEK.reduce(
  (acc, day) => {
    acc[day] = generateDayData(day, DAY_CONCENTRATION[day]);
    return acc;
  },
  {} as Record<DayOfWeek, AnswerFrequency[]>
);

// Get categorized answer lookup
export function getAnswerCategory(answer: string): EntryCategory {
  const upperAnswer = answer.toUpperCase();

  const found = COMMON_FILL.find(item => item.answer === upperAnswer);
  if (found) return found.category;

  if (PROPER_NOUNS.some(item => item.answer === upperAnswer)) return 'proper_noun';
  if (PLACES.some(item => item.answer === upperAnswer)) return 'place';

  // Check for likely abbreviations (all caps, 3 letters, contains direction letters)
  if (upperAnswer.length === 3 && /^[NESW]{3}$/.test(upperAnswer)) return 'abbreviation';

  return 'generic';
}

// Aggregate all data for global analysis
export function getAllFrequencies(): AnswerFrequency[] {
  const combined = new Map<string, number>();

  Object.values(DECADE_DATA).forEach(decadeFreqs => {
    decadeFreqs.forEach(({ answer, count }) => {
      combined.set(answer, (combined.get(answer) || 0) + count);
    });
  });

  return Array.from(combined.entries())
    .map(([answer, count]) => ({ answer, count }))
    .sort((a, b) => b.count - a.count);
}

// Get category-specific frequencies
export function getFrequenciesByCategory(category: EntryCategory): AnswerFrequency[] {
  return getAllFrequencies().filter(
    freq => getAnswerCategory(freq.answer) === category
  );
}
