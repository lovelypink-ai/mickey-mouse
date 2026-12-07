import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bath,
  BedDouble,
  BookOpen,
  CheckCircle2,
  Home,
  RotateCcw,
  School,
  Sparkles,
  Sunrise,
  Utensils,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AnalogClock } from './components/AnalogClock';
import {
  DancingMickey,
  MickeyHead,
  MickeyMood,
} from './components/MickeyCharacter';
import { PracticeSidebar } from './components/PracticeSidebar';
import { VoiceInputBar } from './components/VoiceInputBar';
import {
  AnswerMode,
  DialogueEntry,
  DialoguePhase,
  EvaluationResult,
  Pronoun,
  RoutineId,
  RoutineItem,
  StrictnessMode,
  TimeGranularity,
  TimeQuestion,
} from './types/dialogue';
import {
  playDanceCelebrationMelody,
  playGentleRetryTone,
  speakAsMickey,
  stopMickeySpeech,
} from './utils/speech';
import {
  buildQuestion,
  evaluateTimeAnswer,
  extractStudentName,
  formatTimeDigital,
  formatTimeSpoken,
} from './utils/timeParser';

function RoutineIcon({ id }: { id: RoutineId }) {
  const iconClass = 'w-5 h-5 text-red-600';
  switch (id) {
    case 'get_up':
      return <Sunrise className={iconClass} />;
    case 'go_to_school':
      return <School className={iconClass} />;
    case 'go_home':
      return <Home className={iconClass} />;
    case 'have_lunch':
      return <Utensils className={iconClass} />;
    case 'do_homework':
      return <BookOpen className={iconClass} />;
    case 'take_shower':
      return <Bath className={iconClass} />;
    case 'go_to_bed':
      return <BedDouble className={iconClass} />;
  }
}

function nowTimestamp(): string {
  const d = new Date();
  return `${d.getHours().toString().padStart(2, '0')}:${d
    .getMinutes()
    .toString()
    .padStart(2, '0')}`;
}

