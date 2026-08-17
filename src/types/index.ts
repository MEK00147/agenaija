export interface DateParts {
  year: number;
  month: number; // 1-12
  day: number;   // 1-31
}

export interface AgeResult {
  birthDate: DateParts;
  referenceDate: DateParts;
  years: number;
  months: number;
  days: number;
  ageAtLastBirthday: number;
  isBirthdayToday: boolean;
  birthWeekday: string;
  formattedBirthDate: string;
  formattedReferenceDate: string;
  totalDays: number;
  totalWeeks: number;
  totalMonths: number;
  estimatedHours: number;
  estimatedMinutes: number;
  estimatedSeconds: number;
  starSign: ZodiacSign;
  holidayMatch?: NigerianHoliday | null;
  ageCategory: AgeCategory;
}

export interface NextBirthdayResult {
  date: DateParts;
  formattedDate: string;
  daysToGo: number;
  turningAge: number;
  isToday: boolean;
  progressPercent: number;
  todayTurningAge?: number;
}

export interface Milestone {
  age: number;
  title: string;
  subtitle?: string;
  date: DateParts;
  formattedDate: string;
  status: 'PASSED' | 'CURRENT' | 'UPCOMING';
  diffText: string;
}

export interface ZodiacSign {
  name: string;
  symbol: string;
  dates: string;
  element: string;
  iconName: string;
}

export interface NigerianHoliday {
  name: string;
  dateStr: string; // e.g. "12/06" or specific year
  description: string;
  type: 'National' | 'Religious' | 'Civic';
}

export interface AgeCategory {
  category: string;
  label: string;
  description: string;
  disclaimer: string;
}

export type ThemeMode = 'light' | 'dark' | 'system';
