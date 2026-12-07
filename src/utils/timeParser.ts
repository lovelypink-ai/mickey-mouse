import {
  AnswerMode,
  EvaluationResult,
  ParsedTime,
  Pronoun,
  RoutineItem,
  StrictnessMode,
  TargetTime,
  TimeGranularity,
  TimeQuestion,
} from '../types/dialogue';

export const ROUTINE_ITEMS: RoutineItem[] = [
  {
    id: 'get_up',
    label: 'get up',
    zhLabel: '起床',
    baseVerb: 'get up',
    thirdPersonVerb: 'gets up',
    questionByPronoun: {
      he: 'What time does he get up?',
      she: 'What time does she get up?',
      they: 'What time do they get up?',
    },
    answerPhraseByPronoun: {
      he: 'He gets up at',
      she: 'She gets up at',
      they: 'They get up at',
    },
    typicalHours: [6, 7, 8],
  },
  {
    id: 'go_to_school',
    label: 'go to school',
    zhLabel: '去上學',
    baseVerb: 'go to school',
    thirdPersonVerb: 'goes to school',
    questionByPronoun: {
      he: 'What time does he go to school?',
      she: 'What time does she go to school?',
      they: 'What time do they go to school?',
    },
    answerPhraseByPronoun: {
      he: 'He goes to school at',
      she: 'She goes to school at',
      they: 'They go to school at',
    },
    typicalHours: [7, 8],
  },
  {
    id: 'have_lunch',
    label: 'have lunch',
    zhLabel: '吃午餐',
    baseVerb: 'have lunch',
    thirdPersonVerb: 'has lunch',
    questionByPronoun: {
      he: 'What time does he have lunch?',
      she: 'What time does she have lunch?',
      they: 'What time do they have lunch?',
    },
    answerPhraseByPronoun: {
      he: 'He has lunch at',
      she: 'She has lunch at',
      they: 'They have lunch at',
    },
    typicalHours: [12, 1],
  },
  {
    id: 'go_home',
    label: 'go home',
    zhLabel: '回家',
    baseVerb: 'go home',
    thirdPersonVerb: 'goes home',
    questionByPronoun: {
      he: 'What time does he go home?',
      she: 'What time does she go home?',
      they: 'What time do they go home?',
    },
    answerPhraseByPronoun: {
      he: 'He goes home at',
      she: 'She goes home at',
      they: 'They go home at',
    },
    typicalHours: [4, 5, 6],
  },
  {
    id: 'do_homework',
    label: 'do your homework',
    zhLabel: '做功課',
    baseVerb: 'do homework',
    thirdPersonVerb: 'does homework',
    questionByPronoun: {
      he: 'What time does he do his homework?',
      she: 'What time does she do her homework?',
      they: 'What time do they do their homework?',
    },
    answerPhraseByPronoun: {
      he: 'He does his homework at',
      she: 'She does her homework at',
      they: 'They do their homework at',
    },
    typicalHours: [5, 6, 7],
  },
  {
    id: 'take_shower',
    label: 'take a shower',
    zhLabel: '洗澡',
    baseVerb: 'take a shower',
    thirdPersonVerb: 'takes a shower',
    questionByPronoun: {
      he: 'What time does he take a shower?',
      she: 'What time does she take a shower?',
      they: 'What time do they take a shower?',
    },
    answerPhraseByPronoun: {
      he: 'He takes a shower at',
      she: 'She takes a shower at',
      they: 'They take a shower at',
    },
    typicalHours: [7, 8, 9],
  },
  {
    id: 'go_to_bed',
    label: 'go to bed',
    zhLabel: '上床睡覺',
    baseVerb: 'go to bed',
    thirdPersonVerb: 'goes to bed',
    questionByPronoun: {
      he: 'What time does he go to bed?',
      she: 'What time does she go to bed?',
      they: 'What time do they go to bed?',
    },
    answerPhraseByPronoun: {
      he: 'He goes to bed at',
      she: 'She goes to bed at',
      they: 'They go to bed at',
    },
    typicalHours: [9, 10, 11],
  },
];