export default function App() {
  const [phase, setPhase] = useState<DialoguePhase>('ask_name');
  const [studentName, setStudentName] = useState('');
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isMickeySpeaking, setIsMickeySpeaking] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Settings
  const [answerMode, setAnswerMode] = useState<AnswerMode>('clock');
  const [strictnessMode, setStrictnessMode] =
    useState<StrictnessMode>('flexible');
  const [pronounFilter, setPronounFilter] = useState<Pronoun | 'mixed'>(
    'mixed'
  );
  const [granularityFilter, setGranularityFilter] = useState<
    TimeGranularity | 'all'
  >('all');
  const [showDigitalHint, setShowDigitalHint] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [customHeadUrl, setCustomHeadUrl] = useState<string | null>(null);
  const [customDanceUrl, setCustomDanceUrl] = useState<string | null>(null);

  // Active question & feedback
  const [currentQuestion, setCurrentQuestion] = useState<TimeQuestion>(() =>
    buildQuestion('mixed', 'random', 'all')
  );
  const [lastEvaluation, setLastEvaluation] = useState<EvaluationResult | null>(
    null
  );
  const [nameFeedback, setNameFeedback] = useState<string | null>(null);
  const [danceKey, setDanceKey] = useState(1);

  // Progress
  const [stars, setStars] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [dialogueLog, setDialogueLog] = useState<DialogueEntry[]>([
    {
      id: 'init-mickey',
      speaker: 'mickey',
      text: "Hi there! What's your name?",
      timestamp: nowTimestamp(),
    },
  ]);

  const transitionTimerRef = useRef<number | null>(null);

  const appendLog = useCallback(
    (speaker: 'mickey' | 'student', text: string, isCorrect?: boolean) => {
      setDialogueLog((prev) => [
        ...prev,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          speaker,
          text,
          timestamp: nowTimestamp(),
          isCorrect,
        },
      ]);
    },
    []
  );

  const triggerMickeySpeak = useCallback(
    (text: string) => {
      speakAsMickey(
        text,
        soundEnabled,
        () => setIsMickeySpeaking(true),
        () => setIsMickeySpeaking(false)
      );
    },
    [soundEnabled]
  );

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
      stopMickeySpeech();
    };
  }, []);

  const currentMickeyLine = useMemo(() => {
    if (phase === 'ask_name') {
      return "Hi there! What's your name?";
    }
    if (phase === 'greet_transition') {
      return `Nice to meet you, ${studentName}! Let's practice telling time!`;
    }
    if (phase === 'celebrate_dance' && lastEvaluation) {
      return lastEvaluation.mickeyReply;
    }
    return currentQuestion.questionText;
  }, [phase, studentName, lastEvaluation, currentQuestion.questionText]);

  const currentMickeyZhLine = useMemo(() => {
    if (phase === 'ask_name') {
      return '嗨！請問你叫什麼名字？';
    }
    if (phase === 'greet_transition') {
      return `很高興認識你，${studentName}！我們來練習看時間說英文吧！`;
    }
    if (phase === 'celebrate_dance') {
      return '答對了！米老鼠開心跳舞為你慶祝！';
    }
    const pronounZh: Record<Pronoun, string> = {
      he: '他',
      she: '她',
      they: '他們',
    };
    return `${pronounZh[currentQuestion.pronoun]}幾點「${currentQuestion.routine.zhLabel}」呢？`;
  }, [phase, studentName, currentQuestion]);

  const mickeyMood: MickeyMood = useMemo(() => {
    if (isListening) return 'listening';
    if (isMickeySpeaking) return 'speaking';
    if (phase === 'greet_transition' || phase === 'celebrate_dance') {
      return 'happy';
    }
    if (lastEvaluation && !lastEvaluation.isCorrect) return 'retry';
    return 'idle';
  }, [isListening, isMickeySpeaking, phase, lastEvaluation]);

  const startNextQuestion = useCallback(
    (
      overrideRoutine: RoutineItem | 'random' = 'random',
      overridePronoun: Pronoun | 'mixed' = pronounFilter,
      overrideGranularity: TimeGranularity | 'all' = granularityFilter
    ) => {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
      const nextQ = buildQuestion(
        overridePronoun,
        overrideRoutine,
        overrideGranularity
      );
      setCurrentQuestion(nextQ);
      setLastEvaluation(null);
      setNameFeedback(null);
      setInputText('');
      setPhase('ask_time');
      appendLog('mickey', nextQ.questionText);
      triggerMickeySpeak(nextQ.questionText);
    },
    [pronounFilter, granularityFilter, appendLog, triggerMickeySpeak]
  );

  const handleResetToName = () => {
    if (transitionTimerRef.current) {
      window.clearTimeout(transitionTimerRef.current);
    }
    stopMickeySpeech();
    setPhase('ask_name');
    setStudentName('');
    setInputText('');
    setLastEvaluation(null);
    setNameFeedback(null);
    const greet = "Hi there! What's your name?";
    setDialogueLog([
      {
        id: `reset-${Date.now()}`,
        speaker: 'mickey',
        text: greet,
        timestamp: nowTimestamp(),
      },
    ]);
    triggerMickeySpeak(greet);
  };

  const handleSubmitResponse = (rawResponse: string) => {
    const trimmed = rawResponse.trim();
    if (!trimmed) return;

    if (phase === 'ask_name') {
      const extracted = extractStudentName(trimmed);
      if (!extracted) {
        setNameFeedback('沒有聽清楚你的名字喔！可以說 "My name is Amy." 或直接說名字。');
        playGentleRetryTone(soundEnabled);
        triggerMickeySpeak("Sorry, I didn't catch your name. What's your name?");
        return;
      }

      setNameFeedback(null);
      setStudentName(extracted);
      setInputText('');
      appendLog('student', trimmed, true);

      const greeting = `Nice to meet you, ${extracted}! Let's practice telling time!`;
      appendLog('mickey', greeting);
      setPhase('greet_transition');
      triggerMickeySpeak(greeting);

      transitionTimerRef.current = window.setTimeout(() => {
        startNextQuestion('random', pronounFilter, granularityFilter);
      }, 2200);
      return;
    }

    if (phase === 'ask_time') {
      const result = evaluateTimeAnswer(
        trimmed,
        currentQuestion,
        answerMode,
        strictnessMode,
        studentName
      );

      setLastEvaluation(result);
      appendLog('student', trimmed, result.isCorrect);

      if (result.isCorrect) {
        setCorrectCount((c) => c + 1);
        setStars((s) => s + (result.bonusStar ? 2 : 1));
        setDanceKey((k) => k + 1);
        setPhase('celebrate_dance');
        setInputText('');
        appendLog('mickey', result.mickeyReply);
        playDanceCelebrationMelody(soundEnabled);
        window.setTimeout(() => {
          triggerMickeySpeak(result.mickeyReply);
        }, 450);
      } else {
        playGentleRetryTone(soundEnabled);
        triggerMickeySpeak(result.mickeyReply);
      }
    }
  };

  const quickExamples = useMemo(() => {
    if (phase === 'ask_name') {
      return ['My name is Amy', "I'm Kevin", 'Leo'];
    }
    if (phase === 'ask_time') {
      const h = currentQuestion.targetTime.hour;
      const m = currentQuestion.targetTime.minute;
      const spoken = formatTimeSpoken(h, m);
      const digital = formatTimeDigital(h, m);
      const prefix = currentQuestion.routine.answerPhraseByPronoun[currentQuestion.pronoun];
      if (answerMode === 'free') {
        return [
          `${prefix} seven o'clock.`,
          `${prefix} seven thirty.`,
          `${prefix} seven fifteen.`,
        ];
      }
      return [`${prefix} ${spoken}.`, `At ${spoken}`, digital];
    }
    return [];
  }, [phase, currentQuestion, answerMode]);

  const hintText = useMemo(() => {
    if (phase === 'ask_name') {
      return 'My name is [你的名字]. / I am [你的名字].';
    }
    if (phase === 'ask_time') {
      const prefix =
        currentQuestion.routine.answerPhraseByPronoun[currentQuestion.pronoun];
      return `${prefix} [時間].（例如：seven o'clock / seven thirty / seven fifteen）`;
    }
    return undefined;
  }, [phase, currentQuestion]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (!next) {
      stopMickeySpeech();
      setIsMickeySpeaking(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar (Strict 3-Zone Contract) */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#stage"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Mickey Talk Studio
          </a>

          {/* Zone 2: Clean single-line nav/utility links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={handleResetToName}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              重新問名字
            </button>
            <button
              type="button"
              onClick={() => startNextQuestion('random')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              直接練習時間
            </button>
            <button
              type="button"
              onClick={handleToggleSound}
              className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-sky-600" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
              <span>{soundEnabled ? '語音開啟' : '靜音模式'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowGuideModal(true)}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              時間說法指南
            </button>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                phase === 'ask_name'
                  ? triggerMickeySpeak(currentMickeyLine)
                  : startNextQuestion('random')
              }
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              {phase === 'ask_name' ? '聽米老鼠說話' : '換下一題'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main
        id="stage"
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8"
      >
        {/* Mobile Quick Toolbar */}
        <div className="flex md:hidden items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-200 overflow-x-auto">
          <button
            type="button"
            onClick={handleResetToName}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg whitespace-nowrap shrink-0"
          >
            重新問名字
          </button>
          <button
            type="button"
            onClick={() => startNextQuestion('random')}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg whitespace-nowrap shrink-0"
          >
            跳到時間問答
          </button>
          <button
            type="button"
            onClick={handleToggleSound}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg whitespace-nowrap shrink-0"
          >
            {soundEnabled ? '語音開' : '靜音'}
          </button>
          <button
            type="button"
            onClick={() => setShowGuideModal(true)}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg whitespace-nowrap shrink-0"
          >
            時間指南
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Dominant Stage + Voice Input Below Mickey (8 Columns) */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            {/* Mickey Stage Card */}
            <section
              className={`relative rounded-3xl border p-5 sm:p-8 transition-colors ${
                phase === 'celebrate_dance'
                  ? 'bg-amber-50/60 border-amber-200'
                  : 'bg-white border-slate-200 stage-backdrop'
              }`}
            >
              {/* Stage Step Header (Clean unboxed metadata) */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="font-semibold text-slate-800">
                    {phase === 'ask_name'
                      ? '步驟 1 · 打招呼與介紹名字'
                      : phase === 'greet_transition'
                        ? '步驟 1 完成 · 準備進入時間對話'
                        : phase === 'celebrate_dance'
                          ? '答對慶祝 · 米老鼠熱舞時間'
                          : '步驟 2 · 日常作息與時間問答'}
                  </span>
                  {studentName && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>學生：{studentName}</span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => triggerMickeySpeak(currentMickeyLine)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-red-600" />
                  <span>再聽一次</span>
                </button>
              </div>

              {/* Speech Bubble */}
              <div className="mb-6 bg-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-sm relative">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance leading-snug">
                      {currentMickeyLine}
                    </p>
                    <p className="text-sm text-slate-300 mt-1.5">
                      {currentMickeyZhLine}
                    </p>
                  </div>
                </div>
              </div>

              {/* Character & Context Area */}
              {phase === 'celebrate_dance' ? (
                <div className="flex flex-col items-center justify-center py-2 gap-4">
                  <DancingMickey
                    danceKey={danceKey}
                    customImageUrl={customDanceUrl}
                  />

                  {/* Celebration Feedback */}
                  {lastEvaluation && (
                    <div className="w-full max-w-xl bg-white border border-emerald-200 rounded-2xl p-4 sm:p-5 text-center space-y-2">
                      <div className="inline-flex items-center justify-center gap-2 text-emerald-700 font-bold text-base">
                        <CheckCircle2 className="w-5 h-5" />
                        <span>{lastEvaluation.feedbackTitle}</span>
                      </div>
                      <p className="text-sm text-slate-700">
                        {lastEvaluation.feedbackMessage}
                      </p>
                    </div>
                  )}

                  {/* Dance Celebration Actions */}
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => startNextQuestion('random')}
                      className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>下一題 (Next Question)</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDanceKey((k) => k + 1);
                        playDanceCelebrationMelody(soundEnabled);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span>再跳一次舞</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className={`grid grid-cols-1 ${
                    phase === 'ask_time' ? 'md:grid-cols-12' : ''
                  } gap-6 items-center`}
                >
                  {/* Prominent Mickey Mouse Head */}
                  <div
                    className={`${
                      phase === 'ask_time' ? 'md:col-span-6' : ''
                    } flex flex-col items-center justify-center py-2`}
                  >
                    <MickeyHead
                      mood={mickeyMood}
                      customImageUrl={customHeadUrl}
                    />
                    <p className="text-xs font-medium text-slate-500 mt-1">
                      {isListening
                        ? '米老鼠正在專心聽你說...'
                        : isMickeySpeaking
                          ? '米老鼠說話中...'
                          : phase === 'ask_name'
                            ? '請用英文告訴米老鼠你的名字'
                            : '請依題目回答時間'}
                    </p>
                  </div>

                  {/* Routine & Clock Panel during Time Q&A */}
                  {phase === 'ask_time' && (
                    <div className="md:col-span-6 flex flex-col gap-3">
                      {/* Routine Card */}
                      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                            <RoutineIcon id={currentQuestion.routine.id} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs text-slate-500">
                              主詞：<span className="font-semibold text-slate-800">{currentQuestion.pronoun}</span>
                              <span className="mx-1.5" aria-hidden="true">·</span>
                              作息單字
                            </p>
                            <p className="text-base font-display font-bold text-slate-900 truncate">
                              {currentQuestion.routine.label}{' '}
                              <span className="text-sm font-sans font-normal text-slate-500">
                                ({currentQuestion.routine.zhLabel})
                              </span>
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => startNextQuestion('random')}
                          title="換一題"
                          className="p-2 text-slate-500 hover:text-slate-900 hover:bg-white rounded-lg transition-colors shrink-0 cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      </div>

                      {answerMode === 'clock' ? (
                        <AnalogClock
                          hour={currentQuestion.targetTime.hour}
                          minute={currentQuestion.targetTime.minute}
                          granularity={currentQuestion.targetTime.granularity}
                          showDigitalHint={showDigitalHint}
                          onToggleDigitalHint={() =>
                            setShowDigitalHint((prev) => !prev)
                          }
                        />
                      ) : (
                        <div className="p-5 bg-white border border-slate-200 rounded-2xl text-center space-y-2">
                          <p className="text-sm font-semibold text-slate-900">
                            自由回答模式
                          </p>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            你可以自由回答任何合理的時間：整點（seven o&apos;clock）、半點（seven thirty）、或幾點幾分（seven fifteen），只要說法正確，米老鼠就會為你跳舞！
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Transition Skip Button */}
              {phase === 'greet_transition' && (
                <div className="mt-4 flex justify-center">
                  <button
                    type="button"
                    onClick={() => startNextQuestion('random')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors cursor-pointer"
                  >
                    <span>立即開始時間問答</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </section>

            {/* Feedback Banner when retry is needed */}
            {(nameFeedback || (lastEvaluation && !lastEvaluation.isCorrect && phase === 'ask_time')) && (
              <div
                className="flex items-start gap-3 px-4 py-3.5 bg-amber-50 border border-amber-200 rounded-2xl text-amber-950"
                role="status"
              >
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold">
                    {nameFeedback
                      ? '再試一次喔！'
                      : lastEvaluation?.feedbackTitle}
                  </p>
                  <p className="text-amber-900/90 mt-0.5">
                    {nameFeedback || lastEvaluation?.feedbackMessage}
                  </p>
                </div>
              </div>
            )}

            {/* Voice Input Field Directly Below Mickey */}
            {phase !== 'celebrate_dance' && phase !== 'greet_transition' && (
              <VoiceInputBar
                value={inputText}
                onChange={setInputText}
                onSubmit={handleSubmitResponse}
                onListeningChange={setIsListening}
                placeholder={
                  phase === 'ask_name'
                    ? '例如：My name is Amy.'
                    : `例如：${currentQuestion.routine.answerPhraseByPronoun[currentQuestion.pronoun]} seven thirty.`
                }
                hintText={hintText}
                quickExamples={quickExamples}
                soundEnabled={soundEnabled}
              />
            )}
          </div>

          {/* Right Control & Word Bank Sidebar (4 Columns) */}
          <div className="lg:col-span-4">
            <PracticeSidebar
              studentName={studentName}
              stars={stars}
              correctCount={correctCount}
              answerMode={answerMode}
              onChangeAnswerMode={(mode) => {
                setAnswerMode(mode);
                setLastEvaluation(null);
              }}
              strictnessMode={strictnessMode}
              onChangeStrictnessMode={(mode) => {
                setStrictnessMode(mode);
                setLastEvaluation(null);
              }}
              pronounFilter={pronounFilter}
              onChangePronounFilter={(p) => {
                setPronounFilter(p);
                if (phase === 'ask_time' || phase === 'celebrate_dance') {
                  startNextQuestion(currentQuestion.routine, p, granularityFilter);
                }
              }}
              granularityFilter={granularityFilter}
              onChangeGranularityFilter={(g) => {
                setGranularityFilter(g);
                if (phase === 'ask_time' || phase === 'celebrate_dance') {
                  startNextQuestion(currentQuestion.routine, pronounFilter, g);
                }
              }}
              activeRoutineId={
                phase === 'ask_time' || phase === 'celebrate_dance'
                  ? currentQuestion.routine.id
                  : undefined
              }
              onSelectRoutine={(routine) => {
                startNextQuestion(routine, pronounFilter, granularityFilter);
              }}
              dialogueLog={dialogueLog}
              customHeadUrl={customHeadUrl}
              customDanceUrl={customDanceUrl}
              onUploadHead={setCustomHeadUrl}
              onUploadDance={setCustomDanceUrl}
            />
          </div>
        </div>
      </main>

      {/* Time Expression Guide Modal */}
      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-title"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100">
              <h2
                id="guide-title"
                className="font-display text-xl font-bold text-slate-900"
              >
                英文時間回答與句型指南
              </h2>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="關閉指南"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-slate-700">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <p className="font-semibold text-slate-900">1. 整點 (Whole Hour)</p>
                <p className="mt-1">
                  <span className="font-mono font-semibold">7:00</span> → seven o&apos;clock（也可直接說 seven）
                </p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <p className="font-semibold text-slate-900">2. 半點 (Half Hour)</p>
                <p className="mt-1">
                  <span className="font-mono font-semibold">7:30</span> → seven thirty 或 half past seven
                </p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <p className="font-semibold text-slate-900">3. 幾點幾分 (Minutes)</p>
                <p className="mt-1">
                  <span className="font-mono font-semibold">7:15</span> → seven fifteen 或 a quarter past seven
                  <br />
                  <span className="font-mono font-semibold">6:45</span> → six forty-five 或 a quarter to seven
                </p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <p className="font-semibold text-slate-900">4. 主詞與動詞變化 (完整句型可獲額外星星！)</p>
                <ul className="mt-1 space-y-1">
                  <li>He <strong>gets up</strong> / <strong>goes to school</strong> / <strong>does his homework</strong> at ...</li>
                  <li>She <strong>has lunch</strong> / <strong>takes a shower</strong> / <strong>goes to bed</strong> at ...</li>
                  <li>They <strong>get up</strong> / <strong>go home</strong> / <strong>do their homework</strong> at ...</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
              >
                我知道了
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
