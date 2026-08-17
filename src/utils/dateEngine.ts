import { DateParts, AgeResult, NextBirthdayResult, Milestone, ZodiacSign, NigerianHoliday, AgeCategory } from '../types';

/**
 * Checks if a given year is a leap year in the Gregorian calendar.
 */
export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Returns the exact number of days in a given month (1-indexed: 1 = Jan, 12 = Dec).
 */
export function getDaysInMonth(year: number, month: number): number {
  if (month === 2) {
    return isLeapYear(year) ? 29 : 28;
  }
  if ([4, 6, 9, 11].includes(month)) {
    return 30;
  }
  return 31;
}

/**
 * Compare two dates: returns -1 if a < b, 1 if a > b, 0 if equal.
 */
export function compareDates(a: DateParts, b: DateParts): number {
  if (a.year !== b.year) return a.year < b.year ? -1 : 1;
  if (a.month !== b.month) return a.month < b.month ? -1 : 1;
  if (a.day !== b.day) return a.day < b.day ? -1 : 1;
  return 0;
}

/**
 * Validates a date.
 */
export function validateDateParts(day: number, month: number, year: number): { isValid: boolean; error?: string } {
  if (isNaN(day) || isNaN(month) || isNaN(year)) {
    return { isValid: false, error: 'Please enter a complete date of birth.' };
  }
  if (year < 1850 || year > 2200) {
    return { isValid: false, error: 'Please enter a realistic 4-digit year.' };
  }
  if (month < 1 || month > 12) {
    return { isValid: false, error: 'Month must be between 01 and 12.' };
  }
  const maxDays = getDaysInMonth(year, month);
  if (day < 1 || day > maxDays) {
    if (month === 2 && day === 29 && !isLeapYear(year)) {
      return { isValid: false, error: `${year} is not a leap year. February only had 28 days.` };
    }
    return { isValid: false, error: "That date doesn't exist. Please check your entry." };
  }
  return { isValid: true };
}

/**
 * Validates a raw user input string for Date of Birth.
 */
export function validateDobInput(rawStr: string): { isValid: boolean; error?: string; dateParts?: DateParts } {
  if (!rawStr || !rawStr.trim()) {
    return { isValid: false, error: 'Please enter your complete date of birth.' };
  }
  const trimmed = rawStr.trim();
  if (/[^\d\/\-\.]/.test(trimmed)) {
    return { isValid: false, error: 'Please enter numbers only in DD/MM/YYYY format.' };
  }

  // Parse DD/MM/YYYY
  const dmyMatch = trimmed.match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{1,4})$/);
  if (!dmyMatch) {
    return { isValid: false, error: 'Please enter a complete date in DD/MM/YYYY format.' };
  }

  const day = parseInt(dmyMatch[1], 10);
  const month = parseInt(dmyMatch[2], 10);
  const year = parseInt(dmyMatch[3], 10);

  if (dmyMatch[3].length !== 4) {
    return { isValid: false, error: 'Please enter a 4-digit year in DD/MM/YYYY format.' };
  }

  if (month < 1 || month > 12) {
    return { isValid: false, error: 'Month must be between 01 and 12.' };
  }

  const maxDays = getDaysInMonth(year, month);
  if (day < 1 || day > maxDays) {
    return { isValid: false, error: "That date doesn't exist. Please check your entry." };
  }

  const dateParts: DateParts = { day, month, year };
  const today = getTodayInLagos();
  const comp = compareDates(dateParts, today);

  if (comp === 0) {
    return { isValid: false, error: 'Your date of birth cannot be today or a future date.' };
  }
  if (comp > 0) {
    return { isValid: false, error: 'Your date of birth cannot be in the future.' };
  }

  return { isValid: true, dateParts };
}

/**
 * Parses DD/MM/YYYY or YYYY-MM-DD string into DateParts.
 */