const NUMBER_WORDS: Record<string, number> = {
  zero: 0,
  oh: 0,
  o: 0,
  one: 1,
  won: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  ate: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
  thirteen: 13,
  fourteen: 14,
  fifteen: 15,
  sixteen: 16,
  seventeen: 17,
  eighteen: 18,
  nineteen: 19,
  twenty: 20,
  thirty: 30,
  forty: 40,
  fifty: 50,
  noon: 12,
  midnight: 12,
};

const HOUR_WORDS_MAP: Record<string, number> = {
  one: 1,
  won: 1,
  two: 2,
  three: 3,
  four: 4,
  for: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  ate: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
};

const ONES_WORDS: Record<string, number> = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
};

const TENS_WORDS: Record<string, number> = {
  twenty: 20,
  thirty: 30,
  forty: 40,
  fifty: 50,
};

function normalizeHour12(hour: number): number {
  if (hour === 0 || hour === 24) return 12;
  if (hour > 12 && hour <= 23) return hour - 12;
  return hour;
}

export function formatTimeDigital(hour: number, minute: number): string {
  return `${hour}:${minute.toString().padStart(2, '0')}`;
}

export function formatTimeSpoken(hour: number, minute: number): string {
  const hourNames = [
    '',
    'one',
    'two',
    'three',
    'four',
    'five',
    'six',
    'seven',
    'eight',
    'nine',
    'ten',
    'eleven',
    'twelve',
  ];
  const hWord = hourNames[normalizeHour12(hour)] || String(hour);
  if (minute === 0) return `${hWord} o'clock`;
  if (minute < 10) return `${hWord} oh ${NUMBER_TO_WORD(minute)}`;
  return `${hWord} ${NUMBER_TO_WORD(minute)}`;
}

function NUMBER_TO_WORD(n: number): string {
  const exact: Record<number, string> = {
    0: 'zero',
    1: 'one',
    2: 'two',
    3: 'three',
    4: 'four',
    5: 'five',
    6: 'six',
    7: 'seven',
    8: 'eight',
    9: 'nine',
    10: 'ten',
    11: 'eleven',
    12: 'twelve',
    13: 'thirteen',
    14: 'fourteen',
    15: 'fifteen',
    16: 'sixteen',
    17: 'seventeen',
    18: 'eighteen',
    19: 'nineteen',
    20: 'twenty',
    30: 'thirty',
    40: 'forty',
    50: 'fifty',
  };
  if (exact[n] !== undefined) return exact[n];
  const tens = Math.floor(n / 10) * 10;
  const ones = n % 10;
  return `${exact[tens]}-${exact[ones]}`;
}

