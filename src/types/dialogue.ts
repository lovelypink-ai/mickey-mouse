export type Pronoun = 'he' | 'she' | 'they';

export type RoutineId =
  | 'get_up'
  | 'go_to_school'
  | 'go_home'
  | 'have_lunch'
  | 'do_homework'
  | 'take_shower'
  | 'go_to_bed';

export type TimeGranularity = 'whole' | 'half' | 'minutes';

export type AnswerMode = 'clock' | 'free';

export type StrictnessMode = 'flexible' | 'sentence';

export type DialoguePhase =
  | 'ask_name'
  | 'greet_transition'
  | 'ask_time'
  | 'celebrate_dance';

export interface RoutineItem {
  id: RoutineId;
  label: string; // e.g., "get up", "do your homework"
  zhLabel: string;
  baseVerb: string;
  thirdPersonVerb: string;
  questionByPronoun: Record<Pronoun, string>;
  answerPhraseByPronoun: Record<Pronoun, string>;
  typicalHours: number[];
}

export interface TargetTime {
  hour: number; // 1-12
  minute: number; // 0-59
  granularity: TimeGranularity;
}

export interface TimeQuestion {
  id: string;
  pronoun: Pronoun;
  routine: RoutineItem;
  targetTime: TargetTime;
  questionText: string;
  expectedSentence: string;
}

export interface ParsedTime {
  hour: number; // 1-12
  minute: number; // 0-59
  formatted: string;
}

export interface EvaluationResult {
  isCorrect: boolean;
  isFullSentence: boolean;
  bonusStar: boolean;
  parsedTime: ParsedTime | null;
  feedbackTitle: string;
  feedbackMessage: string;
  mickeyReply: string;
}

export interface DialogueEntry {
  id: string;
  speaker: 'mickey' | 'student';
  text: string;
  timestamp: string;
  isCorrect?: boolean;
}