export function parseDateString(str: string): DateParts | null {
  if (!str) return null;
  const trimmed = str.trim();

  // Check DD/MM/YYYY or DD-MM-YYYY
  const dmyMatch = trimmed.match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{4})$/);
  if (dmyMatch) {
    const day = parseInt(dmyMatch[1], 10);
    const month = parseInt(dmyMatch[2], 10);
    const year = parseInt(dmyMatch[3], 10);
    const valid = validateDateParts(day, month, year);
    if (valid.isValid) return { day, month, year };
    return null;
  }

  // Check ISO format YYYY-MM-DD
  const isoMatch = trimmed.match(/^(\d{4})[\/\-\.](\d{1,2})[\/\-\.](\d{1,2})$/);
  if (isoMatch) {
    const year = parseInt(isoMatch[1], 10);
    const month = parseInt(isoMatch[2], 10);
    const day = parseInt(isoMatch[3], 10);
    const valid = validateDateParts(day, month, year);
    if (valid.isValid) return { day, month, year };
    return null;
  }

  return null;
}

/**
 * Formats DateParts as DD/MM/YYYY
 */
export function formatDateDMY(d: DateParts): string {
  const day = d.day.toString().padStart(2, '0');
  const month = d.month.toString().padStart(2, '0');
  return `${day}/${month}/${d.year}`;
}

/**
 * Formats DateParts as standard ISO YYYY-MM-DD for native <input type="date">
 */
export function formatDateISO(d: DateParts): string {
  const day = d.day.toString().padStart(2, '0');
  const month = d.month.toString().padStart(2, '0');
  return `${d.year}-${month}-${day}`;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const WEEKDAY_NAMES = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
];

/**
 * Returns formatted string like "Tuesday, 14 January 2002"
 */
export function formatLongDate(d: DateParts, includeWeekday: boolean = true): string {
  const weekday = getDayOfWeek(d);
  const monthName = MONTH_NAMES[d.month - 1];
  if (includeWeekday) {
    return `${weekday}, ${d.day} ${monthName} ${d.year}`;
  }
  return `${d.day} ${monthName} ${d.year}`;
}

/**
 * Calculates day of the week using standard Zeller's congruence / Gregorian UTC.
 */
export function getDayOfWeek(d: DateParts): string {
  const date = new Date(Date.UTC(d.year, d.month - 1, d.day));
  const dayIndex = date.getUTCDay();
  return WEEKDAY_NAMES[dayIndex];
}

/**
 * Gets the current date in Nigeria (Africa/Lagos) timezone.
 */
export function getTodayInLagos(): DateParts {
  const now = new Date();
  const lagosFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Lagos',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  });
  const parts = lagosFormatter.formatToParts(now);
  const day = parseInt(parts.find(p => p.type === 'day')?.value || '1', 10);
  const month = parseInt(parts.find(p => p.type === 'month')?.value || '1', 10);
  const year = parseInt(parts.find(p => p.type === 'year')?.value || '2026', 10);

  return { day, month, year };
}

/**
 * Calculates exact calendar age between birthDate and referenceDate.
 * Pure calendar arithmetic without millisecond approximations.
 */