export function extractStudentName(raw: string): string | null {
  const cleaned = raw
    .trim()
    .replace(/[.!?。！？,]+$/g, '')
    .replace(/\s+/g, ' ');
  if (!cleaned) return null;

  const patterns = [
    /^(?:hi|hello|hey)?[\s,]*(?:my name is|my name's|name is)\s+(.+)$/i,
    /^(?:hi|hello|hey)?[\s,]*(?:i am|i'm|im)\s+(.+)$/i,
    /^(?:hi|hello|hey)?[\s,]*(?:this is|call me|it's|its)\s+(.+)$/i,
    /^(?:我叫|我是|我的名字是)\s*(.+)$/i,
  ];

  let candidate = cleaned;
  for (const pattern of patterns) {
    const match = cleaned.match(pattern);
    if (match && match[1]) {
      candidate = match[1].trim();
      break;
    }
  }

  // Strip trailing polite phrases
  candidate = candidate
    .replace(/\b(nice to meet you|thank you|thanks|please)\b.*$/i, '')
    .trim();

  if (!candidate) return null;

  // Reject single stop words that are not a name
  const invalidWords = new Set([
    'yes',
    'no',
    'ok',
    'okay',
    'hello',
    'hi',
    'hey',
    'what',
    'name',
  ]);
  if (invalidWords.has(candidate.toLowerCase())) return null;

  // Title case words
  return candidate
    .split(' ')
    .slice(0, 3)
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ');
}

function parseMinuteTokens(tokens: string[]): number | null {
  if (tokens.length === 0) return null;

  const joined = tokens.join(' ');
  if (/^\d{1,2}$/.test(joined)) {
    const val = parseInt(joined, 10);
    return val >= 0 && val <= 59 ? val : null;
  }

  // "oh five", "o five", "zero five"
  if (
    tokens.length === 2 &&
    (tokens[0] === 'oh' || tokens[0] === 'o' || tokens[0] === 'zero')
  ) {
    const second =
      ONES_WORDS[tokens[1]] ??
      (/^\d$/.test(tokens[1]) ? parseInt(tokens[1], 10) : null);
    if (second !== null && second >= 1 && second <= 9) return second;
  }

  // Single word 10..50 or 1..19
  if (tokens.length === 1) {
    const val = NUMBER_WORDS[tokens[0]];
    if (val !== undefined && val >= 0 && val <= 59) return val;
  }

  // Two words like "twenty five", "thirty two"
  if (tokens.length === 2 && TENS_WORDS[tokens[0]] !== undefined) {
    const ones = ONES_WORDS[tokens[1]];
    if (ones !== undefined) return TENS_WORDS[tokens[0]] + ones;
  }

  return null;
}

function parseHourToken(token: string): number | null {
  if (/^\d{1,2}$/.test(token)) {
    const num = parseInt(token, 10);
    if (num >= 0 && num <= 23) return normalizeHour12(num);
  }
  if (HOUR_WORDS_MAP[token] !== undefined) {
    return HOUR_WORDS_MAP[token];
  }
  return null;
}

export function parseSpokenTime(raw: string): ParsedTime | null {
  const text = raw
    .toLowerCase()
    .replace(/o['’]clock/g, 'oclock')
    .replace(/[-–]/g, ' ')
    .replace(/[.,!?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!text) return null;

  // 1. Direct digital format: 7:30, 12:05, 06:45, 7.30
  const colonMatch = text.match(/\b(\d{1,2})[:.](\d{2})\b/);
  if (colonMatch) {
    const h = parseInt(colonMatch[1], 10);
    const m = parseInt(colonMatch[2], 10);
    if (h >= 0 && h <= 23 && m >= 0 && m <= 59) {
      const normH = normalizeHour12(h);
      return { hour: normH, minute: m, formatted: formatTimeDigital(normH, m) };
    }
  }

  // 2. Noon / Midnight
  if (/\bnoon\b/.test(text) || /\bmidday\b/.test(text)) {
    return { hour: 12, minute: 0, formatted: '12:00' };
  }
  if (/\bmidnight\b/.test(text)) {
    return { hour: 12, minute: 0, formatted: '12:00' };
  }

  // 3. "half past X"
  const halfPastMatch = text.match(/\bhalf\s+past\s+([a-z0-9]+)\b/);
  if (halfPastMatch) {
    const h = parseHourToken(halfPastMatch[1]);
    if (h !== null) {
      return { hour: h, minute: 30, formatted: formatTimeDigital(h, 30) };
    }
  }

  // 4. "quarter past X" / "quarter after X"
  const quarterPastMatch = text.match(
    /\b(?:a\s+)?quarter\s+(?:past|after)\s+([a-z0-9]+)\b/
  );
  if (quarterPastMatch) {
    const h = parseHourToken(quarterPastMatch[1]);
    if (h !== null) {
      return { hour: h, minute: 15, formatted: formatTimeDigital(h, 15) };
    }
  }

  // 5. "quarter to X"
  const quarterToMatch = text.match(/\b(?:a\s+)?quarter\s+to\s+([a-z0-9]+)\b/);
  if (quarterToMatch) {
    const nextH = parseHourToken(quarterToMatch[1]);
    if (nextH !== null) {
      const h = nextH === 1 ? 12 : nextH - 1;
      return { hour: h, minute: 45, formatted: formatTimeDigital(h, 45) };
    }
  }

  // 6. "<minutes> past/after <hour>" e.g. "ten past seven", "20 past 6"
  const minsPastMatch = text.match(
    /\b([a-z0-9]+(?:\s+[a-z0-9]+)?)\s+(?:minutes?\s+)?(?:past|after)\s+([a-z0-9]+)\b/
  );
  if (minsPastMatch) {
    const mins = parseMinuteTokens(minsPastMatch[1].split(' '));
    const h = parseHourToken(minsPastMatch[2]);
    if (mins !== null && mins > 0 && mins < 60 && h !== null) {
      return { hour: h, minute: mins, formatted: formatTimeDigital(h, mins) };
    }
  }

  // 7. "<minutes> to <hour>" e.g. "ten to eight", "20 to 9"
  const minsToMatch = text.match(
    /\b([a-z0-9]+(?:\s+[a-z0-9]+)?)\s+(?:minutes?\s+)?to\s+([a-z0-9]+)\b/
  );
  if (minsToMatch) {
    const minsTo = parseMinuteTokens(minsToMatch[1].split(' '));
    const nextH = parseHourToken(minsToMatch[2]);
    if (minsTo !== null && minsTo > 0 && minsTo < 60 && nextH !== null) {
      const h = nextH === 1 ? 12 : nextH - 1;
      const m = 60 - minsTo;
      return { hour: h, minute: m, formatted: formatTimeDigital(h, m) };
    }
  }

  // 8. Compact 3 or 4 digit STT output like "730" or "1215" or "605"
  const compactMatch = text.match(/\b(\d{3,4})\b/);
  if (compactMatch) {
    const digits = compactMatch[1];
    const h =
      digits.length === 3
        ? parseInt(digits.slice(0, 1), 10)
        : parseInt(digits.slice(0, 2), 10);
    const m = parseInt(digits.slice(-2), 10);
    if (h >= 1 && h <= 23 && m >= 0 && m <= 59) {
      const normH = normalizeHour12(h);
      return { hour: normH, minute: m, formatted: formatTimeDigital(normH, m) };
    }
  }

  // 9. "<hour> oclock"
  const oclockMatch = text.match(/\b([a-z0-9]+)\s+oclock\b/);
  if (oclockMatch) {
    const h = parseHourToken(oclockMatch[1]);
    if (h !== null) {
      return { hour: h, minute: 0, formatted: formatTimeDigital(h, 0) };
    }
  }

  // 10. Token scan for "<hour> <minute tokens>" e.g. "seven thirty", "at 7 15", "six oh five"
  const tokens = text.split(' ').filter(Boolean);
  for (let i = 0; i < tokens.length; i++) {
    // Skip "to" unless it's clearly not a preposition, wait: handle "at to thirty" carefully only if followed by minute
    const h = parseHourToken(tokens[i]);
    if (h === null) continue;

    // Avoid mistaking "for" in "for lunch" unless followed by a minute word/number
    if (tokens[i] === 'for' && i + 1 < tokens.length) {
      const nextIsMin =
        parseMinuteTokens([tokens[i + 1]]) !== null ||
        tokens[i + 1] === 'oclock';
      if (!nextIsMin) continue;
    }

    // Try 2-token minute (e.g., "seven twenty five", "seven oh five")
    if (i + 2 < tokens.length) {
      const m2 = parseMinuteTokens([tokens[i + 1], tokens[i + 2]]);
      if (m2 !== null) {
        return { hour: h, minute: m2, formatted: formatTimeDigital(h, m2) };
      }
    }

    // Try 1-token minute (e.g., "seven thirty", "7 15")
    if (i + 1 < tokens.length) {
      const next = tokens[i + 1];
      if (next === 'am' || next === 'pm' || next === 'a' || next === 'p') {
        return { hour: h, minute: 0, formatted: formatTimeDigital(h, 0) };
      }
      const m1 = parseMinuteTokens([next]);
      if (m1 !== null && next !== 'oh' && next !== 'o') {
        return { hour: h, minute: m1, formatted: formatTimeDigital(h, m1) };
      }
    }
  }

  // 11. Standalone hour after "at" / "it's" / "is" or single number e.g. "at 7", "it's seven"
  const atHourMatch = text.match(
    /(?:\bat\b|\bit's\b|\bits\b|\bis\b|^)\s*([a-z0-9]+)(?:\s*(?:a\.?m\.?|p\.?m\.?|in the morning|in the afternoon|in the evening|at night))?$/
  );
  if (atHourMatch) {
    const token = atHourMatch[1];
    if (token !== 'for') {
      const h = parseHourToken(token);
      if (h !== null) {
        return { hour: h, minute: 0, formatted: formatTimeDigital(h, 0) };
      }
    }
  }

  return null;
}

export function generateTargetTime(
  routine: RoutineItem,
  granularityFilter: TimeGranularity | 'all'
): TargetTime {
  const granPool: TimeGranularity[] =
    granularityFilter === 'all'
      ? ['whole', 'half', 'minutes']
      : [granularityFilter];
  const granularity = granPool[Math.floor(Math.random() * granPool.length)];

  const hour =
    routine.typicalHours[
      Math.floor(Math.random() * routine.typicalHours.length)
    ];

  let minute = 0;
  if (granularity === 'whole') {
    minute = 0;
  } else if (granularity === 'half') {
    minute = 30;
  } else {
    const minuteChoices = [5, 10, 15, 20, 25, 35, 40, 45, 50, 55];
    minute = minuteChoices[Math.floor(Math.random() * minuteChoices.length)];
  }

  return { hour, minute, granularity };
}

export function buildQuestion(
  pronounChoice: Pronoun | 'mixed',
  routineChoice: RoutineItem | 'random',
  granularityFilter: TimeGranularity | 'all'
): TimeQuestion {
  const pronouns: Pronoun[] = ['he', 'she', 'they'];
  const pronoun =
    pronounChoice === 'mixed'
      ? pronouns[Math.floor(Math.random() * pronouns.length)]
      : pronounChoice;

  const routine =
    routineChoice === 'random'
      ? ROUTINE_ITEMS[Math.floor(Math.random() * ROUTINE_ITEMS.length)]
      : routineChoice;

  const targetTime = generateTargetTime(routine, granularityFilter);
  const questionText = routine.questionByPronoun[pronoun];
  const expectedSentence = `${routine.answerPhraseByPronoun[pronoun]} ${formatTimeSpoken(targetTime.hour, targetTime.minute)}.`;

  return {
    id: `${pronoun}-${routine.id}-${targetTime.hour}-${targetTime.minute}-${Date.now()}`,
    pronoun,
    routine,
    targetTime,
    questionText,
    expectedSentence,
  };
}

function detectSpokenPronoun(text: string): Pronoun | null {
  const lower = text.toLowerCase();
  if (/\bhe\b|\bhe's\b|\bhis\b/.test(lower)) return 'he';
  if (/\bshe\b|\bshe's\b|\bher\b/.test(lower)) return 'she';
  if (/\bthey\b|\bthey're\b|\btheir\b/.test(lower)) return 'they';
  return null;
}

function hasVerbReference(text: string, routine: RoutineItem): boolean {
  const lower = text.toLowerCase();
  const verbKeywords: Record<RoutineItem['id'], RegExp> = {
    get_up: /\bget(?:s)?\s+up\b|\bwake(?:s)?\s+up\b/,
    go_to_school: /\bgo(?:es)?\s+to\s+school\b|\bschool\b/,
    go_home: /\bgo(?:es)?\s+home\b|\bhome\b/,
    have_lunch: /\b(?:have|has)\s+lunch\b|\blunch\b/,
    do_homework: /\bhomework\b|\bdo(?:es)?\b/,
    take_shower: /\btake(?:s)?\s+(?:a\s+)?shower\b|\bshower\b/,
    go_to_bed: /\bgo(?:es)?\s+to\s+bed\b|\bbed\b|\bsleep\b/,
  };
  return verbKeywords[routine.id].test(lower);
}

export function evaluateTimeAnswer(
  transcript: string,
  question: TimeQuestion,
  answerMode: AnswerMode,
  strictnessMode: StrictnessMode,
  studentName: string
): EvaluationResult {
  const parsedTime = parseSpokenTime(transcript);
  const nameSuffix = studentName ? `, ${studentName}` : '';

  if (!parsedTime) {
    return {
      isCorrect: false,
      isFullSentence: false,
      bonusStar: false,
      parsedTime: null,
      feedbackTitle: '沒有聽清楚時間喔！',
      feedbackMessage: `請試著說出時間，例如 "${formatTimeSpoken(question.targetTime.hour, question.targetTime.minute)}" 或完整句子 "${question.expectedSentence}"`,
      mickeyReply: `Hmm, I didn't catch the time${nameSuffix}! Try saying the time clearly, like "${formatTimeSpoken(question.targetTime.hour, question.targetTime.minute)}".`,
    };
  }

  // Check pronoun mismatch if student explicitly used a different pronoun
  const spokenPronoun = detectSpokenPronoun(transcript);
  if (spokenPronoun && spokenPronoun !== question.pronoun) {
    return {
      isCorrect: false,
      isFullSentence: false,
      bonusStar: false,
      parsedTime,
      feedbackTitle: '主詞代名詞要注意喔！',
      feedbackMessage: `米老鼠問的是 "${question.pronoun}"，你說成了 "${spokenPronoun}"。試試看用 "${question.routine.answerPhraseByPronoun[question.pronoun]} ..." 開頭！`,
      mickeyReply: `Almost${nameSuffix}! I asked about "${question.pronoun}", not "${spokenPronoun}". Try "${question.routine.answerPhraseByPronoun[question.pronoun]} ${formatTimeSpoken(parsedTime.hour, parsedTime.minute)}."`,
    };
  }

  const isFullSentence =
    spokenPronoun === question.pronoun &&
    hasVerbReference(transcript, question.routine);

  if (strictnessMode === 'sentence' && !isFullSentence) {
    return {
      isCorrect: false,
      isFullSentence: false,
      bonusStar: false,
      parsedTime,
      feedbackTitle: '試著說出完整句子！',
      feedbackMessage: `目前為「完整句型模式」，請用 "${question.routine.answerPhraseByPronoun[question.pronoun]} ..." 回答喔！`,
      mickeyReply: `Good time${nameSuffix}! Now try the full sentence: "${question.routine.answerPhraseByPronoun[question.pronoun]} ${formatTimeSpoken(parsedTime.hour, parsedTime.minute)}."`,
    };
  }

  // Check time accuracy in Clock Challenge Mode
  if (answerMode === 'clock') {
    const target = question.targetTime;
    const matchesTarget =
      parsedTime.hour === target.hour && parsedTime.minute === target.minute;

    if (!matchesTarget) {
      return {
        isCorrect: false,
        isFullSentence,
        bonusStar: false,
        parsedTime,
        feedbackTitle: `你說的是 ${parsedTime.formatted}，再看看時鐘喔！`,
        feedbackMessage: `時鐘顯示的時間不是 ${parsedTime.formatted}，再仔細看看長針（分）和短針（時）吧！`,
        mickeyReply: `Oops${nameSuffix}! I heard ${parsedTime.formatted}. Look closely at the clock and try again!`,
      };
    }
  }

  const spokenPhrase = `${question.routine.answerPhraseByPronoun[question.pronoun]} ${formatTimeSpoken(parsedTime.hour, parsedTime.minute)}.`;

  return {
    isCorrect: true,
    isFullSentence,
    bonusStar: isFullSentence,
    parsedTime,
    feedbackTitle: isFullSentence
      ? '完美完整句型答對！獲得額外星星！'
      : '答對了！看米老鼠為你跳舞！',
    feedbackMessage: isFullSentence
      ? `太棒了！你用完整句子回答：${spokenPhrase}`
      : `答對時間 ${parsedTime.formatted}！完整句子可以說：${spokenPhrase}`,
    mickeyReply: `Woohoo! Awesome job${nameSuffix}! ${spokenPhrase}`,
  };
}
