import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Send, Lightbulb } from 'lucide-react';
import { playMicStartChime } from '../utils/speech';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike extends Event {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike extends Event {
  error: string;
}

interface SpeechRecognitionInstance extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

interface VoiceInputBarProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: (spokenText: string) => void;
  onListeningChange: (listening: boolean) => void;
  placeholder: string;
  hintText?: string;
  quickExamples?: string[];
  disabled?: boolean;
  soundEnabled: boolean;
}

export function VoiceInputBar({
  value,
  onChange,
  onSubmit,
  onListeningChange,
  placeholder,
  hintText,
  quickExamples = [],
  disabled = false,
  soundEnabled,
}: VoiceInputBarProps) {
  const [isListening, setIsListening] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const latestTranscriptRef = useRef<string>('');
  const autoSubmittedRef = useRef<boolean>(false);

  const speechSupported =
    typeof window !== 'undefined' &&
    Boolean(
      (window as unknown as { SpeechRecognition?: unknown })
        .SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: unknown })
          .webkitSpeechRecognition
    );

  useEffect(() => {
    onListeningChange(isListening);
  }, [isListening, onListeningChange]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
    setIsListening(false);
  };

  const startListening = () => {
    if (disabled) return;
    setMicError(null);

    if (!speechSupported) {
      setMicError(
        '此瀏覽器不支援 Web 語音辨識，請使用 Chrome / Edge，或直接於下方欄位輸入文字回答。'
      );
      return;
    }

    const SpeechRecognitionCtor =
      (
        window as unknown as {
          SpeechRecognition?: new () => SpeechRecognitionInstance;
        }
      ).SpeechRecognition ||
      (
        window as unknown as {
          webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
        }
      ).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) return;

    try {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }

      const recognition = new SpeechRecognitionCtor();
      recognition.lang = 'en-US';
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      latestTranscriptRef.current = '';
      autoSubmittedRef.current = false;

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let combined = '';
        let hasFinal = false;
        for (let i = 0; i < event.results.length; i++) {
          combined += event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            hasFinal = true;
          }
        }
        const cleaned = combined.trim();
        latestTranscriptRef.current = cleaned;
        onChange(cleaned);

        if (hasFinal && cleaned && !autoSubmittedRef.current) {
          autoSubmittedRef.current = true;
          setIsListening(false);
          onSubmit(cleaned);
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        setIsListening(false);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setMicError('麥克風權限未開啟，請允許瀏覽器使用麥克風，或直接輸入文字回答。');
        } else if (event.error === 'no-speech') {
          setMicError('沒有聽到聲音喔！請靠近麥克風再試一次。');
        } else if (event.error !== 'aborted') {
          setMicError('語音辨識遇到狀況，請再按一次麥克風或直接輸入文字。');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        // If final event didn't trigger auto-submit yet but we got speech, submit it
        const captured = latestTranscriptRef.current.trim();
        if (captured && !autoSubmittedRef.current) {
          autoSubmittedRef.current = true;
          onSubmit(captured);
        }
      };

      recognitionRef.current = recognition;
      playMicStartChime(soundEnabled);
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      setMicError('無法啟動麥克風，請確認裝置權限或改用鍵盤輸入。');
    }
  };

  const handleToggleMic = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim() || disabled) return;
    if (isListening) stopListening();
    onSubmit(value.trim());
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-900">
            學生語音回答區
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="text-xs text-slate-500">
            點擊麥克風說英文，或直接輸入文字送出
          </span>
        </div>

        {hintText && (
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
            {showHint ? '隱藏句型提示' : '句型提示'}
          </button>
        )}
      </div>

      {showHint && hintText && (
        <div className="mb-3 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950">
          <span className="font-semibold">句型參考：</span>
          <span>{hintText}</span>
        </div>
      )}

      <form
        onSubmit={handleFormSubmit}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
      >
        {/* Prominent Microphone Button */}
        <button
          type="button"
          onClick={handleToggleMic}
          disabled={disabled}
          className={`inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[48px] rounded-xl font-semibold text-sm transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 cursor-pointer disabled:opacity-50 ${
            isListening
              ? 'bg-sky-600 text-white shadow-md ring-4 ring-sky-100'
              : 'bg-red-600 hover:bg-red-700 text-white shadow-sm'
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="w-5 h-5" />
              <span>聆聽中 (點擊停止)</span>
              <span className="flex items-end gap-0.5 h-4" aria-hidden="true">
                <span className="w-1 bg-white rounded-full animate-[bounce_0.8s_infinite_0ms] h-2" />
                <span className="w-1 bg-white rounded-full animate-[bounce_0.8s_infinite_150ms] h-4" />
                <span className="w-1 bg-white rounded-full animate-[bounce_0.8s_infinite_300ms] h-2.5" />
              </span>
            </>
          ) : (
            <>
              <Mic className="w-5 h-5" />
              <span>麥克風語音輸入</span>
            </>
          )}
        </button>

        {/* Transcript / Text Input Field */}
        <div className="relative flex-1 flex items-center">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={isListening ? '請對著麥克風說英文...' : placeholder}
            disabled={disabled}
            aria-label="語音辨識與文字回答欄位"
            className="w-full min-h-[48px] px-4 py-3 text-base text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-sky-600 focus:outline-none transition-colors placeholder:text-slate-400"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl font-semibold text-sm bg-slate-900 hover:bg-slate-800 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <Send className="w-4 h-4" />
          <span>送出回答</span>
        </button>
      </form>

      {micError && (
        <p className="mt-2.5 text-xs font-medium text-red-700" role="alert">
          {micError}
        </p>
      )}

      {quickExamples.length > 0 && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500">快速試說範例：</span>
          {quickExamples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => {
                onChange(example);
                onSubmit(example);
              }}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {example}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