export function calculateAge(birth: DateParts, ref: DateParts): AgeResult {
  let years = ref.year - birth.year;
  let months = ref.month - birth.month;
  let days = ref.day - birth.day;

  if (days < 0) {
    // Borrow days from the preceding month of reference date
    const prevMonth = ref.month === 1 ? 12 : ref.month - 1;
    const prevYear = ref.month === 1 ? ref.year - 1 : ref.year;
    const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);
    days += daysInPrevMonth;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  // Age at last birthday
  let ageAtLastBirthday = ref.year - birth.year;
  if (ref.month < birth.month || (ref.month === birth.month && ref.day < birth.day)) {
    ageAtLastBirthday -= 1;
  }
  if (ageAtLastBirthday < 0) ageAtLastBirthday = 0;

  // Is birthday today
  const isBirthdayToday = (birth.month === ref.month && birth.day === ref.day) ||
    (birth.month === 2 && birth.day === 29 && ref.month === 2 && ref.day === 28 && !isLeapYear(ref.year));

  // Exact days calculation via UTC midnight difference
  const utcBirth = Date.UTC(birth.year, birth.month - 1, birth.day);
  const utcRef = Date.UTC(ref.year, ref.month - 1, ref.day);
  const diffMs = Math.max(0, utcRef - utcBirth);
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = years * 12 + months;

  const estimatedHours = totalDays * 24;
  const estimatedMinutes = estimatedHours * 60;
  const estimatedSeconds = estimatedMinutes * 60;

  const starSign = getZodiacSign(birth);
  const holidayMatch = getNigerianHoliday(birth);
  const ageCategory = getAgeCategory(years);

  return {
    birthDate: birth,
    referenceDate: ref,
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
    ageAtLastBirthday,
    isBirthdayToday,
    birthWeekday: getDayOfWeek(birth),
    formattedBirthDate: formatLongDate(birth),
    formattedReferenceDate: formatLongDate(ref),
    totalDays,
    totalWeeks,
    totalMonths,
    estimatedHours,
    estimatedMinutes,
    estimatedSeconds,
    starSign,
    holidayMatch,
    ageCategory
  };
}

/**
 * Calculates next birthday countdown and details.
 */
export function calculateNextBirthday(birth: DateParts, ref: DateParts): NextBirthdayResult {
  const is29Feb = birth.month === 2 && birth.day === 29;

  // Determine birthday date in ref year
  let bDayInRefYear = birth.day;
  if (is29Feb && !isLeapYear(ref.year)) {
    bDayInRefYear = 28; // Standard observed celebration in non-leap years
  }

  const thisYearBday: DateParts = {
    year: ref.year,
    month: birth.month,
    day: bDayInRefYear
  };

  const comp = compareDates(thisYearBday, ref);
  const isToday = comp === 0;
  const todayTurningAge = isToday ? ref.year - birth.year : undefined;

  let nextBdayYear = ref.year;
  if (comp <= 0) {
    // If passed this year or is today, next upcoming birthday is in next year
    nextBdayYear = ref.year + 1;
  }

  let nextBdayDay = birth.day;
  if (is29Feb && !isLeapYear(nextBdayYear)) {
    nextBdayDay = 28;
  }

  const nextBdayDate: DateParts = {
    year: nextBdayYear,
    month: birth.month,
    day: nextBdayDay
  };

  const turningAge = isToday ? (todayTurningAge || ref.year - birth.year) : (nextBdayYear - birth.year);

  // Days to go
  const utcRef = Date.UTC(ref.year, ref.month - 1, ref.day);
  const utcNext = Date.UTC(nextBdayDate.year, nextBdayDate.month - 1, nextBdayDate.day);
  const daysToGo = Math.max(0, Math.round((utcNext - utcRef) / (1000 * 60 * 60 * 24)));

  // Progress through current birthday year
  let prevBdayYear = nextBdayYear - 1;
  let prevBdayDay = birth.day;
  if (is29Feb && !isLeapYear(prevBdayYear)) prevBdayDay = 28;
  const utcPrev = Date.UTC(prevBdayYear, birth.month - 1, prevBdayDay);

  const totalYearDays = Math.max(1, Math.round((utcNext - utcPrev) / (1000 * 60 * 60 * 24)));
  const daysElapsed = Math.max(0, Math.round((utcRef - utcPrev) / (1000 * 60 * 60 * 24)));
  const progressPercent = isToday ? 100 : Math.min(100, Math.max(0, Math.round((daysElapsed / totalYearDays) * 100)));

  return {
    date: nextBdayDate,
    formattedDate: formatLongDate(nextBdayDate, false),
    daysToGo,
    turningAge,
    isToday,
    progressPercent,
    todayTurningAge
  };
}

/**
 * Computes life milestones for standard landmark ages.
 */
export function calculateMilestones(birth: DateParts, ref: DateParts): Milestone[] {
  const milestoneAges = [
    { age: 18, title: 'Adulthood & Civic Rights', subtitle: 'Legal voting age in Nigeria & statutory adult status' },
    { age: 21, title: 'Full Legal Independence', subtitle: 'Key global milestone for full adulthood privileges' },
    { age: 25, title: 'Quarter Century', subtitle: 'Career foundation & independent life development' },
    { age: 30, title: 'Entering the Thirties', subtitle: 'NYSC mobilization eligibility limit in Nigeria' },
    { age: 40, title: 'Life Begins at Forty', subtitle: 'Peak career leadership & family stability' },
    { age: 50, title: 'Golden Jubilee (50 Years)', subtitle: 'Half a century of life accomplishments' },
    { age: 60, title: 'Diamond Milestone & Retirement', subtitle: 'Statutory public service retirement milestone' },
    { age: 70, title: 'Platinum Age (70 Years)', subtitle: 'Honoured elder statesman era' },
    { age: 80, title: 'Octogenarian Landmark', subtitle: 'Celebrating eight decades of wisdom' },
    { age: 90, title: 'Nonagenarian Blessing', subtitle: 'Nine inspiring decades of history' },
    { age: 100, title: 'Centenarian Century', subtitle: 'A full century of living legacy' },
  ];

  return milestoneAges.map(item => {
    const targetYear = birth.year + item.age;
    let day = birth.day;
    if (birth.month === 2 && birth.day === 29 && !isLeapYear(targetYear)) {
      day = 28;
    }
    const mDate: DateParts = { year: targetYear, month: birth.month, day };
    const comp = compareDates(mDate, ref);

    let status: 'PASSED' | 'CURRENT' | 'UPCOMING';
    let diffText = '';

    if (comp < 0) {
      status = 'PASSED';
      const ageDiff = calculateAge(mDate, ref);
      diffText = `${ageDiff.years > 0 ? `${ageDiff.years}y ` : ''}${ageDiff.months}m ago`;
    } else if (comp === 0) {
      status = 'CURRENT';
      diffText = 'Today!';
    } else {
      status = 'UPCOMING';
      const ageDiff = calculateAge(ref, mDate);
      diffText = `${ageDiff.years > 0 ? `${ageDiff.years}y ` : ''}${ageDiff.months}m away`;
    }

    return {
      age: item.age,
      title: item.title,
      subtitle: item.subtitle,
      date: mDate,
      formattedDate: formatLongDate(mDate, false),
      status,
      diffText
    };
  });
}

/**
 * Calculates Zodiac sign from birth month and day.
 */
export function getZodiacSign(d: DateParts): ZodiacSign {
  const { month, day } = d;
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
    return { name: 'Aries', symbol: '♈', dates: '21 Mar – 19 Apr', element: 'Fire', iconName: 'Flame' };
  }
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
    return { name: 'Taurus', symbol: '♉', dates: '20 Apr – 20 May', element: 'Earth', iconName: 'Mountain' };
  }
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
    return { name: 'Gemini', symbol: '♊', dates: '21 May – 20 Jun', element: 'Air', iconName: 'Wind' };
  }
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
    return { name: 'Cancer', symbol: '♋', dates: '21 Jun – 22 Jul', element: 'Water', iconName: 'Waves' };
  }
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
    return { name: 'Leo', symbol: '♌', dates: '23 Jul – 22 Aug', element: 'Fire', iconName: 'Sun' };
  }
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
    return { name: 'Virgo', symbol: '♍', dates: '23 Aug – 22 Sep', element: 'Earth', iconName: 'Sparkles' };
  }
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
    return { name: 'Libra', symbol: '♎', dates: '23 Sep – 22 Oct', element: 'Air', iconName: 'Scale' };
  }
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
    return { name: 'Scorpio', symbol: '♏', dates: '23 Oct – 21 Nov', element: 'Water', iconName: 'Compass' };
  }
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
    return { name: 'Sagittarius', symbol: '♐', dates: '22 Nov – 21 Dec', element: 'Fire', iconName: 'Target' };
  }
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
    return { name: 'Capricorn', symbol: '♑', dates: '22 Dec – 19 Jan', element: 'Earth', iconName: 'Shield' };
  }
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
    return { name: 'Aquarius', symbol: '♒', dates: '20 Jan – 18 Feb', element: 'Air', iconName: 'CloudRain' };
  }
  return { name: 'Pisces', symbol: '♓', dates: '19 Feb – 20 Mar', element: 'Water', iconName: 'Droplets' };
}

/**
 * Known Nigerian fixed public holidays (by day & month).
 */
const NIGERIAN_FIXED_HOLIDAYS: Record<string, NigerianHoliday> = {
  '01/01': { name: "New Year's Day", dateStr: '1 January', description: 'National public holiday marking the beginning of the year', type: 'National' },
  '01/05': { name: "Workers' Day / May Day", dateStr: '1 May', description: 'National holiday honouring workers across all sectors in Nigeria', type: 'National' },
  '27/05': { name: "Children's Day", dateStr: '27 May', description: 'National celebration dedicated to the welfare and rights of Nigerian children', type: 'Civic' },
  '12/06': { name: 'Democracy Day', dateStr: '12 June', description: 'National holiday commemorating the return to democracy and the June 12, 1993 election', type: 'National' },
  '01/10': { name: 'Independence Day', dateStr: '1 October', description: 'National celebration commemorating Nigerian independence from British rule in 1960', type: 'National' },
  '25/12': { name: 'Christmas Day', dateStr: '25 December', description: 'Christian holiday celebrating the birth of Jesus Christ', type: 'Religious' },
  '26/12': { name: 'Boxing Day', dateStr: '26 December', description: 'National public holiday following Christmas Day', type: 'National' },
};

/**
 * Checks if the birth date matches a recognized Nigerian fixed public holiday.
 */
export function getNigerianHoliday(d: DateParts): NigerianHoliday | null {
  const key = `${d.day.toString().padStart(2, '0')}/${d.month.toString().padStart(2, '0')}`;
  return NIGERIAN_FIXED_HOLIDAYS[key] || null;
}

/**
 * Returns descriptive general age category with clear official disclaimer.
 */
export function getAgeCategory(years: number): AgeCategory {
  if (years < 1) {
    return {
      category: 'Infant',
      label: 'Infant / Baby',
      description: 'Under 1 year of age',
      disclaimer: 'General developmental reference.'
    };
  }
  if (years < 13) {
    return {
      category: 'Child',
      label: 'Child',
      description: 'Primary/junior developmental stage',
      disclaimer: 'School admission and youth programmes vary by institution.'
    };
  }
  if (years < 18) {
    return {
      category: 'Teenager / Minor',
      label: 'Adolescent (13–17)',
      description: 'Secondary education and transitional youth',
      disclaimer: 'Under statutory Nigerian age of majority (18 years).'
    };
  }
  if (years < 30) {
    return {
      category: 'Young Adult',
      label: 'Young Adult (18–29)',
      description: 'Full legal adulthood & eligible for NYSC mobilization in Nigeria',
      disclaimer: 'Requirements may vary by law, institution, service, or application. Verify official requirements.'
    };
  }
  if (years < 60) {
    return {
      category: 'Adult',
      label: 'Adult (30–59)',
      description: 'Core working and professional life stage',
      disclaimer: 'Requirements may vary by institution, pension scheme, or employer.'
    };
  }
  return {
    category: 'Senior Citizen',
    label: 'Senior Citizen (60+)',
    description: 'Golden era & statutory public service pension milestone',
    disclaimer: 'Retirement age rules depend on employer regulations, statutory laws, and pension schemes.'
  };
}
